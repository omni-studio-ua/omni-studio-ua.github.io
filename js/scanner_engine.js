window.STUDIO_DATA = null;

async function runGlobalScan() {
  const q = (document.getElementById("mainQuery").value || "").trim();
  if (!q) { alert("Введіть нішу, товар або ідею для аналізу!"); return; }

  document.getElementById("sysConsole").innerHTML = "";
  document.getElementById("workspaceArea").style.display = "none";
  sysLog("M001-010", `Ініціалізація 205 модулів для теми: «${q}»...`);

  const enQ = await trText(q, "en");
  sysLog("M011-015", `Глобальний переклад: «${enQ}». Запуск паралельних шлюзів...`);

  const uaQueries = [q, `додаток ${q}`, `сервіс ${q}`, `калькулятор ${q}`, `проблема ${q}`, `купити ${q}`];
  const enQueries = [enQ, `${enQ} app`, `${enQ} tool`, `alternative to ${enQ}`, `${enQ} software`];

  let uaDem = [], usDem = [], ytDem = [];
  for (const uq of uaQueries) {
    const d = await jsonpCall(`${NET_GATEWAYS.G_SUGG}?client=youtube&hl=uk&gl=ua&q=${encodeURIComponent(uq)}`);
    if (d && d[1]) d[1].forEach(x => uaDem.push(x[0]));
  }
  sysLog("M016-020", "Зібрано український пошуковий попит (Google UA).");

  const yt = await jsonpCall(`${NET_GATEWAYS.G_SUGG}?client=youtube&ds=yt&hl=uk&gl=ua&q=${encodeURIComponent(q)}`);
  if (yt && yt[1]) yt[1].forEach(x => ytDem.push(x[0]));

  for (const eq of enQueries) {
    const d = await jsonpCall(`${NET_GATEWAYS.G_SUGG}?client=youtube&hl=en&gl=us&q=${encodeURIComponent(eq)}`);
    if (d && d[1]) d[1].forEach(x => usDem.push(x[0]));
  }
  sysLog("M021-025", "Зібрано західний попит (США / Європа).");

  const appUa = await jsonpCall(`${NET_GATEWAYS.ITUNES}?term=${encodeURIComponent(q)}&country=ua&entity=software&limit=15`);
  const appUs = await jsonpCall(`${NET_GATEWAYS.ITUNES}?term=${encodeURIComponent(enQ)}&country=us&entity=software&limit=15`);
  const gh = await safeGet(`${NET_GATEWAYS.GH_API}?q=${encodeURIComponent(enQ)}&sort=stars&order=desc&per_page=8`);
  const hn = await safeGet(`${NET_GATEWAYS.HN_API}?query=${encodeURIComponent(enQ)}&hitsPerPage=8`);

  const uaClean = [...new Set(uaDem)];
  const usClean = [...new Set(usDem)];
  const ytClean = [...new Set(ytDem)];
  const appsUaCnt = (appUa && appUa.results) ? appUa.results.length : 0;
  const appsUsCnt = (appUs && appUs.results) ? appUs.results.length : 0;
  const ghTotal = (gh && gh.total_count) ? gh.total_count : 0;
  const ghTop = (gh && gh.items) ? gh.items.slice(0, 6) : [];
  const hnTop = (hn && hn.hits) ? hn.hits.slice(0, 6) : [];

  const pains = [...uaClean, ...usClean].filter(p =>
    ["проблема", "не працює", "дорого", "аналог", "безкоштовно", "alternative", "free", "problem", "automate", "fix"].some(t => p.toLowerCase().includes(t))
  );

  let score = Math.max(10, Math.min(99, 55 + Math.min(25, uaClean.length * 2) - (appsUaCnt * 6)));

  window.STUDIO_DATA = {
    query: q, enQuery: enQ, score,
    uaDemand: uaClean, usDemand: usClean, ytDemand: ytClean,
    appsUaCnt, appsUsCnt, ghTotal, ghTop, hnTop, pains
  };

  sysLog("M026-050", `Аналіз завершено! Індекс вільного ринку: ${score}/100. Відкрито фабрику створення продукту.`);
  renderStudioResults();
}

function renderStudioResults() {
  const d = window.STUDIO_DATA;
  document.getElementById("workspaceArea").style.display = "block";
  document.getElementById("kScore").textContent = d.score + " / 100";
  document.getElementById("kVerdict").textContent = d.score >= 70 ? "💎 БЛАКИТНИЙ ОКЕАН (Вільна ніша)" : (d.score >= 45 ? "⚡ СЕРЕДНЯ КОНКУРЕНЦІЯ" : "🔴 ВИСОКА КОНКУРЕНЦІЯ");
  document.getElementById("kAppsUa").textContent = d.appsUaCnt + " шт.";
  document.getElementById("kAppsUs").textContent = d.appsUsCnt + " шт.";
  document.getElementById("kGh").textContent = d.ghTotal.toLocaleString("uk-UA");

  document.getElementById("boxUa").innerHTML = d.uaDemand.map(x => `<li>${x}</li>`).join("") || "<li>Немає даних</li>";
  document.getElementById("boxUs").innerHTML = d.usDemand.map(x => `<li>${x}</li>`).join("") || "<li>Немає даних</li>";
  document.getElementById("boxPains").innerHTML = d.pains.map(x => `<li>🔥 ${x}</li>`).join("") || "<li>Явних скарг не виявлено</li>";
  document.getElementById("boxTech").innerHTML = d.ghTop.map(g => `<li><b>[★${g.stargazers_count}]</b> <a href="${g.html_url}" target="_blank">${g.full_name}</a> — ${g.description || ""}</li>`).join("") || "<li>Немає проєктів</li>";

  // Автоматично генеруємо готовий продукт у вкладці "Фабрика продукту"
  buildProductFactory("landing");
}
