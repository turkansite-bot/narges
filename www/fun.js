// ===== تقویم یلدا + حوض زنده + نامه‌های زمان‌دار =====
// متن‌ها و تاریخ‌ها رو می‌تونی همین‌جا عوض کنی. تاریخ‌ها میلادی هستن: [سال, ماه, روز]
const LETTERS = [
  { rec: 1, len: 5, i: "🌷", t: "روزهای ماهانه‌ی ماهی", xs: [
    "ماهی عزیزم، می‌دونم این روزا یه کم سخت‌تره. خودت رو اذیت نکن؛ یه چیز گرم بخور، یه کم شکلات، و کارها رو بذار برای بعد. من کنارتم و هر وقت خواستی بگو تا حواسم بهت باشه. 🐸💗",
    "نرگسِ من، این چند روز نوبت توئه که استراحت کنی و ناز بشی. هر چی لازم داری بگو، حتی اگه فقط یه حرف زدن آروم باشه. قورباغه همه‌جوره در خدمته! 🌷",
    "فرشته‌ی من، می‌دونم بعضی وقتا بی‌حوصله و خسته‌ای؛ این کاملاً طبیعیه و من همین‌طور هم دوستت دارم. یه نوشیدنی گرم بخور و به خودت مهربون باش. من اینجام. ☕"] },
  { d: [2027, 7, 27], j: "۵ مرداد ۱۴۰۶", i: "🎂", t: "تولدت مبارک", x: "تولدت مبارک، ماهی قشنگم! امروز روزیه که دنیا یه هدیه‌ی خیلی خاص گرفت: تو. آرزو می‌کنم تموم روزهای سال تازه‌ات پر از خنده‌های خودت باشه. هر چی هم که بشه، من کنارتم." },
  { d: [2027, 8, 1], j: "۱۰ مرداد ۱۴۰۶", i: "💞", t: "یک سالگیِ آشنایی‌مون", x: "یه سال از روزی که آشنا شدیم گذشت. بهترین اتفاق این سال، همون روز بود. دوستت دارم، نرگس؛ و قول می‌دم سال بعد هم بیشتر از امسال." }
];
const YALDA = [
  ["n", "درِ اول! تا شب یلدا هر روز یه در باز می‌شه و پشتش یه چیز کوچیک برای توئه. فردا رو زودتر نخواه 😉"],
  ["c", "کوپن: یه آهنگ به انتخاب تو؛ من برات پیداش می‌کنم و تقدیمت می‌کنم."],
  ["r", "اگه ماهی بخواد ستاره بشه، چی لازم داره؟", "فقط آسمونِ شبِ یلدا... و یه قورباغه که نگاهش کنه ✨"],
  ["g", "کارآگاه عزیز، امروز یه پرونده منتظرته!", "cases/sarv-mansion.html", "مرگ در عمارت سرو"],
  ["n", "می‌دونی چرا هندوانه‌ی شب یلدا قشنگه؟ چون قراره نصفش کنیم. (به شرطی که سهم من بزرگ‌تر باشه 🍉)"],
  ["c", "کوپن: انتخاب فیلم امشب با تو؛ قورباغه حق اعتراض نداره."],
  ["g", "یه دقیقه آرامش توی باغ دوشون و راحاتلا", "cases/dushun-rahatla.html", "دوشون و راحاتلا"],
  ["n", "بعضی آدما شبیه چراغن؛ کنارشون همه‌چی روشن می‌شه. تو یکی از اونایی، فرشته."],
  ["r", "چی هست که وقتی تقسیمش می‌کنی، بیشتر می‌شه؟", "خوشحالی؛ مخصوصاً وقتی با تو تقسیمش می‌کنم."],
  ["g", "پرونده‌ی امروز توی یه قطار شبانه‌ست", "cases/case-24-last-tea.html", "آخرین چای"],
  ["c", "کوپن: یه جمله‌ی عاشقانه‌ی دلخواه از من، هر ساعت از شبانه‌روز."],
  ["n", "اون سه روزی که پیشم بودی هنوز بهترین خاطره‌ی منه."],
  ["g", "الماسِ «ناهید» دزدیده شده؛ تو می‌تونی پیداش کنی؟", "cases/case-31-star-crack.html", "ترک ستاره‌ای"],
  ["r", "کدوم میوه‌ی شب یلدا سرخه و دونه‌دونه‌ست و من از دونه‌هاش بیشتر دوستت دارم؟", "انار! (به اندازه‌ی دونه‌هاش... و یکی بیشتر 💗)"],
  ["c", "کوپن: یه بازی دونفره، هر چی تو انتخاب کنی. قول می‌دم عمداً ببازم."],
  ["n", "ماهی‌ها می‌دونن هر چی عمیق‌تر بری، آروم‌تره. من هم کنار تو همین‌جوری آرومم."],
  ["g", "امروز باید ردِ دیجیتالِ یه قاتل رو بگیری", "cases/digital-trace.html", "ردِ دیجیتال"],
  ["n", "هر روز که وارد این حوض می‌شی، قورباغه ذوق می‌کنه. من هم همین‌طور."],
  ["c", "کوپن: یه شب تلفنی تا هر ساعتی که بخوای، بدون نگاه کردن به ساعت."],
  ["n", "یه چیزی بگم؟ دلم می‌خواد همه‌ی شب‌های یلدای عمرم رو با تو بگذرونم."],
  ["g", "پرونده‌های شب منتظرتن", "cases/pardeh-akhar.html", "پرونده‌های شب"],
  ["n", "فقط سه تا در مونده! دارم از ذوق قلنج می‌گیرم؛ آخرین در یه چیز خاصه."],
  ["g", "آخرین بازی قبل از شب یلدا: نور و آینه", "cases/parto.html", "پرتو"],
  ["f", "شب یلدات مبارک، ماهی من! 🍉 کوپن بزرگ: یه قرار واقعی، هر جا و هر وقت که تو بگی. شب‌ بلند امسال کوتاه‌ترین شب عمرم می‌شه، چون تو هستی."]
];
const FROG_LINES = ["قورت! 🐸", "امروز دلم برات تنگ شد، ماهی.", "من فقط یه قورباغه‌م، ولی عاشقتم 💚", "هر وقت میای، حوض قشنگ‌تر می‌شه.", "ماهی رو دیدی؟ امروز خیلی خوشگله!"];
const FISH_LINES = ["بلوپ! 🫧", "من خوشگل‌ترین ماهی حوضم!", "قورباغه‌ی من عاشق منه 🐟", "سلام نرگس! 💗", "بیا با هم شنا کنیم؟"];
const POND_DAILY = ["امروز یه نفر داره بهت فکر می‌کنه... حدس بزن کیه 🐸", "ماهی من، امروز لبخند یادت نره.", "آب حوض امروز آروم و آفتابیه؛ مثل تو.", "بدون که هر روز بهت افتخار می‌کنم.", "یه نفس عمیق بکش؛ همه‌چی درست می‌شه.", "امروز هم یه نفر خیلی دوستت داره.", "قورباغه سلام می‌رسونه و می‌پرسه: ماهی‌جون، ناهار خوردی؟"];

