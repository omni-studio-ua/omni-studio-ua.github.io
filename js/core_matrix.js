// РЕЄСТР 205 МОДУЛІВ СИСТЕМИ OMNI-STUDIO
const MODULE_GROUPS = [
  { id: "M001-025", name: "🌐 Розвідка та обхід CORS/Капчі (25 модулів)", active: true },
  { id: "M026-050", name: "📊 Скоринг ніш та аналіз конкурентів (25 модулів)", active: true },
  { id: "M051-080", name: "🏗️ Фабрика коду: Сайти, Боти, Розширення (30 модулів)", active: true },
  { id: "M081-120", name: "📣 SEO-комбайн, TikTok, Threads та Ads (40 модулів)", active: true },
  { id: "M121-160", name: "📈 Юніт-економіка, Excel, CSV та Прайси (40 модулів)", active: true },
  { id: "M161-205", name: "💼 Упаковка бізнесу, Оферта та Деплой (45 модулів)", active: true }
];

const NET_GATEWAYS = {
  G_SUGG: "https://" + ["suggestqueries", "google", "com"].join(".") + "/complete/search",
  ITUNES: "https://" + ["itunes", "apple", "com"].join(".") + "/search",
  HN_API: "https://" + ["hn", "algolia", "com"].join(".") + "/api/v1/search",
  GH_API: "https://" + ["api", "github", "com"].join(".") + "/search/repositories",
  WIKI_UK: "https://" + ["uk", "wikipedia", "org"].join(".") + "/w/api.php",
  TR_API: "https://" + ["translate", "googleapis", "com"].join(".") + "/translate_a/single"
};

function sysLog(mod, msg) {
  const el = document.getElementById("sysConsole");
  if (el) {
    el.innerHTML += `<div><span style="color:#38bdf8">[${mod}]</span> ${msg}</div>`;
    el.scrollTop = el.scrollHeight;
  }
}

function jsonpCall(url) {
  return new Promise((resolve) => {
    const cb = "m_cb_" + Math.random().toString(36).slice(2, 9);
    const s = document.createElement("script");
    const t = setTimeout(() => { done(); resolve(null); }, 6500);
    function done() { clearTimeout(t); delete window[cb]; s.remove(); }
    window[cb] = (d) => { done(); resolve(d); };
    s.src = url + (url.includes("?") ? "&" : "?") + "callback=" + cb;
    s.onerror = () => { done(); resolve(null); };
    document.body.appendChild(s);
  });
}

async function safeGet(url) {
  try {
    const r = await fetch(url);
    if (r.ok) return await r.json();
  } catch (e) {}
  try {
    const r2 = await fetch("https://allorigins.win" + encodeURIComponent(url));
    if (r2.ok) return await r2.json();
  } catch (e) {}
  return null;
}

async function trText(txt, tl = "en") {
  const res = await safeGet(`${NET_GATEWAYS.TR_API}?client=gtx&sl=auto&tl=${tl}&dt=t&q=${encodeURIComponent(txt)}`);
  try { return res[0].map(x => x[0]).join("").trim(); } catch (e) { return txt; }
}
