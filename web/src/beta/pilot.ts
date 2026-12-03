/**
 * Pilot page: the participant-facing test page, for collecting
 * pilot data without a server of our own.
 *
 *   consent (+ optional participant code) -> background questions (optional,
 *   can be skipped) -> test (beta/run-test.ts) -> results sent to the team's Google Sheet -> thanks and score
 *
 * Participants never see which items they got wrong. Build-time settings
 * (see docs/pilot-hosting.md):
 *   VITE_RESULTS_URL  Apps Script web app URL that writes to the sheet
 * Link parameters: ?g=GROUP (for example native or learner) and ?p=CODE
 * (participant code from the researcher). Both accept only letters, digits,
 * "-" and "_", so a name cannot be entered by mistake.
 */
import { CONSENT_VERSION, text } from "../text";
import { rawCsv, runScore } from "./analysis";
import { loadBank, planRun, type Item, type SetChoice } from "./bank";
import { runTest } from "./run-test";
import { RESULTS_URL, sendRun } from "./sheets";
import * as store from "./store";
import "./beta.css";
import "./ink.css";
import { installInkFx } from "./ink-fx";

const app = document.getElementById("app")!;
const stage = document.getElementById("stage")!;
// Ink-wash look (ink.css), shared with the analysis page; the ripple is only on #app, never on the test stage.
installInkFx(app);

const CODE_RE = /^[A-Za-z0-9_-]{1,20}$/;
const params = new URLSearchParams(location.search);
const clean = (v: string | null) => (v && CODE_RE.test(v) ? v : "");
const group = clean(params.get("g"));
const SET: SetChoice = "form90";

function show(html: string) {
  stage.hidden = true;
  stage.innerHTML = "";
  app.hidden = false;
  app.innerHTML = `
    <header class="top pilot">
      <p class="eyebrow">LexTALE 繁體中文</p>
      <h1>繁體中文字彙測驗<span class="seal" aria-hidden="true">字</span></h1>
      <p class="en">Traditional Chinese Character Test</p>
    </header>
    <main class="pilot stack">${html}</main>`;
  window.scrollTo(0, 0);
}

function askConsent(): Promise<string | null> {
  const fromUrl = clean(params.get("p"));
  return new Promise((resolve) => {
    show(`
      ${RESULTS_URL ? "" : `<p class="draft">[Setup] VITE_RESULTS_URL is not set: answers will not be sent anywhere.</p>`}
      ${text.consent}
      <form id="consent-form" class="panel stack-s">
        <label class="field" for="pcode">
          <span>受試者編號（研究人員提供）/ Participant code (from the researcher)</span>
          <input id="pcode" maxlength="20" autocomplete="off" value="${fromUrl}" pattern="[A-Za-z0-9_\\-]{0,20}">
          <small class="muted">只能用英文字母、數字、- 和 _。請勿輸入姓名。 / Letters, digits, - and _ only. Do not enter your name.</small>
        </label>
        <div class="row">
          <button class="btn primary" type="submit">${text.agree}</button>
          <button class="btn" type="button" id="decline">${text.disagree}</button>
        </div>
      </form>
      <p class="muted researcher-link"><a href="analysis.html">研究人員：題目分析 / For researchers: item analysis</a></p>`);
    const form = document.getElementById("consent-form") as HTMLFormElement;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = (document.getElementById("pcode") as HTMLInputElement).value.trim();
      if (code && !CODE_RE.test(code)) return;
      resolve(code);
    });
    document.getElementById("decline")!.addEventListener("click", () => resolve(null));
  });
}

const SELF_KEYS = ["overall", "listening", "speaking", "reading", "writing"] as const;

