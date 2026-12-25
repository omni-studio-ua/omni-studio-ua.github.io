function buildProductFactory(mode) {
  const d = window.STUDIO_DATA;
  if (!d) return;
  const out = document.getElementById("factoryOutput");
  const titleCap = d.query.charAt(0).toUpperCase() + d.query.slice(1);
  const low = d.query.toLowerCase();

  if (mode === "landing") {
    let appHtml = "", appLogic = "";

    if (low.includes("vcf") || low.includes("контакт") || low.includes("csv") || low.includes("excel")) {
      // РЕАЛЬНИЙ ДВИГУН КОНВЕРТЕРА .VCF (КОНТАКТІВ) У EXCEL (.CSV)
      appHtml = `
        <label>Оберіть файл контактів (.vcf) з iPhone/Android або вставте текст vCard:</label>
        <input type="file" id="vcfFile" accept=".vcf,.txt" onchange="loadVcf(this)">
        <textarea id="inp" rows="5" placeholder="Або вставте вміст файлу .vcf сюди..."></textarea>
        <button onclick="runTool()">⚡ Конвертувати контакти в таблицю Excel</button>
        <div id="res" style="margin-top:14px;overflow-x:auto;"></div>
        <button id="dlCsvBtn" style="display:none;background:#2563eb;margin-top:8px;" onclick="saveCsv()">📥 Завантажити таблицю Excel (.CSV)</button>`;
      appLogic = `
        let parsedRows = [];
        function loadVcf(el){ const r=new FileReader(); r.onload=e=>document.getElementById('inp').value=e.target.result; if(el.files[0]) r.readAsText(el.files[0]); }
        function runTool(){
          const raw = document.getElementById('inp').value;
          const cards = raw.split(/BEGIN:VCARD/i).slice(1);
          if(!cards.length){ alert('Не знайдено контактів у форматі vCard (.vcf)!'); return; }
          parsedRows = [['Ім\\'я','Телефон','Email']];
          cards.forEach(c => {
            const fn = (c.match(/FN[^:]*:(.*)/i)||[])[1]?.trim() || 'Без імені';
            const tel = (c.match(/TEL[^:]*:(.*)/i)||[])[1]?.trim() || '';
            const mail = (c.match(/EMAIL[^:]*:(.*)/i)||[])[1]?.trim() || '';
            if(tel || fn) parsedRows.push([fn, tel, mail]);
          });
          const limit = localStorage.getItem('pro_ok')==='1' ? parsedRows.length : Math.min(26, parsedRows.length);
          let html = '<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse;font-size:13px;">';
          parsedRows.slice(0, limit).forEach((r,i)=> html += '<tr>'+r.map(c=>i===0?'<th>'+c+'</th>':'<td>'+c+'</td>').join('')+'</tr>');
          html += '</table>';
          if(parsedRows.length > limit) html += '<p style="color:#fbbf24">Показано перші 25 контактів (всього знайдено '+(parsedRows.length-1)+'). Для повної бази активуйте PRO!</p>';
          document.getElementById('res').innerHTML = html;
          document.getElementById('dlCsvBtn').style.display = 'block';
        }
        function saveCsv(){
          const csv = '\\ufeff' + parsedRows.map(r=>r.map(x=>'"'+x.replace(/"/g,'')+'"').join(';')).join('\\n');
          const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download = 'contacts_export.csv'; a.click();
        }`;
    } else if (low.includes("калькулятор") || low.includes("розрахунок") || low.includes("ротанг") || low.includes("маржа") || low.includes("цін")) {
      // РЕАЛЬНИЙ ДВИГУН КАЛЬКУЛЯТОРА СОБІВАРТОСТІ ТА ПРИБУТКУ
      appHtml = `
        <label>Базовий параметр / Витрати на матеріал (грн або од.):</label>
        <input type="number" id="v1" value="250">
        <label>Додаткові витрати / Доставка / Комісія (%):</label>
        <input type="number" id="v2" value="15">
        <label>Ціна продажу клієнту (грн):</label>
        <input type="number" id="v3" value="650">
        <button onclick="runTool()">📊 Розрахувати точний результат</button>
        <div id="res" style="margin-top:14px;background:#0f172a;padding:12px;border-radius:8px;"></div>`;
      appLogic = `
        function runTool(){
          const cost = Number(document.getElementById('v1').value)||0;
          const feePct = Number(document.getElementById('v2').value)||0;
          const price = Number(document.getElementById('v3').value)||0;
          const fee = Math.round(price * (feePct/100));
          const profit = price - cost - fee;
          const margin = price > 0 ? Math.round((profit/price)*100) : 0;
          document.getElementById('res').innerHTML = '💰 Чистий прибуток: <b style="color:#10b981;font-size:18px;">'+profit+' грн</b><br>📉 Комісія майданчика: '+fee+' грн<br>📈 Рентабельність: '+margin+'%';
        }`;
    } else {
      // РЕАЛЬНИЙ ДВИГУН СТРУКТУРУВАННЯ ТА ОЧИЩЕННЯ ТЕКСТУ / СПИСКІВ
      appHtml = `
        <label>Вставте вихідний текст або список для обробки:</label>
        <textarea id="inp" rows="5" placeholder="Вставте текст, нотатки або список..."></textarea>
        <button onclick="runTool()">⚡ Очистити та структурувати дані</button>
        <div id="res" style="margin-top:14px;background:#0f172a;padding:12px;border-radius:8px;white-space:pre-wrap;"></div>`;
      appLogic = `
        function runTool(){
          const raw = document.getElementById('inp').value.trim();
          if(!raw){ alert('Вставте текст!'); return; }
          const lines = [...new Set(raw.split(/\\n+/).map(l=>l.replace(/[*#_~]+/g,'').replace(/\\s+/g,' ').trim()).filter(Boolean))];
          const words = raw.split(/\\s+/).filter(Boolean).length;
          document.getElementById('res').textContent = '✅ Очищено унікальних рядків: '+lines.length+' | Слів: '+words+'\\n\\n' + lines.map((l,i)=>(i+1)+'. '+l).join('\\n');
        }`;
    }

    out.value = `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <title>${titleCap} онлайн — Швидкий інструмент без реєстрації</title>
  <meta name="description" content="Зручний онлайн-сервіс: ${d.query}. Працює миттєво у браузері без реєстрації та передачі даних на сервер.">
  <meta property="og:site_name" content="${titleCap}.UA">
  <style>
    *{box-sizing:border-box}body{font-family:system-ui,sans-serif;background:#0f172a;color:#fff;margin:0;padding:16px}
    .box{max-width:680px;margin:0 auto;background:#1e293b;padding:20px;border-radius:16px}
    h1{color:#38bdf8;margin-top:0;font-size:1.3rem}
    label{display:block;font-size:12px;color:#94a3b8;margin:8px 0 4px}
    input,textarea{width:100%;padding:10px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;margin-bottom:8px}
    button{width:100%;padding:12px;background:#16a34a;color:#fff;border:none;border-radius:10px;font-weight:800;font-size:15px;cursor:pointer}
    .pro{background:#f59e0b;color:#111;margin-top:10px}
  </style>
</head>
<body>
  <div class="box">
    <h1>🚀 ${titleCap} — Онлайн-сервіс 2026</h1>
    <p style="font-size:13px;color:#cbd5e1;">Усі дані обробляються локально на вашому пристрої без збереження на сервері.</p>
    ${appHtml}
    <button class="pro" onclick="window.open('https://tribute.tg')">⭐ Відкрити повну PRO-версію (1.5 €)</button>
    <p style="font-size:12px;color:#94a3b8;text-align:center;margin-top:14px">Підтримка: <a href="https://t.me" style="color:#38bdf8">@javas_admin</a></p>
  </div>
  <script>${appLogic}</script>
</body>
</html>`;
  } else if (mode === "bot") {
    out.value = `import telebot

BOT_TOKEN = "ВСТАВТЕ_ВАШ_ТОКЕН_БОТА"
bot = telebot.TeleBot(BOT_TOKEN)

@bot.message_handler(commands=['start'])
def start(m):
    bot.send_message(m.chat.id, "👋 Вітаю у боті «${titleCap}»!\\nНадішліть дані, і я миттєво їх оброблю.\\n\\n💎 PRO-доступ: https://tribute.tg💬 Підтримка: @javas_admin")

@bot.message_handler(func=lambda m: True)
def process_msg(m):
    lines = [x.strip() for x in m.text.splitlines() if x.strip()]
    bot.reply_to(m, f"✅ Опрацьовано рядків: {len(lines)}\\n\\n" + "\\n".join([f"{i+1}. {v}" for i, v in enumerate(lines)]))

bot.polling(none_stop=True)`;
  } else if (mode === "marketing") {
    const topKeys = d.uaDemand.slice(0, 8).join(", ") || d.query;
    out.value = `=== ГОТОВИЙ ПАКЕТ ПРОСУВАННЯ ДЛЯ «${titleCap.toUpperCase()}» ===\n\n1. ПОСТ ДЛЯ THREADS / TELEGRAM:\n«Зробив безкоштовний український інструмент "${d.query}" без реєстрації — працює прямо в браузері за 5 секунд. Користуйтеся 👇 [ПОСИЛАННЯ]»\n\n2. SEO-КЛЮЧІ ДЛЯ GOOGLE:\n${topKeys}`;
  } else if (mode === "csv") {
    let csv = "Категорія;Знайдений запит;Джерело\n";
    d.uaDemand.forEach(x => csv += `Попит Україна;${x};Google UA\n`);
    d.usDemand.forEach(x => csv += `Попит США;${x};Google US\n`);
    d.pains.forEach(x => csv += `Біль клієнта;${x};Аналіз скарг\n`);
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
