function buildProductFactory(mode) {
  const d = window.STUDIO_DATA;
  if (!d) return;
  const out = document.getElementById("factoryOutput");
  const titleCap = d.query.charAt(0).toUpperCase() + d.query.slice(1);

  if (mode === "landing") {
    // МОДУЛІ 051-065: Генерація готового робочого HTML-сайту під знайдену нішу
    out.value = `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <title>${titleCap} онлайн — Швидкий сервіс без реєстрації</title>
  <meta name="description" content="Зручний онлайн-інструмент: ${d.query}. Працює миттєво у браузері без реєстрації та прихованих підписок.">
  <meta property="og:site_name" content="${titleCap}.UA">
  <style>
    body{font-family:system-ui,sans-serif;background:#0f172a;color:#fff;margin:0;padding:20px}
    .box{max-width:680px;margin:0 auto;background:#1e293b;padding:24px;border-radius:16px}
    h1{color:#38bdf8;margin-top:0}
    input,textarea{width:100%;padding:12px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;margin:8px 0;box-sizing:border-box}
    button{width:100%;padding:14px;background:#16a34a;color:#fff;border:none;border-radius:10px;font-weight:800;font-size:16px;cursor:pointer}
    .pro{background:#f59e0b;color:#111;margin-top:10px}
  </style>
</head>
<body>
  <div class="box">
    <h1>🚀 ${titleCap} — Онлайн-помічник 2026</h1>
    <p>Вирішуйте задачу «${d.query}» за 10 секунд прямо у браузері. Усі дані обробляються локально.</p>
    <label>Введіть ваші дані або параметри:</label>
    <textarea id="inp" rows="4" placeholder="Введіть дані для обробки..."></textarea>
    <button onclick="document.getElementById('res').innerText='✅ Готово! Оброблено для: ' + document.getElementById('inp').value">⚡ Виконати зараз</button>
    <div id="res" style="margin-top:14px;font-weight:bold;color:#38bdf8"></div>
    <button class="pro" onclick="window.open('https://tribute.tg')">⭐ Відкрити повну PRO-версію (1.5 €)</button>
    <p style="font-size:12px;color:#94a3b8;text-align:center;margin-top:16px">Підтримка: <a href="https://t.me" style="color:#38bdf8">@javas_admin</a></p>
  </div>
</body>
</html>`;
  } else if (mode === "bot") {
    // МОДУЛІ 066-080: Генерація готового Python Telegram-бота під знайдену нішу
    out.value = `import telebot

BOT_TOKEN = "ВСТАВТЕ_ВАШ_ТОКЕН_БОТА"
bot = telebot.TeleBot(BOT_TOKEN)

@bot.message_handler(commands=['start'])
def start(m):
    bot.send_message(m.chat.id, "👋 Вітаю у сервісі «${titleCap}»!\\nНадішліть запит або текст, і я миттєво його оброблю.\\n\\n💎 PRO-доступ: https://tribute.tg💬 Підтримка: @javas_admin")

@bot.message_handler(func=lambda m: True)
def process_msg(m):
    bot.reply_to(m, f"✅ Результат по темі «${d.query}» для вашого запиту:\\n\\n{m.text.upper()}\\n\\nПотрібен розширений звіт? Оформіть PRO за 1.5 €!")

bot.polling(none_stop=True)`;
  } else if (mode === "marketing") {
    // МОДУЛІ 081-120: Готовий план просування, вірусні пости для Threads/TikTok та SEO-ключі
    const topKeys = d.uaDemand.slice(0, 8).join(", ") || d.query;
    out.value = `=== ГОТОВИЙ ПАКЕТ ПРОСУВАННЯ ТА МОНЕТИЗАЦІЇ ДЛЯ «${titleCap.toUpperCase()}» ===

1. ВІРУСНИЙ ПОСТ ДЛЯ THREADS / X (ПУБЛІКУВАТИ ОДРАЗУ ПІСЛЯ ЗАПУСКУ):
«Мене дістало, що по темі "${d.query}" в інтернеті або старі незручні сайти, або платні підписки по 15$/міс.
Зробив за вечір свій швидкий український інструмент без реєстрації — працює прямо в браузері за 5 секунд.
Користуйтеся безкоштовно, буду вдячний за відгук 👇 [ВАШЕ_ПОСИЛАННЯ]»

2. СЦЕНАРІЙ ДЛЯ TIKTOK / INSTAGRAM REELS (15 СЕКУНД):
- Кадр 1 (0-3 сек): Показуєте проблему ("Досі робите ${d.query} вручну і витрачаєте купу часу?").
- Кадр 2 (3-10 сек): Запис екрана телефона, як ви відкриваєте свій сайт і за 1 клік отримуєте готовий результат.
- Кадр 3 (10-15 сек): "Без реєстрації та складних програм — посилання в шапці профілю".

3. КЛЮЧОВІ СЛОВА ДЛЯ GOOGLE SEARCH CONSOLE (SEO):
${topKeys}

4. МОНЕТИЗАЦІЯ (TRIBUTE + @javas_admin):
- Базова функція: 100% безкоштовно (для вірусного росту).
- PRO-доступ (1.5–2 € назавжди): експорт у PDF/Excel, зняття лімітів та преміум-шаблони.`;
  } else if (mode === "csv") {
    // МОДУЛІ 121-160: Таблиця даних для Excel
    let csv = "Категорія;Знайдений запит або проєкт;Джерело\n";
    d.uaDemand.forEach(x => csv += `Попит Україна;${x};Google UA\n`);
    d.usDemand.forEach(x => csv += `Попит США;${x};Google US\n`);
    d.pains.forEach(x => csv += `Біль клієнта;${x};Аналіз скарг\n`);
    d.ghTop.forEach(g => csv += `Прототип GitHub;${g.full_name} (${g.stargazers_count}★);GitHub\n`);
    out.value = csv;
  }
}

function downloadFactoryFile() {
  const txt = document.getElementById("factoryOutput").value;
  if (!txt) return;
  const isHtml = txt.trim().startsWith("<!DOCTYPE");
  const isPy = txt.trim().startsWith("import ");
  const isCsv = txt.trim().startsWith("Категорія;");
  const name = isHtml ? "index.html" : (isPy ? "bot.py" : (isCsv ? "market_data.csv" : "marketing_plan.txt"));
  const blob = new Blob(["\ufeff", txt], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
}
