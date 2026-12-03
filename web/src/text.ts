/**
 * Text shown to participants. Traditional Chinese with English below it,
 * because many participants are learners of Chinese.
 *
 * [TBD] The consent text is a placeholder. Whether it needs ethics review
 * (IRB) approval is to be checked with the supervisor; the "draft" notice was
 * taken off the page on 2026-11-24 at the team's request. When the consent text
 * changes, change CONSENT_VERSION here and the CONSENT_VERSION setting of the
 * server together, so every run records which text the participant agreed to.
 */

export const CONSENT_VERSION = "draft-2";

const both = (zh: string, en: string) => `<p>${zh}</p><p class="en">${en}</p>`;

export const text = {
  title: "繁體中文字彙測驗 / Traditional Chinese Character Test",
  enterCode: both("請輸入施測代碼", "Enter the session code"),
  start: "開始 / Start",
  badCode: both("找不到這個施測代碼，或施測已結束。", "Session code not found, or the session is closed."),
  loadError: both("無法連線到伺服器，請稍後再試。", "Cannot reach the server. Please try again later."),

  consent: `
    <div class="box">
      <h2>研究同意書 / Consent</h2>
      ${both(
        "本測驗約需數分鐘。我們會記錄你的作答與反應時間，以及測驗前幾個背景問題的回答（母語、學習中文的時間、自評中文程度等，可以整個跳過）。資料只用於研究，並以匿名方式分析。你可以隨時關閉頁面停止作答。",
        "This test takes a few minutes. We record your answers and response times, and your answers to a few background questions before the test (native language, time learning Chinese, self-rated Chinese level and so on; you can skip them). The data is used for research only and is analysed anonymously. You can stop at any time by closing the page.",
      )}
    </div>`,
  agree: "我同意 / I agree",
  disagree: "我不同意 / I do not agree",
  declined: both("你沒有同意參加，因此不會記錄任何資料。謝謝。", "You did not agree to take part, so no data was recorded. Thank you."),

  participantCode: "受試者編號（研究人員提供）/ Participant code (from the researcher)",
  next: "下一步 / Next",

  preloading: "載入中… / Loading…",
  preloadError: both("圖片載入失敗，請重新整理頁面。", "Some images failed to load. Please reload the page."),

  instructions: [
    `<div class="box"><h2>說明 / Instructions</h2>
      ${both(
        "畫面上會出現一個字。請判斷它是不是真的中文字。",
        "You will see one character at a time. Decide whether it is a real Chinese character.",
      )}
      ${both(
        "是真字：按 <kbd>F</kbd> 或點左邊的按鈕。不是真字：按 <kbd>J</kbd> 或點右邊的按鈕。",
        "Real character: press <kbd>F</kbd> or tap the left button. Not a real character: press <kbd>J</kbd> or tap the right button.",
      )}
      ${both("不用趕時間，請以準確為主，也不要查字典。不確定的時候，請選「不是真字」。", "There is no time pressure: take the time you need and aim to be accurate, and do not look anything up. If you are not sure, choose “not a real character”.")}
    </div>`,
  ],
  practiceStart: both("先做幾題練習。按任意鍵或點下方按鈕開始。", "First, a few practice items."),
  testStart: both("練習結束。接下來是正式測驗，不會再告訴你答案。", "Practice is over. The real test starts now, without feedback."),
  testStartNoPractice: both("準備好就開始測驗。", "Start the test when you are ready."),
  go: "開始 / Begin",
  yes: "是真字<br><small>Real (F)</small>",
  no: "不是真字<br><small>Not real (J)</small>",
  correct: "正確 / Correct",
  wrong: "錯誤 / Wrong",

  backgroundTitle: "開始前的幾個問題 / A few questions before the test",
  backgroundIntro: both(
    "這些問題可以幫助我們分析結果，但不是必填。可以只回答部分題目，或按「跳過」直接開始測驗。",
    "These questions help us analyse the results, but they are optional. Answer any of them, or press “Skip” to go straight to the test.",
  ),
  skipAll: "跳過 / Skip",
  skip: "不回答 / Prefer not to say",
  bgL1: "你的母語 / Your native language",
  bgScript: "你平常主要讀哪一種中文字？ / Which Chinese characters do you mostly read?",
  bgYears: "你學習或使用中文幾年了？（母語者請填年齡）/ How many years have you been learning or using Chinese? (Native speakers: your age)",
  bgYearsHint: "數字，例如 3 或 1.5 / A number, for example 3 or 1.5",
  bgSelfIntro: both(
    "請為自己的中文程度打分數：1 = 非常差，10 = 跟母語者一樣。",
    "Rate your Chinese: 1 = very poor, 10 = like a native speaker.",
  ),
  bgSelf: {
    overall: "整體 / Overall",
    listening: "聽 / Listening",
    speaking: "說 / Speaking",
    reading: "讀 / Reading",
    writing: "寫 / Writing",
  },
  bgCert: "你考過的最高中文檢定 / Your highest Chinese proficiency test result",
  submit: "送出 / Submit",
  l1Options: [
    ["zh", "華語（中文）/ Mandarin Chinese"],
    ["yue", "粵語 / Cantonese"],
    ["nan", "臺灣台語 / Taiwanese Hokkien"],
    ["hak", "客語 / Hakka"],
    ["en", "英語 / English"],
    ["ja", "日語 / Japanese"],
    ["ko", "韓語 / Korean"],
    ["vi", "越南語 / Vietnamese"],
    ["id", "印尼語 / Indonesian"],
    ["th", "泰語 / Thai"],
    ["es", "西班牙語 / Spanish"],
    ["fr", "法語 / French"],
    ["de", "德語 / German"],
    ["other", "其他 / Other"],
  ] as [string, string][],
  scriptOptions: [
    ["trad", "繁體字 / Traditional"],
    ["simp", "簡體字 / Simplified"],
    ["both", "兩種差不多 / Both about equally"],
    ["none", "很少讀中文 / I rarely read Chinese"],
  ] as [string, string][],
  certOptions: [
    ["none", "沒有考過 / None"],
    ["tocfl_a1", "TOCFL 入門級 A1 / Level 1"],
    ["tocfl_a2", "TOCFL 基礎級 A2 / Level 2"],
    ["tocfl_b1", "TOCFL 進階級 B1 / Level 3"],
    ["tocfl_b2", "TOCFL 高階級 B2 / Level 4"],
    ["tocfl_c1", "TOCFL 流利級 C1 / Level 5"],
    ["tocfl_c2", "TOCFL 精通級 C2 / Level 6"],
    ["hsk_1", "HSK 1"],
    ["hsk_2", "HSK 2"],
    ["hsk_3", "HSK 3"],
    ["hsk_4", "HSK 4"],
    ["hsk_5", "HSK 5"],
    ["hsk_6", "HSK 6"],
    ["hsk_7_9", "HSK 7-9"],
    ["other", "其他 / Other"],
  ] as [string, string][],

  saving: "儲存中… / Saving…",
  saveError: both("部分作答尚未送出，請檢查網路後再試。", "Some answers were not sent. Check your connection and try again."),
  retry: "重試 / Retry",
  thanks: both("測驗結束，謝謝你的參與！", "The test is finished. Thank you for taking part!"),
  score: (v: number) =>
    both(`你的分數：<strong>${v.toFixed(1)}</strong>（滿分 100）`, `Your score: <strong>${v.toFixed(1)}</strong> out of 100`) +
    `<p class="draft">[TBD] 分數解釋將在效度研究完成後提供。<br>Score interpretation will be added after the validation study.</p>`,
};
