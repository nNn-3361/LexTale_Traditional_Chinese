/**
 * Receives pilot results from the pilot page (web/src/beta/pilot.ts) and
 * writes them to the Google Sheet this script is bound to.
 *
 * Setup: docs/pilot-hosting.md. In short: open the team's Google Sheet,
 * Extensions > Apps Script, paste this file, Deploy > New deployment >
 * Web app, Execute as: Me, Who has access: Anyone. Give the web app URL to
 * the pilot build as VITE_RESULTS_URL.
 *
 * Two tabs are created on first use:
 *   trials  one row per test trial. Same columns as the analysis page's raw CSV,
 *           so a CSV download of this tab can be imported into the analysis
 *           page's item analysis.
 *   runs    one row per finished test, with the scores the page computed.
 *
 * The web app URL is public, so anyone who finds it could send fake rows.
 * Every request is checked here, but the data still needs screening before
 * analysis (for example, runs with very fast RTs or no participant code).
 */

var TRIAL_COLUMNS = [
  'run_id', 'created_at', 'label', 'set', 'bank_set', 'position', 'item_id', 'lexicality', 'item_type',
  'response', 'correct', 'rt_ms', 'source', 'participant_code',
];
var RUN_COLUMNS = [
  'run_id', 'created_at', 'received_at', 'label', 'participant_code', 'set', 'bank_set', 'consent_version',
  'n_trials', 'avg_pct', 'real_pct', 'pseudo_pct', 'ghent', 'd_prime', 'mean_rt_correct_ms', 'user_agent',
  // Background questions (added 2026-12-03, consent draft-1; asked before the test since draft-2). Empty when not answered.
  'bg_l1', 'bg_script', 'bg_years', 'bg_self_overall', 'bg_self_listening', 'bg_self_speaking',
  'bg_self_reading', 'bg_self_writing', 'bg_cert',
];
var BG_CODES = ['bg_l1', 'bg_script', 'bg_cert'];
var BG_SELF = ['bg_self_overall', 'bg_self_listening', 'bg_self_speaking', 'bg_self_reading', 'bg_self_writing'];
var MAX_TRIALS = 300;

/**
 * GET ?data=trials returns the trials tab as CSV, so the item analysis page
 * can show the latest data without a manual download and import. The
 * participant_code column is left out: the URL is public, and item analysis
 * does not need it. Any other GET returns a short JSON note.
 */
function doGet(e) {
  if (e && e.parameter && e.parameter.data === 'trials') {
    return ContentService.createTextOutput(trialsCsv_()).setMimeType(ContentService.MimeType.CSV);
  }
  return json_({ ok: true, info: 'LexTALE pilot results endpoint. Send results with POST.' });
}

var PUBLIC_TRIAL_COLUMNS = TRIAL_COLUMNS.filter(function (c) { return c !== 'participant_code'; });

function trialsCsv_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('trials');
  var lines = [PUBLIC_TRIAL_COLUMNS.join(',')];
  if (!sh || sh.getLastRow() < 2) return lines.join('\n');
  var values = sh.getDataRange().getValues();
  var head = values[0].map(String);
  var idx = PUBLIC_TRIAL_COLUMNS.map(function (c) { return head.indexOf(c); });
  for (var r = 1; r < values.length; r++) {
    lines.push(idx.map(function (k) { return csvCell_(k < 0 ? '' : values[r][k]); }).join(','));
  }
  return lines.join('\n');
}

function csvCell_(v) {
  if (v instanceof Date) v = v.toISOString();
  var s = v === null || v === undefined ? '' : String(v);
  // Values stored with a leading apostrophe by safe_() come back without it.
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return json_({ ok: false, error: 'busy' });
  }
  try {
    var body = JSON.parse(e.postData.contents);
    var problem = validate_(body);
    if (problem) return json_({ ok: false, error: problem });

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var runs = sheet_(ss, 'runs', RUN_COLUMNS);
    var trials = sheet_(ss, 'trials', TRIAL_COLUMNS);
    var run = body.run;

    // The page may send the same run twice (retry); keep only the first.
    var found = runs.getRange('A:A').createTextFinder(run.run_id).matchEntireCell(true).findNext();
    if (found) return json_({ ok: true, duplicate: true });

    var now = new Date().toISOString();
    var rows = body.trials.map(function (t) {
      return [run.run_id, run.created_at, run.label, run.set, run.bank_set, t.position, t.item_id, t.lexicality,
        t.item_type, t.response, t.correct, t.rt_ms, t.source, run.participant_code].map(safe_);
    });
    trials.getRange(trials.getLastRow() + 1, 1, rows.length, TRIAL_COLUMNS.length).setValues(rows);
    runs.appendRow([run.run_id, run.created_at, now, run.label, run.participant_code, run.set, run.bank_set,
      run.consent_version, run.n_trials, run.avg_pct, run.real_pct, run.pseudo_pct, run.ghent, run.d_prime,
      run.mean_rt_correct_ms, run.user_agent, run.bg_l1, run.bg_script, run.bg_years, run.bg_self_overall,
      run.bg_self_listening, run.bg_self_speaking, run.bg_self_reading, run.bg_self_writing, run.bg_cert].map(safe_));
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function validate_(b) {
  if (!b || b.v !== 1 || !b.run || !Array.isArray(b.trials)) return 'bad format';
  var r = b.run;
  if (!/^[0-9A-Za-z-]{8,40}$/.test(r.run_id || '')) return 'bad run_id';
  if (!/^[A-Za-z0-9_-]{0,20}$/.test(r.label || '')) return 'bad label';
  if (!/^[A-Za-z0-9_-]{0,20}$/.test(r.participant_code || '')) return 'bad participant_code';
  for (var c = 0; c < BG_CODES.length; c++) {
    if (r[BG_CODES[c]] !== undefined && !/^[a-z0-9_]{0,20}$/.test(r[BG_CODES[c]])) return 'bad ' + BG_CODES[c];
  }
  for (var s = 0; s < BG_SELF.length; s++) {
    var x = r[BG_SELF[s]];
    if (x !== undefined && x !== '' && !(typeof x === 'number' && x >= 1 && x <= 10 && x % 1 === 0)) return 'bad ' + BG_SELF[s];
  }
  if (r.bg_years !== undefined && r.bg_years !== '' && !(typeof r.bg_years === 'number' && r.bg_years >= 0 && r.bg_years <= 99)) {
    return 'bad bg_years';
  }
  if (b.trials.length < 1 || b.trials.length > MAX_TRIALS) return 'bad number of trials';
  for (var i = 0; i < b.trials.length; i++) {
    var t = b.trials[i];
    if (!/^[A-Za-z0-9_-]{1,20}$/.test(t.item_id || '')) return 'bad item_id';
    if (t.response !== 'yes' && t.response !== 'no') return 'bad response';
    if (typeof t.rt_ms !== 'number' || t.rt_ms < 0 || t.rt_ms > 600000) return 'bad rt_ms';
  }
  return '';
}

/**
 * Returns the tab, creating it with a header row if needed. A tab made by an
 * older version of this script gets the newer column names added to its header.
 */
function sheet_(ss, name, columns) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(columns);
    sh.setFrozenRows(1);
    return sh;
  }
  var width = sh.getLastColumn();
  if (width < columns.length) {
    sh.getRange(1, width + 1, 1, columns.length - width).setValues([columns.slice(width)]);
  }
  return sh;
}

/** Text values that start like a formula are stored as plain text. */
function safe_(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') {
    v = v.slice(0, 300);
    if (/^[=+\-@]/.test(v)) return "'" + v;
  }
  return v;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