(() => {
  const $ = s => document.querySelector(s), main = $("main"), grid = $(".menu-grid"), DAY = 864e5, ON = {};
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const fa = n => String(n).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const st = { get(k, d) { try { const v = localStorage.getItem("mq_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem("mq_" + k, JSON.stringify(v)); } catch (e) {} } };
  const baseShow = window.showScreen;
  window.showScreen = id => { baseShow(id); if (ON[id]) ON[id](); };
  function addScreen(id, icon, eye, title, body) {
    const s = el("section", "screen detail-screen", `<button class="back-btn">← برگشت</button><div class="section-icon">${icon}</div><p class="eyebrow">${eye}</p><h2>${title}</h2>`);
    s.id = id; s.querySelector(".back-btn").onclick = () => showScreen("home"); s.appendChild(body); main.appendChild(s); screens.push(s);
  }
  function addCard(id, icon, t, sub, cls) {
    const b = el("button", "menu-card " + cls, `<span class="menu-icon">${icon}</span><strong>${t}</strong><small>${sub}</small>`);
    b.onclick = () => showScreen(id); grid.prepend(b);
  }
  function modal(html) {
    const m = el("div", "mq-modal", `<div class="mq-card">${html}<button class="primary-btn mq-close">باشه ♡</button></div>`);
    m.onclick = e => { if (e.target === m || e.target.classList.contains("mq-close")) m.remove(); };
    document.body.appendChild(m); return m;
  }

  // ---------- نامه‌های زمان‌دار ----------
  const lBody = el("div", "made-list");
  addScreen("letters", "🔐", "هر کدوم توی روز خودش باز می‌شه", "نامه‌های <span>زمان‌دار</span>", lBody);
  const dk = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()), DAYS = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const cyc = () => st.get("cy", ["2026-10-29", "2026-11-28"]); // شروع‌های قبلی: ۷ آبان و ۷ آذر
  function recur(l) {
    const s = cyc().map(parse), now = dk(new Date()), last = s[s.length - 1];
    const ds = s.slice(1).map((d, i) => Math.round((d - s[i]) / DAY)).filter(x => x >= 21 && x <= 40).slice(-3);
    const cy = ds.length ? Math.round(ds.reduce((a, b) => a + b) / ds.length) : 30;
    let p = last; while (DAYS(p, l.len) <= now) p = DAYS(p, cy);
    return { open: p <= now, ms: p - new Date(), m: p.getMonth(), left: l.len - Math.round((now - p) / DAY) };
  }
  ON.letters = () => {
    lBody.innerHTML = "";
    LETTERS.forEach(l => {
      const r = l.rec ? recur(l) : null, ms = r ? r.ms : new Date(l.d[0], l.d[1] - 1, l.d[2]) - new Date(), open = r ? r.open : ms <= 0;
      const j = r ? "هر ماه، پنج روز" : l.j, x = r ? l.xs[r.m % l.xs.length] : l.x;
      const sub = open ? (r ? `🌷 ${fa(r.left)} روز دیگه بازه` : j) : `🔒 ${fa(Math.floor(ms / DAY))} روز و ${fa(Math.floor(ms % DAY / 36e5))} ساعت دیگه`;
      const b = el("button", "case-item", `<span class="case-ic">${open ? l.i : "🔒"}</span><span class="case-tx"><strong>${l.t}</strong><small>${sub}</small></span><span class="case-go">‹</span>`);
      b.onclick = () => open ? modal(`<div class="mq-ic">${l.i}</div><h3>${l.t}</h3><div class="letter-paper" style="margin:10px 0;text-align:right"><p class="letter-date">${j}</p><p>${x}</p><p class="letter-sign">— قورباغه‌ی تو 🐸</p></div>`) : showToast("این نامه هنوز قفله؛ صبر کن 💌");
      lBody.appendChild(b);
    });
    const lg = el("button", "outline-btn", "🌷 امروز شروع شد (برای تنظیم ماه بعد)"); lg.style.justifySelf = "center";
    lg.onclick = () => {
      const a = cyc().slice(), t = dk(new Date()), iso = `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}`;
      if ((t - parse(a[a.length - 1])) / DAY < 10) a[a.length - 1] = iso; else a.push(iso);
      st.set("cy", a.slice(-8)); showToast("ثبت شد 💗 از امروز پنج روز مراقبت ویژه"); ON.letters();
    };
    lBody.appendChild(lg);
  };

  // ---------- تقویم یلدا ----------
  const yBody = el("div", "yl");
  addScreen("yalda", "🍉", "تا شب یلدا، هر روز یه در", "تقویم <span>یلدا</span>", yBody);
  const when = i => new Date(2026, 10, 28 + i);
  function renderYalda() {
    const now = new Date(), done = st.get("doors", []);
    yBody.innerHTML = `<p class="yl-info">${fa(done.length)} در از ${fa(YALDA.length)} باز شده ✨</p><div class="doors"></div>`;
    const g = yBody.querySelector(".doors");
    YALDA.forEach((it, i) => {
      const can = when(i) <= now, dn = done.includes(i);
      const b = el("button", "door" + (can ? " ready" : "") + (dn ? " done" : "") + (i === YALDA.length - 1 ? " last" : ""), `<b>${fa(7 + i)}</b><i>${dn ? "♥" : can ? "✦" : "🔒"}</i>`);
      b.onclick = () => {
        const n = new Date();
        if (when(i) > n) return showToast(`این در ${fa(Math.ceil((when(i) - n) / DAY))} روز دیگه باز می‌شه 🔒`);
        const d2 = st.get("doors", []); if (!d2.includes(i)) { d2.push(i); st.set("doors", d2); }
        const [t, a, b2, c] = it;
        let h = `<div class="mq-ic">${{ n: "💌", c: "🎟️", r: "🧩", g: "🕵️", f: "🎁" }[t]}</div><h3>در ${fa(7 + i)} آذر</h3><p>${a}</p>`;
        if (t === "r") h += `<p class="mq-ans hidden">${b2}</p><button class="outline-btn mq-rev">جواب رو ببین</button>`;
        if (t === "g") h += `<button class="outline-btn mq-play">بزن بریم ←</button>`;
        const m = modal(h);
        const rv = m.querySelector(".mq-rev"); if (rv) rv.onclick = () => { m.querySelector(".mq-ans").classList.remove("hidden"); rv.remove(); };
        const pl = m.querySelector(".mq-play"); if (pl) pl.onclick = () => { m.remove(); openCase(b2, c); };
        renderYalda();
      };
      g.appendChild(b);
    });
  }
  ON.yalda = renderYalda;

  // ---------- حوض زنده ----------
  const FROG = `<svg viewBox="60 196 180 150"><ellipse cx="96" cy="322" rx="24" ry="14" fill="#86d27f" stroke="#4e9d58" stroke-width="6" transform="rotate(-18 96 322)"/><ellipse cx="204" cy="322" rx="24" ry="14" fill="#86d27f" stroke="#4e9d58" stroke-width="6" transform="rotate(18 204 322)"/><ellipse cx="150" cy="288" rx="64" ry="56" fill="#86d27f" stroke="#4e9d58" stroke-width="6"/><ellipse cx="150" cy="306" rx="40" ry="30" fill="#e3f7cf"/><circle cx="116" cy="236" r="26" fill="#86d27f" stroke="#4e9d58" stroke-width="6"/><circle cx="184" cy="236" r="26" fill="#86d27f" stroke="#4e9d58" stroke-width="6"/><circle cx="116" cy="236" r="16" fill="#fff"/><circle cx="184" cy="236" r="16" fill="#fff"/><circle cx="121" cy="237" r="9" fill="#3b2a3a"/><circle cx="189" cy="237" r="9" fill="#3b2a3a"/><circle cx="108" cy="276" r="10" fill="#ff9fb8" opacity=".75"/><circle cx="192" cy="276" r="10" fill="#ff9fb8" opacity=".75"/><path class="fm" d="M124 272 Q150 298 176 272" fill="none" stroke="#3b2a3a" stroke-width="6" stroke-linecap="round"/></svg>`;
  const FISH = `<svg viewBox="-125 -95 250 190"><path d="M60 0 L112 -40 Q96 0 112 40Z" fill="#ff8fa8" stroke="#e0607f" stroke-width="6" stroke-linejoin="round"/><path d="M-22 -40 Q8 -84 44 -36Z" fill="#ff8fa8" stroke="#e0607f" stroke-width="6" stroke-linejoin="round"/><ellipse rx="72" ry="46" fill="#ffa5a0" stroke="#e0607f" stroke-width="6"/><path d="M6 -22 Q22 -10 6 2 M26 -8 Q42 4 26 16" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/><circle cx="-40" cy="-8" r="12" fill="#fff" stroke="#e0607f" stroke-width="3"/><circle cx="-43" cy="-7" r="6.5" fill="#3b2a3a"/><path d="M-66 10 Q-58 22 -48 15" fill="none" stroke="#8a3a55" stroke-width="4.5" stroke-linecap="round"/></svg>`;
  const PAD = `<svg viewBox="0 0 100 30"><ellipse cx="50" cy="19" rx="48" ry="10" fill="#3f9457"/><ellipse cx="50" cy="14" rx="48" ry="10" fill="#6cc47a"/></svg>`;
  const PADS = [[22, 74], [52, 82], [80, 72], [30, 92], [70, 93], [10, 62]];
  const pBody = el("div", "pd", `<p class="pd-info"></p><div class="pond-stage"><div class="pd-sky"></div><div class="pd-pads"></div><div class="pd-fish">${FISH}</div><div class="pd-frog">${FROG}</div><div class="pd-bubble"></div></div><p class="pd-msg"></p><button class="primary-btn pd-feed">غذا بده 🍞</button>`);
  addScreen("pond", "🐸", "قورباغه و ماهی منتظرتن", "حوض <span>ما</span>", pBody);
  const stage = pBody.querySelector(".pond-stage"), frog = pBody.querySelector(".pd-frog"), fish = pBody.querySelector(".pd-fish"), bub = pBody.querySelector(".pd-bubble");
  const keyOf = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  let v, sad = false, fi = 0, level = 1, raf = 0, leapAt = -1e4, feedUntil = 0, tx = 50, fx = 50, fy = 48, dir = 1, bt = 0, fedToday = false;
  const say = (t, x, y) => { bub.textContent = t; bub.style.left = Math.min(70, Math.max(30, x)) + "%"; bub.style.top = y + "%"; bub.classList.add("show"); clearTimeout(bt); bt = setTimeout(() => bub.classList.remove("show"), 2200); };
  const burst = (x, y, ch) => { for (let i = 0; i < 5; i++) { const h = el("span", "pd-heart", ch || "❤️"); h.style.left = x + (i - 2) * 5 + "%"; h.style.top = y + "%"; h.style.animationDelay = i * 90 + "ms"; stage.appendChild(h); setTimeout(() => h.remove(), 1700); } };
  const setMouth = () => frog.querySelector(".fm").setAttribute("d", sad ? "M124 292 Q150 268 176 292" : "M124 272 Q150 298 176 272");
  const place = i => { fi = i; frog.style.left = PADS[i][0] + "%"; frog.style.top = PADS[i][1] - 5 + "%"; };
  const info = () => { pBody.querySelector(".pd-info").textContent = `${fa(v.days.length)} روز اومدی حوض 🌸  ·  ${fa(v.hearts)} ❤️`; };
  ON.pond = () => {
    const now = new Date(), today = keyOf(now);
    v = st.get("pv", { days: [], last: null, hearts: 0 });
    if (v.last) { const [y, m, d] = v.last.split("-"); sad = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(y, m - 1, d)) / DAY) >= 3; } else sad = false;
    if (!v.days.includes(today)) v.days.push(today);
    v.last = today; st.set("pv", v);
    fedToday = st.get("fed", "") === today;
    level = Math.min(6, 1 + Math.floor(v.days.length / 2));
    const fl = Math.floor(v.days.length / 2);
    pBody.querySelector(".pd-pads").innerHTML = PADS.slice(0, level).map((p, i) => `<div class="pd-pad" style="left:${p[0]}%;top:${p[1]}%">${PAD}${i < fl ? "<span>🌸</span>" : ""}</div>`).join("");
    stage.querySelectorAll(".pd-star").forEach(s => s.remove());
    for (let i = 0; i < Math.min(7, v.days.length + 1); i++) { const s = el("span", "pd-star", "✦"); s.style.left = 8 + i * 13 + "%"; s.style.top = 6 + (i % 3) * 7 + "%"; s.style.animationDelay = i * .4 + "s"; stage.appendChild(s); }
    frog.classList.toggle("sad", sad); setMouth(); place(Math.min(fi, level - 1));
    pBody.querySelector(".pd-msg").textContent = sad ? "قورباغه چند روزه تنهاست 🥺 بزن بغلش کن" : POND_DAILY[Math.floor(Date.now() / DAY) % POND_DAILY.length];
    info(); if (!raf) raf = requestAnimationFrame(loop);
  };
  function loop(ts) {
    const s = $("#pond"); if (!s || !s.classList.contains("active")) { raf = 0; return; }
    const t = ts / 1000; let x = 50 + 34 * Math.sin(t * .45), y = 46 + 6 * Math.sin(t * 1.2), rot = 0;
    if (ts < feedUntil) { x = tx; y = 56 + 3 * Math.sin(t * 9); }
    if (ts - leapAt < 900) { const p = Math.sin(Math.PI * (ts - leapAt) / 900); y -= 34 * p; rot = -22 * p; }
    if (Math.abs(x - fx) > .25) dir = x > fx ? -1 : 1;
    fx += (x - fx) * .07; fy += (y - fy) * .12;
    fish.style.left = fx + "%"; fish.style.top = fy + "%"; fish.style.transform = `translate(-50%,-50%) scaleX(${dir}) rotate(${rot * dir}deg)`;
    raf = requestAnimationFrame(loop);
  }
  frog.onclick = () => {
    if (sad) { sad = false; frog.classList.remove("sad"); setMouth(); burst(PADS[fi][0], PADS[fi][1] - 12, "💚"); say("دلم برات تنگ شده بود، ماهی! 🥹", PADS[fi][0], PADS[fi][1] - 22); pBody.querySelector(".pd-msg").textContent = "بخشیدمت! ولی دیگه این‌قدر دیر نیا 😌"; return; }
    let n = Math.floor(Math.random() * level); if (n === fi) n = (n + 1) % level; place(n);
    frog.classList.remove("hop"); void frog.offsetWidth; frog.classList.add("hop");
    say(rnd(FROG_LINES), PADS[n][0], PADS[n][1] - 20);
  };
  fish.onclick = () => { leapAt = performance.now(); burst(fx, fy - 6); say(rnd(FISH_LINES), fx, Math.max(14, fy - 22)); };
  pBody.querySelector(".pd-feed").onclick = () => {
    tx = 25 + Math.random() * 50; feedUntil = performance.now() + 2600;
    for (let i = 0; i < 6; i++) { const c = el("span", "pd-crumb"); c.style.left = tx - 6 + Math.random() * 12 + "%"; c.style.animationDelay = i * 120 + "ms"; stage.appendChild(c); setTimeout(() => c.remove(), 2400); }
    setTimeout(() => {
      burst(fx, fy - 6);
      if (!fedToday) { fedToday = true; v.hearts++; st.set("pv", v); st.set("fed", keyOf(new Date())); info(); say("ممنون! سیر شدم 💗", fx, fy - 20); } else say("دیگه جا ندارم! 😆", fx, fy - 20);
    }, 2300);
  };

  addCard("letters", "🔐", "نامه‌های زمان‌دار", "هر کدوم یه روز باز می‌شن", "");
  addCard("pond", "🐸", "حوض ما", "بیا ببین امروز چه خبره", "made-card");
  addCard("yalda", "🍉", "تقویم یلدا", `${fa(YALDA.length)} در تا شب یلدا`, "yalda-card");
})();