/** Background questions before the test (see store.Background). Every question, or the whole form, can be skipped. */
function askBackground(): Promise<store.Background> {
  const options = (list: [string, string][]) =>
    `<option value="">${text.skip}</option>` + list.map(([v, l]) => `<option value="${v}">${l}</option>`).join("");
  const scale = `<option value="">${text.skip}</option>` + Array.from({ length: 10 }, (_, k) => `<option>${k + 1}</option>`).join("");
  const select = (id: string, label: string, opts: string) =>
    `<label class="field" for="${id}"><span>${label}</span><select id="${id}">${opts}</select></label>`;
  return new Promise((resolve) => {
    show(`
      <div class="box"><h2>${text.backgroundTitle}</h2>${text.backgroundIntro}
        <div class="row"><button class="btn" type="button" id="bg-skip-top">${text.skipAll}</button></div>
      </div>
      <form id="bg-form" class="panel stack-s">
        ${select("bg-l1", text.bgL1, options(text.l1Options))}
        ${select("bg-script", text.bgScript, options(text.scriptOptions))}
        <label class="field" for="bg-years"><span>${text.bgYears}</span>
          <input id="bg-years" inputmode="decimal" maxlength="4" autocomplete="off" pattern="\\d{1,2}(\\.\\d)?">
          <small class="muted">${text.bgYearsHint}</small>
        </label>
        ${text.bgSelfIntro}
        ${SELF_KEYS.map((k) => select(`bg-self-${k}`, text.bgSelf[k], scale)).join("")}
        ${select("bg-cert", text.bgCert, options(text.certOptions))}
        <div class="row">
          <button class="btn primary" type="submit">${text.submit}</button>
          <button class="btn" type="button" id="bg-skip">${text.skipAll}</button>
        </div>
      </form>`);
    const form = document.getElementById("bg-form") as HTMLFormElement;
    const skip = () =>
      resolve({
        l1: "",
        script: "",
        years: null,
        self_overall: null,
        self_listening: null,
        self_speaking: null,
        self_reading: null,
        self_writing: null,
        cert: "",
      });
    // A skip button at the top, so nobody has to scroll down to skip, and one next to Submit.
    document.getElementById("bg-skip-top")!.addEventListener("click", skip);
    document.getElementById("bg-skip")!.addEventListener("click", skip);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (id: string) => (document.getElementById(id) as HTMLInputElement | HTMLSelectElement).value.trim();
      const int = (id: string) => (val(id) ? Number(val(id)) : null);
      const y = val("bg-years");
      const years = y && /^\d{1,2}(\.\d)?$/.test(y) ? Number(y) : null;
      resolve({
        l1: val("bg-l1"),
        script: val("bg-script"),
        years,
        self_overall: int("bg-self-overall"),
        self_listening: int("bg-self-listening"),
        self_speaking: int("bg-self-speaking"),
        self_reading: int("bg-self-reading"),
        self_writing: int("bg-self-writing"),
        cert: val("bg-cert"),
      });
    });
  });
}

async function deliver(run: store.RunRecord, byId: Map<string, Item>) {
  show(text.saving);
  let result = await sendRun(run, byId);
  while (result === "failed") {
    show(`
      ${text.saveError}
      <div class="row center">
        <button class="btn primary" id="retry">${text.retry}</button>
        <button class="btn" id="dl">下載作答檔 / Download your answers</button>
      </div>
      <p class="muted">如果一直無法送出，請下載作答檔並交給研究人員。<br>If sending keeps failing, download your answers and give the file to the researcher.</p>`);
    document.getElementById("dl")!.addEventListener("click", () =>
      store.saveFile(`lextale-pilot-${run.id.slice(0, 8)}.csv`, rawCsv([run], byId)).catch(console.error),
    );
    await new Promise((r) => document.getElementById("retry")!.addEventListener("click", r, { once: true }));
    show(text.saving);
    result = await sendRun(run, byId);
  }
}

async function main() {
  let bank;
  try {
    bank = await loadBank();
  } catch (e) {
    console.error(e);
    show(text.loadError);
    return;
  }
  const byId = new Map(bank.items.map((i) => [i.id, i]));

  const participant = await askConsent();
  if (participant === null) {
    show(text.declined);
    return;
  }

  const background = await askBackground();
  const plan = planRun(bank.items, SET, true);
  app.hidden = true;
  stage.hidden = false;
  const trials = await runTest(stage, plan);
  const run: store.RunRecord = {
    id: store.newRunId(),
    createdAt: new Date().toISOString(),
    label: group,
    set: SET,
    bankSet: bank.set,
    practice: plan.practice.map((i) => i.id),
    trials,
    participant: participant || undefined,
    consentVersion: CONSENT_VERSION,
    background,
  };
  // Backup copy in this browser, in case sending fails and the page is closed.
  await store.saveRun(run);
  await deliver(run, byId);
  show(text.thanks + text.score(runScore(run, byId).avgPct));
}

main().catch((e) => {
  console.error(e);
  show(text.loadError);
});
