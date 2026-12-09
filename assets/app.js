/* VentureWeavers member app preview: the house, a slide per space, and pop-up panels. Sample content only. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const icons = () => window.lucide?.createIcons({ attrs: { "stroke-width": 1.8 } });
  const A = "assets/";

  const C = { teal: "#29be9c", outloud: "#e39b2d", tvs: "#1f4fa3", brickr: "#b5532f", eureka: "#7c5ce0", veaas: "#8dbf2e", me: "#29be9c", house: "#29be9c" };
  const T = { teal: "#5fe0c0", outloud: "#f2b65a", tvs: "#8aaef0", brickr: "#e8896a", eureka: "#b4a2f5", veaas: "#b4dd5e", me: "#5fe0c0", house: "#5fe0c0" };
  const NAMES = { house: "VentureWeavers", outloud: "Outloud", tvs: "The Venture School", brickr: "BRICKR", eureka: "Eureka", veaas: "VEaaS", me: "My space" };

  /* ------------------------------------------------------------ slides */
  const SLIDES = [
    { key: "house", short: "Home" },
    { key: "outloud", short: "Outloud", kick: "01 · Media · Live and digital", line: "Live in the room. Shared on screen.", word: "OUTLOUD",
      dock: [["Live content", "radio", "outloud/live"], ["Digital content", "monitor-play", "outloud/digital"], ["Blogs", "book-open", "outloud/blogs"]] },
    { key: "tvs", short: "TVS", kick: "02 · Education · Practical and dynamic", line: "Learn it in practice. Lead it in motion.", word: "TVS",
      dock: [["Programs", "graduation-cap", "tvs/programs"], ["Masterclasses", "presentation", "tvs/masterclasses"], ["Private programs", "users", "tvs/private"]] },
    { key: "brickr", short: "BRICKR", kick: "03 · Fractional leadership & mentorship", line: "We don't consult and leave. We build together.", word: "BRICKR",
      dock: [["Fractional services", "briefcase", "brickr/fractional"], ["Mentorship", "compass", "brickr/mentorship"]] },
    { key: "eureka", short: "Eureka", kick: "04 · Products lab", line: "Where we build our own products, in the open.", word: "EUREKA",
      dock: [["All products", "flask-conical", "eureka/all"], ["QuidQuo", "img:products/quidquo-mark.svg", "eureka/quidquo"], ["Handlr", "img:products/handlr-mark.svg", "eureka/handlr"], ["BLong", "txt:BL", "eureka/blong"]] },
    { key: "veaas", short: "VEaaS", kick: "Venture Ecosystem-as-a-Service · For organisations", line: "We build a working venture ecosystem with you, run it, then hand it over.", word: "VEAAS" },
    { key: "me", short: "My space", kick: "Welcome back, Laila", line: "Your tickets, learning, requests, payments and everything you have saved.",
      dock: [["Tickets", "ticket", "me/tickets", "outloud"], ["Learning", "book-marked", "me/learning", "tvs"], ["Requests", "inbox", "me/requests", "brickr"], ["Payments", "credit-card", "me/payments", "teal"], ["My news", "megaphone", "me/news", "outloud"], ["Saved", "bookmark", "me/saved", "eureka"], ["Profile settings", "sliders-horizontal", "me/profile", "teal"], ["Sign out", "log-out", "!signout", "grey"]] },
  ];
  const idx = (k) => Math.max(0, SLIDES.findIndex((s) => s.key === k));
  const HOME = [
    { key: "outloud", n: "01", tag: "Media", name: "Outloud", kick: "Media · Live and digital", line: "Shows, episodes and VW Notes", next: ["Next up · Open Floor", "Show 02 · Date TBA", "outloud/live"] },
    { key: "tvs", n: "02", tag: "Education", name: "TVS", kick: "The Venture School · Education", line: "Programs and masterclasses", next: ["Flagship program", "TVAC · Coming soon", "tvs/programs"] },
    { key: "brickr", n: "03", tag: "Leadership", name: "BRICKR", kick: "Fractional leadership & mentorship", line: "Build with a partner beside you", next: ["Work with a partner", "Request a meeting", "brickr/fractional"] },
    { key: "eureka", n: "04", tag: "Products lab", name: "Eureka", kick: "Products lab", line: "QuidQuo, Handlr and BLong", next: ["Join a waitlist", "QuidQuo · Handlr · BLong", "eureka/all"] },
    { key: "veaas", n: "+", tag: "For organisations", name: "VEaaS", kick: "For organisations", line: "Ecosystems, built and handed over", next: ["Start with a pilot", "Request a meeting", "veaas/request"] },
  ];

  const CALLOUTS = [
    ["outloud", "01", "Outloud", "Media", "33,22", "37,49.5", 1.5, 1.3, "l"],
    ["tvs", "02", "The Venture School", "Education", "67,78", "35,50", 1.5, 1.3, "r"],
    ["brickr", "03", "BRICKR", "Fractional leadership", "69,79", "62,63", 0.8, 0.7, "r co-d"],
    ["eureka", "04", "Eureka", "Products lab", "31,20", "64,63", 0.8, 1.3, "l co-d"],
    ["veaas", "+", "VEaaS", "For organisations", "50,50", "49,55.5", 1.1, 0.9, "c"],
  ];

  const dockItem = ([label, icon, go, col], space) => {
    const c = col === "grey" ? "#a9c9c1" : C[col || space];
    const inner = icon.startsWith("img:") ? `<img src="${A}${icon.slice(4)}" alt="">` : icon.startsWith("txt:") ? `<span class="txt">${icon.slice(4)}</span>` : `<i data-lucide="${icon}"></i>`;
    const act = go.startsWith("!") ? `data-act="${go.slice(1)}"` : `data-go="${go}"`;
    return `<button class="o" type="button" ${act} style="--oc:${c}"><span class="o-c">${inner}</span><span class="o-l">${label}</span></button>`;
  };
  const dock = (s) => `<div class="dock ${s.dock.length > 5 ? "more" : ""}"><button class="dock-btn l" type="button" aria-label="Show earlier sections" hidden><i data-lucide="chevron-left"></i></button><div class="dock-row">${s.dock.map((d) => dockItem(d, s.key)).join("")}</div><button class="dock-btn r" type="button" aria-label="Show more sections" hidden><i data-lucide="chevron-right"></i></button></div>`;

  function slideHTML(s) {
    const st = `style="--c:${C[s.key]};--t:${T[s.key]}"`;
    if (s.key === "house") {
      return `<section class="slide s-home" data-key="house" aria-label="Home" ${st}><div class="inner">
        <div class="hm-head">
          <div><span class="kick">Welcome back, Laila</span><h2>Your pillars</h2></div>
        </div>
        <div class="deck lineup" id="deck">
          ${HOME.map((p, i) => `<button class="ln" type="button" data-slide="${p.key}" data-focus="${p.key}" style="--c:${C[p.key]};--t:${T[p.key]};--i:${i}">
            <span class="ln-vis" data-tile="${p.key}"></span>
            <span class="ln-txt"><small>${p.n} · ${p.tag}</small><b>${p.name}</b></span>
          </button>`).join("")}
        </div>
      </div></section>`;
    }
    if (s.key === "me") {
      return `<section class="slide s-me" data-key="me" aria-label="My space" ${st}><div class="inner">
        <div class="me-hero">
          <button class="ring" type="button" data-go="me/profile" aria-label="Profile settings"><span class="orbit"><i style="--c:${C.outloud};left:50%;top:0"></i><i style="--c:${C.tvs};left:100%;top:50%"></i><i style="--c:${C.brickr};left:50%;top:100%"></i><i style="--c:${C.eureka};left:0;top:50%"></i><i style="--c:${C.veaas};left:15%;top:15%"></i></span><span class="face">LM</span><span class="ring-tip">Profile settings</span></button>
          <button class="float" type="button" data-go="me/tickets" style="--c:${T.outloud};left:8%;top:12%"><small>Tickets</small><b>Your seats</b></button>
          <button class="float" type="button" data-go="me/learning" style="--c:${T.tvs};right:6%;top:18%;animation-delay:-2s"><small>Learning</small><b>Your programs</b></button>
          <button class="float" type="button" data-go="me/requests" style="--c:${T.brickr};left:10%;bottom:10%;animation-delay:-4s"><small>Requests</small><b>Your meetings</b></button>
          <button class="float" type="button" data-go="me/saved" style="--c:${T.me};right:9%;bottom:8%;animation-delay:-6s"><small>Saved</small><b>Kept for later</b></button>
        </div>
        <div class="cap"><span class="kick">${s.kick}</span><h2>My space</h2><p>${s.line}</p></div>
        ${dock(s)}
      </div></section>`;
    }
    const first = s.key === "veaas" ? "veaas/overview" : s.dock[0][2];
    return `<section class="slide s-space" data-key="${s.key}" aria-label="${NAMES[s.key]}" ${st}><div class="inner">
      <div class="word" aria-hidden="true">${s.word}</div>
      <div class="vis"><button class="bld" type="button" data-go="${first}" aria-label="Open ${NAMES[s.key]}"></button></div>
      <div class="cap"><span class="kick">${s.kick}</span><h2>${NAMES[s.key]}</h2><p>${s.line}</p></div>
      ${s.key === "veaas" ? `<div class="v-btns"><button type="button" data-go="veaas/overview"><i data-lucide="layout-grid"></i>Overview</button><button type="button" class="pri" data-go="veaas/request"><i data-lucide="calendar-plus"></i>Request a meeting</button></div>` : dock(s)}
    </div></section>`;
  }

  const track = $("#track"), pager = $("#pager"), app = $("#app");
  track.innerHTML = SLIDES.map(slideHTML).join("");
  pager.innerHTML = SLIDES.map((s) => `<button class="pg" type="button" data-slide="${s.key}" style="--c:${C[s.key]}"><i></i>${s.short}</button>`).join("");
  const slides = $$(".slide", track);
  let cur = 0;

  /* house image covers the screen, callouts follow the buildings */
  function sizePan() {
    const pan = $("#pan"); if (!pan) return; const w = innerWidth, h = innerHeight, tall = w / h <= 1;
    const ar = tall ? 1440 / 2580 : 2400 / 1339;
    let W, H;
    if (w / h > ar) { W = w; H = w / ar; } else { H = h; W = h * ar; }
    Object.assign(pan.style, { width: W + "px", height: H + "px", marginLeft: -W / 2 + "px", marginTop: -H / 2 + "px" });
    pan.style.setProperty("--k", Math.max(0.45, Math.min(1, (h - 330) / 560)).toFixed(2));
    $$(".co", pan).forEach((b) => { const k = tall ? 1 : 0; b.style.left = b.dataset.x.split(",")[k] + "%"; b.style.top = b.dataset.y.split(",")[k] + "%"; });
  }

  function setCur(i) {
    cur = i;
    const s = SLIDES[i];
    $$(".pg", pager).forEach((b, k) => b.classList.toggle("on", k === i));
    $(".me-btn").classList.toggle("on", s.key === "me");
    $("#glow").style.setProperty("--sc", C[s.key]);
    $("#prev").classList.toggle("off", i === 0);
    $("#next").classList.toggle("off", i === SLIDES.length - 1);
    $("#next").classList.toggle("at-home", i === 0);
    document.getElementById("field")?.classList.toggle("off", s.key === "me");
    $("#nextName").textContent = SLIDES[Math.min(SLIDES.length - 1, i + 1)].short;
    const btn = pager.children[i];
    if (pager.scrollWidth > pager.clientWidth) pager.scrollTo({ left: btn.offsetLeft - (pager.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
  }
  let glide = 0;
  const finePtr = matchMedia("(hover: hover) and (pointer: fine)").matches;
  function stopGlide() { if (glide) { cancelAnimationFrame(glide); glide = 0; track.style.scrollSnapType = ""; track.classList.remove("gliding"); } }
  function goSlide(i, smooth = true) {
    i = Math.max(0, Math.min(SLIDES.length - 1, i));
    setCur(i);
    stopGlide();
    const to = i * track.clientWidth, from = track.scrollLeft, dist = to - from;
    if (!smooth || still || Math.abs(dist) < 1) { track.scrollLeft = to; morph(); return; }
    if (!finePtr) { track.scrollTo({ left: to, behavior: "smooth" }); return; }
    const n = Math.abs(dist) / track.clientWidth, ms = Math.min(1100, 640 + (n - 1) * 130), t0 = performance.now();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    track.style.scrollSnapType = "none";
    track.classList.add("gliding");
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      track.scrollLeft = from + dist * ease(t);
      morph();
      if (t < 1) glide = requestAnimationFrame(step);
      else { glide = 0; track.style.scrollSnapType = ""; track.classList.remove("gliding"); }
    };
    glide = requestAnimationFrame(step);
  }
  track.addEventListener("pointerdown", stopGlide);
  function morph() {
    const w = track.clientWidth, x = track.scrollLeft;
    slides.forEach((s, i) => {
      const p = Math.max(-1, Math.min(1, (i * w - x) / w));
      const inner = s.firstElementChild;
      inner.style.setProperty("--p", p.toFixed(3));
      inner.style.setProperty("--a", Math.abs(p).toFixed(3));
    });
  }
  let raf = 0;
  track.addEventListener("scroll", () => {
    if (glide) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== cur) setCur(i);
    if (!still) { cancelAnimationFrame(raf); raf = requestAnimationFrame(morph); }
  }, { passive: true });
  // Desktop: one wheel or trackpad gesture moves exactly one space. The gesture's tail (momentum) is swallowed,
  // and the next step waits until the glide is done and the wheel has been quiet for a moment.
  let busy = false, lastAbs = 0, lastT = 0;
  track.addEventListener("wheel", (e) => {
    if (!finePtr || app.classList.contains("open")) return;
    if (e.target.closest(".dock-row")) return;
    const d = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    e.preventDefault();
    const now = performance.now(), abs = Math.abs(d), gap = now - lastT;
    const rising = abs > lastAbs * 1.3 + 4 && abs > 12;
    lastAbs = abs; lastT = now;
    if (glide) return;
    if (busy) { if (gap > 350 || rising) busy = false; else return; }
    if (abs < 6) return;
    const next = cur + (d > 0 ? 1 : -1);
    if (next < 0 || next >= SLIDES.length) return;
    busy = true;
    goSlide(next);
  }, { passive: false });
  $("#prev").addEventListener("click", () => goSlide(cur - 1));
  $("#next").addEventListener("click", () => goSlide(cur + 1));
  addEventListener("keydown", (e) => {
    if (app.classList.contains("open")) { if (e.key === "Escape") closePanel(); return; }
    if (e.target.closest("input,textarea,select")) return;
    if (e.key === "ArrowRight") goSlide(cur + 1);
    if (e.key === "ArrowLeft") goSlide(cur - 1);
  });

  /* section icon rows: arrows when the row scrolls */
  function dockArrows() {
    $$(".dock").forEach((d) => {
      const row = $(".dock-row", d), l = $(".dock-btn.l", d), r = $(".dock-btn.r", d);
      const over = row.scrollWidth > row.clientWidth + 4;
      l.hidden = !over || row.scrollLeft < 4;
      r.hidden = !over || row.scrollLeft + row.clientWidth > row.scrollWidth - 4;
    });
  }
  $$(".dock").forEach((d) => {
    const row = $(".dock-row", d);
    row.addEventListener("scroll", dockArrows, { passive: true });
    $(".dock-btn.l", d).addEventListener("click", () => row.scrollBy({ left: -200, behavior: "smooth" }));
    $(".dock-btn.r", d).addEventListener("click", () => row.scrollBy({ left: 200, behavior: "smooth" }));
  });

  /* ------------------------------------------------------------ sample data */
  const AHMED = { name: "Ahmed Fouad", title: "Founding Partner", img: "people/ahmed.webp", brief: "Venture builder and ecosystem enabler: 15 years across venture building, investment management and consulting; evaluated 300+ ventures." };
  const KARIM = { name: "Karim Hemdan", title: "Founding Partner", img: "people/karim.webp", brief: "Operator and investor: Rocket Internet, Easy Taxi, Jumia and Delivery Hero/Talabat across MENA and Africa; led DINARe Ventures." };
  const SERVICES = [
    { slug: "fractional-leadership", kind: "f", name: "Fractional leadership", img: "photos/room.webp", chip: "Ventures and portfolios", desc: "Experienced partners inside your venture or portfolio: in the decisions, in the work, and measured by what it produces.", tags: ["Leadership", "Strategy", "Execution"], offers: ["Fractional C-level and partner roles", "Decision-making and governance", "Monthly reviews against clear numbers"] },
    { slug: "venture-building", kind: "f", name: "Venture building and scaling", img: "photos/wing-brickr.webp", chip: "Founders and studios", desc: "Build new ventures or rebalance and grow existing ones, from positioning to the operating model.", tags: ["Venture building", "Scaling"], offers: ["Venture design and validation", "Go-to-market and growth plans", "Team and operating model"] },
    { slug: "portfolio-infrastructure", kind: "f", name: "Portfolio infrastructure", img: "photos/round.webp", chip: "Investors and studios", desc: "The playbooks, people and portfolio systems that turn one venture into many.", tags: ["Portfolio", "Playbooks"], offers: ["Portfolio strategy", "Value-creation playbooks", "Reporting and governance"] },
    { slug: "innovation-hubs", kind: "f", name: "Innovation hubs", img: "photos/hands.webp", chip: "Corporates and enablers", desc: "Design and run hubs and programs that create real deal flow and investment readiness.", tags: ["Corporates", "Enablers"], offers: ["Program design", "Economics that work", "Investment readiness"] },
    { slug: "growth-diagnostic", kind: "f", name: "Growth diagnostic", img: "photos/stage.webp", chip: "Not sure where to start", desc: "A short, structured look at where your venture is and what to do next.", tags: ["Diagnostic"], offers: ["Where you are today", "The three moves that matter", "A plan you can act on"] },
    { slug: "mentorship-ventures", kind: "m", name: "Mentorship for ventures", img: "photos/crowd.webp", chip: "Founders", desc: "Personal, output-oriented sessions that end in decisions and actions, tracked to completion.", tags: ["Mentorship", "Founders"], offers: ["One topic per session", "Decisions and actions written down", "Follow-up until done"] },
    { slug: "mentorship-portfolios", kind: "m", name: "Mentorship for portfolios", img: "photos/room.webp", chip: "Funds and studios", desc: "Mentorship across your portfolio companies, with one view of progress for your team.", tags: ["Mentorship", "Portfolios"], offers: ["Sessions per company", "Shared progress view", "Quarterly portfolio review"] },
  ];
  const PRODUCTS = {
    quidquo: { name: "QuidQuo", line: "AI for capital formation, for founders and investors alike.", bg: "#0A0B0A", pc: "#A8E01F", pf: "#0A0B0A", logo: `<img src="${A}products/quidquo.svg" alt="QuidQuo">`, pct: 45, stage: 2, roles: ["Founder", "Investor", "Advisor or enabler"] },
    handlr: { name: "Handlr", line: "An AI executive assistant for professionals and businesses.", bg: "#ffffff", pc: "#6A00FF", pf: "#ffffff", logo: `<img src="${A}products/handlr.svg" alt="Handlr">`, pct: 25, stage: 1, roles: ["Professional", "Business owner or team", "Executive assistant or operations"] },
    blong: { name: "BLong", line: "A community platform for ecosystems and organisations, white-labelled under your brand.", bg: "#0d1517", pc: "#29be9c", pf: "#052a24", logo: `<span class="tlogo">BL<i>o</i>ng</span>`, pct: 60, stage: 2, roles: ["Organisation", "Community builder", "Member"] },
  };
  const STAGES = [["Research", "Talking to the people who will use it"], ["Design", "Flows, screens and the first prototype"], ["Build", "The working product, piece by piece"], ["Private beta", "First users from the waitlist"], ["Launch", "Open to everyone on the list"]];

  /* ------------------------------------------------------------ small builders */
  const ic = (n) => `<i data-lucide="${n}"></i>`;
  const go = (route, label, cls = "b") => `<button type="button" class="${cls}" data-go="${route}">${label}</button>`;
  const notify = (label = "Notify me") => `<button type="button" class="b b-c" data-notify>${ic("bell-ring")}${label}</button>`;
  const cc = ({ img, bl = "", br = "", title, desc = "", tags = [], foot = "", go: g, k = "" }) => `
    <article class="cc" data-k="${k}">
      <div class="ban"><img src="${A}${img}" alt="">${bl ? `<span class="bl">${bl}</span>` : ""}${br ? `<span class="br">${br}</span>` : ""}</div>
      <div class="cc-b"><h4>${g ? `<a href="#p=${g}">${title}</a>` : title}</h4>${desc ? `<p>${desc}</p>` : ""}${tags.length ? `<div class="tags">${tags.map((t) => `<span>${t}</span>`).join("")}</div>` : ""}</div>
      ${foot ? `<div class="cc-f">${foot}</div>` : ""}
    </article>`;
  const okForm = (title, text) => `data-ok-title="${title}" data-ok="${text}"`;
  const steps = (list) => `<ol class="steps">${list.map(([b, s]) => `<li><span><b>${b}</b><span>${s}</span></span></li>`).join("")}</ol>`;
  const li = (icon, title, sub, right = "", img = "") => `<div class="li"><span class="ic">${img ? `<img src="${A}${img}" alt="">` : ic(icon)}</span><span class="tx"><b>${title}</b><span>${sub}</span></span>${right}</div>`;
  const prov = (list = [AHMED, KARIM]) => `<span class="prov">${list.map((p) => `<img src="${A}${p.img}" alt="${p.name}" title="${p.name}">`).join("")}</span>`;
  const slots = () => {
    const out = [], d = new Date(2026, 11, 7);
    while (out.length < 5) { if (![5, 6].includes(d.getDay())) out.push(d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })); d.setDate(d.getDate() + 1); }
    return out;
  };

  /* ------------------------------------------------------------ panels */
  const P = {
    /* ---------------- Outloud */
    "outloud/live": () => ({ space: "outloud", title: "Live content", icon: "radio", sub: "Shows, events and private sessions. Book a seat, or get notified when one opens.", html: `
      <div class="row2"><div class="col">
        <div class="hero-card">
          <div class="ban"><img src="${A}photos/round.webp" alt=""><span class="bl">${"Open Floor."}</span><span class="br">Coming soon</span></div>
          <div class="cc-b"><span class="eb">Coming soon · Show</span><h3><a href="#p=outloud/event">Open Floor · Show 02</a></h3>
            <p class="muted">Real stories, open discussion. One topic, two hours, hosted by Ahmed Fouad and Karim Hemdan.</p>
            <div class="kv"><div>Date<b>TBA</b></div><div>Venue<b>TBA</b></div><div>Seats left<b>TBA</b></div><div>Price<b>TBA</b></div></div>
            <div class="acts">${notify()}${go("outloud/event", "View details")}</div></div>
        </div>
        <div class="card"><div class="sec-h"><h3>All upcoming</h3><span class="muted">Reminders by email</span></div>
          <div class="list">
            ${li("", "Open Floor · Show 02", "Show · Date TBA · Venue TBA · Coming soon", `<button type="button" class="b" data-notify>Notify me</button>`, "photos/round.webp")}
            ${li("", "Open Floor · Show 03", "Show · Date TBA · Venue TBA · Coming soon", `<button type="button" class="b" data-notify>Notify me</button>`, "photos/stage.webp")}
          </div></div>
        <div class="card"><div class="sec-h"><h3>Past shows</h3></div>
          ${li("", "Open Floor · Show 01", "Photos from the night · Feedback closed", go("outloud/event", "Photos"), "photos/show.webp")}</div>
      </div>
      <aside class="col">
        <div class="card ink"><span class="eb">Private Shows &amp; Sponsorships</span><h3>A show for your people, or your name on ours</h3><p class="muted">Book a private show for your team, portfolio or community, or sponsor one of our public shows.</p>${go("outloud/meeting", `${ic("calendar-plus")}Request a meeting`, "b b-c b-lg")}</div>
        <div class="card"><h3>Suggest a topic</h3><form class="f" ${okForm("Thanks for the idea", "We read every suggestion. Good ones become a show.")}><label>Topic<input required placeholder="What should the room talk about?"></label><label>Why it matters<textarea placeholder="Optional"></textarea></label><button class="b b-c" type="submit">Send suggestion</button></form></div>
      </aside></div>` }),
    "outloud/event": () => ({ space: "outloud", title: "Open Floor · Show 02", icon: "radio", detail: true, html: `
      <div class="hero-card"><div class="ban"><img src="${A}photos/round.webp" alt=""><span class="bl">Open Floor.</span><span class="br">Coming soon</span></div>
      <div class="cc-b"><span class="eb">Outloud · Show</span><h3>Open Floor · Show 02</h3><p class="muted">An interactive business session where we share and discuss real venture stories from every side of the table, and the room brings its own experiences and questions.</p>
      <div class="kv"><div>Date<b>TBA</b></div><div>Venue<b>TBA</b></div><div>Format<b>Two rounds, 2 hours</b></div><div>Price<b>TBA</b></div></div><div class="acts">${notify()}<button type="button" class="b" data-save>${ic("bookmark")}Save</button></div></div></div>
      <div class="card"><h3>How the night works</h3>${steps([["Scan to join", "A QR code on screen. No app."], ["Share", "Stories and questions, named or anonymous."], ["The Pick", "Drawn at random, on screen."], ["Discussion", "Talked through together, to a clear take or next step."]])}</div>
      <div class="card"><h3>Hosts</h3><div class="people">${[AHMED, KARIM].map((p) => `<div class="person"><img src="${A}${p.img}" alt=""><div><b>${p.name}</b><small>${p.title}</small><p>${p.brief}</p></div></div>`).join("")}</div></div>
      <div class="card ink"><span class="eb">Live mode</span><h3>Follow the show from your phone</h3><p class="muted">Ask questions, vote in polls and see The Pick. Opens on the night for confirmed seats.</p></div>` }),
    "outloud/digital": () => ({ space: "outloud", title: "Digital content", icon: "monitor-play", sub: "Episodes from our YouTube channel and short reels from Instagram and TikTok.", html: `
      <div class="chips" data-filter><button type="button" class="on" data-v="all">All formats</button><button type="button" data-v="short">Shorts</button><button type="button" data-v="ep">Episodes</button></div>
      <p class="muted">Follow us on <a class="eb" href="https://www.youtube.com/@Venture_Weavers" target="_blank" rel="noopener">YouTube</a> · <a class="eb" href="https://www.instagram.com/ventureweavers" target="_blank" rel="noopener">Instagram</a> · <a class="eb" href="https://www.tiktok.com/@ventureweavers" target="_blank" rel="noopener">TikTok</a></p>
      <section class="col" data-k="short"><div class="sec-h"><h3>Shorts</h3><span class="muted">Latest 10</span></div><div class="hrow">
        ${["show", "crowd", "hands", "stage", "round", "room"].map((p, i) => `<button type="button" class="short" data-toast="Plays the reel in the real app"><img src="${A}photos/${p}.webp" alt=""><span>${ic("play")}</span><small>${["The first cheque", "Why rounds stall", "Founders on pricing", "What angels ask", "One room, many sides", "Building in Cairo"][i]}</small></button>`).join("")}
      </div></section>
      ${[["Open Floor", ["round", "show", "crowd"]], ["More episodes", ["stage", "room", "hands"]]].map(([series, ps]) => `<section class="col" data-k="ep"><div class="sec-h"><h3>${series}</h3></div><div class="hrow">${ps.map((p, i) => `<button type="button" class="ep" data-toast="Opens the episode on YouTube"><span class="th"><img src="${A}photos/${p}.webp" alt=""><span>${ic("play")}</span></span><b>${series === "Open Floor" ? `Show 0${i + 1} · Full episode` : ["Inside a venture studio", "Reading a term sheet", "From operator to angel"][i]}</b><em>Episode · TBA</em></button>`).join("")}</div></section>`).join("")}
      <p class="sample">Sample tiles. The real app pulls these from the channels.</p>` }),
    "outloud/blogs": () => ({ space: "outloud", title: "Blogs", icon: "book-open", sub: "VW Notes from the partners and news from members' businesses.", html: `
      <div class="row2"><div class="col">
        <div class="chips" data-filter><button type="button" class="on" data-v="all">All posts</button><button type="button" data-v="notes">VW Notes</button><button type="button" data-v="news">Member news</button><button type="button" data-v="article">Articles</button></div>
        <div class="grid">
          ${cc({ k: "notes", img: "photos/room.webp", bl: "VW Notes", title: "What we learned running Open Floor", desc: "Notes from the partners on letting the room lead.", tags: ["Outloud", "Shows"], go: "outloud/post", foot: `<button type="button" class="b" data-save>${ic("bookmark")}</button>${go("outloud/post", "Read")}` })}
          ${cc({ k: "notes", img: "photos/hands.webp", bl: "VW Notes", title: "Every side of the table", desc: "Why we teach each topic from the founder, the angel and the fund's side.", tags: ["TVS"], go: "outloud/post", foot: `<button type="button" class="b" data-save>${ic("bookmark")}</button>${go("outloud/post", "Read")}` })}
          ${cc({ k: "news", img: "photos/stage.webp", bl: "Member news", title: "A member's venture closes its seed round", desc: "Shared by the founder through Share your news.", tags: ["Funding round"], go: "outloud/post", foot: `<button type="button" class="b" data-save>${ic("bookmark")}</button>${go("outloud/post", "Read")}` })}
          ${cc({ k: "article", img: "photos/crowd.webp", bl: "Article", title: "A map of MENA's venture ecosystem", desc: "Who is in it, and how the parts connect.", tags: ["Ecosystem"], go: "outloud/post", foot: `<button type="button" class="b" data-save>${ic("bookmark")}</button>${go("outloud/post", "Read")}` })}
        </div><p class="sample">Sample posts.</p></div>
      <aside class="col">
        <div class="card ink"><h3>VW Newsletter</h3><p class="muted">New VW Notes and shows, in your inbox. Unsubscribe any time.</p><button type="button" class="b b-c" data-notify="Subscribed">${ic("mail")}Subscribe</button></div>
        <div class="card"><h3>Share your news</h3><p class="muted">A round, a launch, a new hire? Tell us and we may feature it.</p>${go("me/share", `${ic("megaphone")}Share your news`, "b")}</div>
        <div class="card"><h3>Popular tags</h3><div class="tags"><span>Fundraising</span><span>Angels</span><span>Shows</span><span>Programs</span><span>Cairo</span></div></div>
      </aside></div>` }),
    "outloud/post": () => ({ space: "outloud", title: "What we learned running Open Floor", icon: "book-open", detail: true, html: `
      <div class="ban" style="height:240px;border-radius:18px"><img src="${A}photos/room.webp" alt=""><span class="bl">VW Notes</span></div>
      <span class="eb">VW Notes · Ahmed Fouad and Karim Hemdan</span><h2 style="font-size:30px">What we learned running Open Floor</h2>
      <p class="muted">Sample post. In the real app this is the full post, written in Markdown by the partners, with images and links.</p>
      <div class="acts"><button type="button" class="b" data-save>${ic("bookmark")}Save</button><button type="button" class="b" data-toast="Link copied">${ic("link")}Copy link</button></div>` }),
    "outloud/meeting": () => ({ space: "outloud", title: "Private shows & sponsorships", icon: "calendar-plus", detail: true, html: meetingForm("Private show or sponsorship") }),

    /* ---------------- TVS */
    "tvs/programs": () => ({ space: "tvs", title: "Programs", icon: "graduation-cap", sub: "Practical, dynamic education for every seat at the table.", html: `
      <div class="row2"><div class="grid">
        ${cc({ img: "rooms/tvs.webp", bl: "Start here", br: "Coming soon", title: "TVAC · The Venture Asset Class", desc: "Beyond Technicalities. The logic, mindset and integrated thinking behind venture capital, for every stakeholder.", tags: ["Flagship", "Every stakeholder"], go: "tvs/program", foot: `${go("tvs/program", "View details")}${notify()}` })}
        ${cc({ img: "photos/hands.webp", br: "Coming soon", title: "Programs for teams", desc: "A TVS program run for your team, portfolio or cohort.", tags: ["Private"], foot: go("tvs/private", "Request a meeting", "b b-c") })}
      </div>
      <aside class="col"><div class="card"><h3>How joining works</h3>${steps([["Apply or book", "A few questions so the cohort fits."], ["Short intro call", "For programs only."], ["Pay to confirm", "By bank transfer for now; card and wallet are coming."], ["Enter the classroom", "Sessions, assignments and your cohort."]])}</div>
      <div class="card">${go("me/learning", `${ic("book-marked")}My learning`)}</div></aside></div>` }),
    "tvs/program": () => ({ space: "tvs", title: "TVAC", icon: "graduation-cap", detail: true, html: `
      <div class="hero-card"><div class="ban"><img src="${A}rooms/tvs.webp" alt="" style="object-fit:contain;background:#0e1a1c"><span class="br">Coming soon</span></div>
      <div class="cc-b"><span class="eb">TVS · Flagship program</span><h3>TVAC · The Venture Asset Class. Beyond Technicalities.</h3><p class="muted">An experiential program on the logic, mindset and integrated thinking behind venture capital. It goes beyond the mechanics, so you can read a fast-changing venture world, see how its parts connect and find your place in it.</p>
      <div class="kv"><div>Cohort dates<b>TBA</b></div><div>Format<b>TBA</b></div><div>Location<b>TBA</b></div><div>Price<b>TBA</b></div></div><div class="acts">${notify()}<button type="button" class="b" data-save>${ic("bookmark")}Save</button><button type="button" class="b" data-toast="The brochure downloads here once it's ready">${ic("file-down")}Brochure</button></div></div></div>
      <div class="card"><h3>Two ways in</h3>${steps([["Masterclass", "A focused session on the big picture of how ventures are built and backed."], ["Program", "The full experience: an in-depth journey into how venture really thinks and works."]])}</div>
      <div class="card"><h3>Who it's for</h3><div class="tags"><span>Founders</span><span>Angel investors</span><span>Institutional investors</span><span>Corporates</span><span>Enablers</span><span>Career professionals</span></div></div>` }),
    "tvs/masterclasses": () => ({ space: "tvs", title: "Masterclasses", icon: "presentation", sub: "Short, practical sessions on one topic, taught from every stakeholder's side.", html: `
      <div class="chips" data-filter><button type="button" class="on" data-v="all">All</button><button type="button" data-v="online">Online</button><button type="button" data-v="person">In person</button></div>
      <div class="grid">
        ${cc({ k: "online", img: "photos/stage.webp", br: "Coming soon", bl: "Online", title: "The venture asset class in one session", desc: "The big picture of how ventures are built and backed.", tags: ["TVAC"], foot: notify() })}
        ${cc({ k: "person", img: "photos/room.webp", br: "Coming soon", bl: "In person", title: "Term sheets from both sides", desc: "Read a term sheet the way a founder and an investor do.", tags: ["Fundraising"], foot: notify() })}
        ${cc({ k: "online", img: "photos/crowd.webp", br: "Coming soon", bl: "Online", title: "Your first angel cheque", desc: "What to ask before you invest.", tags: ["Angels"], foot: notify() })}
      </div>
      <div class="card"><p class="muted">Online masterclasses run on Google Meet; the link appears on your ticket in My space once your seat is confirmed. <a class="eb" href="#p=me/tickets">My tickets</a></p></div>
      <div class="card ink"><span class="eb">Private classes</span><h3>A masterclass for your team</h3><p class="muted">Pick a topic and we'll run it for your people.</p>${go("tvs/private", "Request a meeting", "b b-c")}</div>` }),
    "tvs/private": () => ({ space: "tvs", title: "Private programs", icon: "users", sub: "A program shaped around your people: teams, portfolios, cohorts and organisations.", html: meetingForm("Private program") }),

    /* ---------------- BRICKR */
    "brickr/fractional": () => brickrList("f"),
    "brickr/mentorship": () => brickrList("m"),
    "brickr/service": (slug) => {
      const s = SERVICES.find((x) => x.slug === slug) || SERVICES[0];
      return { space: "brickr", title: s.name, icon: "briefcase", detail: true, html: `
        <div class="hero-card"><div class="ban"><img src="${A}${s.img}" alt=""><span class="bl">${s.chip}</span></div>
        <div class="cc-b"><span class="eb">BRICKR · ${s.kind === "m" ? "Mentorship" : "Fractional services"}</span><h3>${s.name}</h3><p class="muted">${s.desc}</p><div class="tags">${s.tags.map((t) => `<span>${t}</span>`).join("")}</div><div class="acts">${go("brickr/meeting/" + s.slug, `${ic("calendar-plus")}Request a meeting`, "b b-c b-lg")}<button type="button" class="b b-lg" data-save>${ic("bookmark")}Save</button></div></div></div>
        <div class="card"><h3>What you get</h3><div class="list">${s.offers.map((o) => li("check", o, "")).join("")}</div></div>
        <div class="card"><h3>Who you work with</h3><div class="people">${[AHMED, KARIM].map((p) => `<div class="person"><img src="${A}${p.img}" alt=""><div><b>${p.name}</b><small>${p.title}</small><p>${p.brief}</p><a class="eb" href="https://www.linkedin.com/in/${p === AHMED ? "ahmed-fouad-azm" : "karim-hemdan"}" target="_blank" rel="noopener">LinkedIn</a></div></div>`).join("")}</div></div>` };
    },
    "brickr/meeting": (slug) => {
      const s = SERVICES.find((x) => x.slug === slug) || SERVICES[0];
      return { space: "brickr", title: "Request a meeting", icon: "calendar-plus", detail: true, html: meetingForm(s.name, true) };
    },

    /* ---------------- Eureka */
    "eureka/all": () => ({ space: "eureka", title: "All products", icon: "flask-conical", sub: "Our products lab: what we're building and where each product is.", html: `
      <div class="grid">${Object.entries(PRODUCTS).map(([k, p]) => `
        <article class="cc" style="--pc:${p.pc}"><div class="prod-ban" style="background:${p.bg};border-radius:0;border:0">${p.logo}</div>
        <div class="cc-b"><div class="sec-h"><h4>${p.name}</h4><span class="st" style="background:${p.pc};color:${p.pf}">In development</span></div><p>${p.line}</p>
        <div class="bar"><i style="width:${p.pct}%"></i></div><span class="muted">${STAGES[p.stage][0]} · ${p.pct}%</span></div>
        <div class="cc-f">${go("eureka/" + k, "Follow the build")}${go("eureka/" + k + "/waitlist", "Join the waitlist", "b b-c")}</div></article>`).join("")}</div>` }),
    "eureka/quidquo": (tab) => product("quidquo", tab),
    "eureka/handlr": (tab) => product("handlr", tab),
    "eureka/blong": (tab) => product("blong", tab),

    /* ---------------- VEaaS */
    "veaas/overview": () => ({ space: "veaas", title: "Overview", icon: "layout-grid", sub: "Venture Ecosystem-as-a-Service: a complete, working venture ecosystem, designed for your market or your audience.", html: `
      <div class="tabset col"><div class="tabs"><button type="button" class="on" data-tab="about">About</button><button type="button" data-tab="six">Six pillars</button><button type="button" data-tab="how">How we work</button><button type="button" data-tab="get">What you get</button></div>
      <div data-pane="about" class="on">
        <div class="ban" style="height:220px;border-radius:18px"><img src="${A}photos/wing-veaas.webp" alt=""></div>
        <p class="muted">We don't sell one program or one event. We design and build the whole ecosystem with you, run it alongside your team until it works, then hand it over with the support you need.</p>
        <div class="grid"><div class="card"><span class="eb">Scope A</span><h3>A complete market</h3><p class="muted">An ecosystem for a country, a city or an economic zone: every stakeholder, connected and running.</p><span class="tags"><span>Governments</span><span>Economic zones</span><span>Development agencies</span></span></div>
        <div class="card"><span class="eb">Scope B</span><h3>A micro-ecosystem</h3><p class="muted">An ecosystem for an enabler's cohort: its founders, mentors, investors and partners.</p><span class="tags"><span>Universities</span><span>Corporates</span><span>Accelerators</span><span>Funds</span></span></div></div>
        <div class="card ink"><h3>We run what we sell</h3><p class="muted">Every element we offer is something VentureWeavers already operates: Outloud, The Venture School, BRICKR and Eureka. 30+ years of combined experience, 500+ ventures evaluated, 100+ advised.</p></div>
      </div>
      <div data-pane="six"><div class="list">
        ${li("graduation-cap", "Education", "Programs, masterclasses and a classroom for founders and teams · The Venture School")}
        ${li("radar", "Intelligence", "Ecosystem mapping, market insight and impact dashboards · VW research")}
        ${li("megaphone", "Media & outreach", "Shows, content and distribution that put the ecosystem on the map · Outloud")}
        ${li("handshake", "Support", "Curated access to experts, mentors and service providers · BRICKR network")}
        ${li("landmark", "Capital", "Investor access and capital-formation tools · QuidQuo")}
        ${li("building-2", "Space & community", "Desks, offices, halls and the communities that meet there · BLong communities")}
        ${li("sparkles", "Digital experience", "At the centre: the member app, admin system and AI agents that run every pillar")}
      </div></div>
      <div data-pane="how"><div class="card"><h3>Build. Operate. Transfer. Support.</h3>${steps([["Build", "Strategy, design, processes, platform and team, set up from day one."], ["Operate", "We run it with your team: first cohorts, events, programs and deals."], ["Transfer", "We hand over people, processes and platform, and train your team."], ["Support", "Ongoing advice, platform updates and access to our network."]])}</div>
        <div class="card"><h3>Working together</h3><div class="kv"><div>Build<b>Setup fee · TBA</b></div><div>Operate<b>Monthly fee · TBA</b></div><div>Platform<b>Licence · TBA</b></div><div>Support<b>Package · TBA</b></div></div><p class="muted">Start with a pilot: one cohort, to prove the model before scaling to the full ecosystem.</p></div></div>
      <div data-pane="get"><div class="list">
        ${li("book-open", "Manual & SOPs", "How every part of the ecosystem runs, step by step")}
        ${li("monitor-smartphone", "Platform & operating tools", "The community platform, capital tools and dashboards to run it day to day")}
        ${li("chart-pie", "Financial plan", "Budget, revenue model and a path to sustainability")}
        ${li("route", "Action plan", "A phased roadmap with milestones and the numbers to track")}
      </div></div>
      </div>${go("veaas/request", `${ic("calendar-plus")}Request a meeting`, "b b-c b-lg")}` }),
    "veaas/request": () => ({ space: "veaas", title: "Request a meeting", icon: "calendar-plus", sub: "Tell us about your organisation and what you want to build. We review every request and send you a link to book a call.", html: `
      <div class="card"><form class="f" ${okForm("Request received", "Thanks. We'll review it within 2 working days and email you a link to book a call with the partners.")}>
        <div class="two"><label>Your name<input required value="Laila Mansour"></label><label>Role<input required placeholder="e.g. Director of innovation"></label></div>
        <div class="two"><label>Organisation<input required placeholder="Organisation name"></label><label>Country<input required placeholder="Country"></label></div>
        <label>Organisation type</label><div class="pick"><button type="button">Government</button><button type="button">Economic zone or agency</button><button type="button">University</button><button type="button">Corporate</button><button type="button">Accelerator or fund</button><button type="button">Other</button></div>
        <label>Scope</label><div class="pick"><button type="button">A complete market</button><button type="button">A micro-ecosystem</button><button type="button">Not sure yet</button></div>
        <label>Which elements interest you most?</label><div class="pick" data-multi><button type="button">Education</button><button type="button">Intelligence</button><button type="button">Media &amp; outreach</button><button type="button">Support</button><button type="button">Capital</button><button type="button">Space &amp; community</button></div>
        <label>What do you want to build?<textarea required placeholder="Who it's for, and what success looks like"></textarea></label>
        <label>When would you like to start?<select><option>In the next 3 months</option><option>In 3–6 months</option><option>Later this year</option><option>Just exploring</option></select></label>
        <button class="b b-c b-lg" type="submit">${ic("send")}Send request</button>
      </form></div>` }),

    /* ---------------- My space */
    "me/tickets": () => ({ space: "me", title: "Tickets", icon: "ticket", sub: "Your seats for shows and masterclasses.", html: `
      <div class="card"><div class="list">${li("", "Open Floor · Show 01", "Attended · Thank you for coming", `<span class="st g">Attended</span>`, "photos/show.webp")}</div></div>
      <div class="card"><h3>Coming up</h3><p class="muted">No seats booked yet. Show 02 is coming soon.</p>${go("outloud/live", "See live content", "b b-c")}</div>` }),
    "me/learning": () => ({ space: "me", title: "Learning", icon: "book-marked", sub: "Programs and masterclasses you have applied to or joined.", html: `
      <div class="card"><div class="list">${li("graduation-cap", "TVAC · The Venture Asset Class", "You'll be notified when applications open", `<span class="st a">Notify me</span>`)}</div></div>${go("tvs/programs", "Explore programs", "b")}` }),
    "me/requests": () => ({ space: "me", title: "Requests", icon: "inbox", sub: "Meetings and requests you have sent to the team.", html: `
      <div class="card"><div class="list">${li("briefcase", "Growth diagnostic", "BRICKR · Preferred slot Tue 8 Dec, 11:00 Cairo", `<span class="st g">Confirmed</span>`)}${li("building-2", "VEaaS · Micro-ecosystem", "Sent 2 Dec · In review", `<span class="st">In review</span>`)}</div></div>` }),
    "me/payments": () => ({ space: "me", title: "Payments", icon: "credit-card", sub: "Seats, program fees and payment requests, with their references.", html: `
      <div class="card"><div class="list">${li("receipt", "Open Floor · Show 01", "VWP-1021 · Bank transfer", `<span class="st g">Paid</span>`)}</div></div><p class="sample">Sample payment.</p>` }),
    "me/news": () => ({ space: "me", title: "My news", icon: "megaphone", sub: "Stories you have shared about your business, and where they are in review.", html: `
      <div class="card"><div class="list">${li("megaphone", "We launched our second product", "Launch · Sent 28 Nov", `<span class="st v">In review</span>`)}</div></div>${go("me/share", `${ic("plus")}Share your news`, "b b-c")}` }),
    "me/share": () => ({ space: "me", title: "Share your news", icon: "megaphone", detail: true, html: `
      <div class="card"><form class="f" ${okForm("Thanks for sharing", "The partners will review it. You'll hear back in your notifications.")}>
        <label>Type</label><div class="pick"><button type="button">Funding round</button><button type="button">Launch</button><button type="button">Partnership</button><button type="button">New hire</button><button type="button">Milestone or award</button><button type="button">Event</button><button type="button">Other</button></div>
        <label>Headline<input required maxlength="120"></label><label>Summary<textarea maxlength="300" required></textarea></label>
        <label>Preferred section<select><option>Either</option><option>VW Newsletter</option><option>VW Notes</option></select></label>
        <button class="b b-c b-lg" type="submit">Send for review</button></form></div>` }),
    "me/saved": () => ({ space: "me", title: "Saved", icon: "bookmark", sub: "Shows, programs, services and posts you saved for later.", html: `
      <div class="grid">${cc({ img: "rooms/tvs.webp", bl: "TVS", title: "TVAC · The Venture Asset Class", foot: go("tvs/program", "Open"), go: "tvs/program" })}${cc({ img: "photos/room.webp", bl: "BRICKR", title: "Fractional leadership", foot: go("brickr/service/fractional-leadership", "Open"), go: "brickr/service/fractional-leadership" })}</div>` }),
    "me/profile": () => ({ space: "me", title: "Profile settings", icon: "sliders-horizontal", sub: "How you appear to the team, and how we reach you.", html: `
      <div class="card"><form class="f" ${okForm("Saved", "Your profile is up to date.")}>
        <div class="li" style="border:0;padding:0"><span class="ic" style="width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#2b8a7a,#02686f);color:#fff;font-family:var(--head);font-size:22px">LM</span><span class="tx"><b>Laila Mansour</b><span>laila@example.com</span></span><button type="button" class="b" data-toast="Photo upload opens here">${ic("camera")}Change photo</button></div>
        <div class="two"><label>First name<input value="Laila"></label><label>Last name<input value="Mansour"></label></div>
        <div class="two"><label>Mobile<input value="+20 100 000 0000"></label><label>Email<input value="laila@example.com" disabled></label></div>
        <div class="two"><label>LinkedIn<input placeholder="Optional"></label><label>Country<input value="Egypt"></label></div>
        <label>Ecosystem roles</label><div class="pick" data-multi><button type="button" class="on">Founder</button><button type="button">Angel Investor</button><button type="button">Institutional investor</button><button type="button">Corporate</button><button type="button">Institutional Enabler</button><button type="button">Venture Studio</button><button type="button">Expert</button><button type="button">Mentor</button><button type="button">Exploring the ecosystem</button></div>
        <label>How we communicate</label><div class="pick" data-multi><button type="button" class="on">WhatsApp</button><button type="button" class="on">Email</button><button type="button">Call</button></div>
        <div class="card"><div class="sec-h"><h3>Businesses</h3><button type="button" class="b" data-toast="Adds a business in the real app">${ic("plus")}Add</button></div>${li("building-2", "Sample Venture", "Venture · Seed · Founder")}</div>
        <button class="b b-t b-lg" type="submit">Save changes</button></form></div>` }),

    /* ---------------- top bar */
    home: () => ({ space: "house", title: "Home", icon: "house", sub: "What's next for you and what's new across every pillar.", html: `
      <h2 style="font-size:26px">Good evening, Laila</h2>
      <div class="tiles">
        <button type="button" class="tile" data-go="outloud/event"><div class="ban"><img src="${A}photos/round.webp" alt=""></div><div><b>Open Floor · Show 02</b><span>Coming soon · Date TBA</span></div></button>
        <button type="button" class="tile" data-go="tvs/program"><div class="ban"><img src="${A}rooms/tvs.webp" alt="" style="object-fit:contain"></div><div><b>TVAC</b><span>You'll hear when it opens</span></div></button>
        <button type="button" class="tile" data-go="me/requests"><div class="ban"><img src="${A}photos/room.webp" alt=""></div><div><b>BRICKR meeting</b><span>Tue 8 Dec, 11:00 Cairo</span></div></button>
        <button type="button" class="tile" data-go="eureka/quidquo"><div class="ban" style="background:#0A0B0A;display:grid;place-items:center"><img src="${A}products/quidquo.svg" alt="" style="height:28px;width:auto;object-fit:contain"></div><div><b>Eureka · QuidQuo</b><span>Follow the build</span></div></button>
      </div>
      <div class="card"><h3>New across the pillars</h3><div class="list">
        ${li("book-open", "New VW Notes: What we learned running Open Floor", "Outloud · Blogs", go("outloud/post", "Read"))}
        ${li("flask-conical", "Handlr moved to Design", "Eureka · Build log", go("eureka/handlr", "See"))}
        ${li("building-2", "VEaaS: build an ecosystem with us", "For organisations", go("veaas/overview", "Open"))}
      </div></div>` }),
    notifications: () => ({ space: "house", title: "Notifications", icon: "bell", sub: "Everything that needs your attention.", html: `
      <div class="sec-h"><span></span><button type="button" class="b" data-act="readall">${ic("check-check")}Mark all read</button></div>
      <div class="card"><div class="list">
        <div class="li unread"><span class="ic">${ic("calendar-check")}</span><span class="tx"><b>Your BRICKR meeting is confirmed</b><span>Tue 8 Dec, 11:00 Cairo · Meet link in Requests</span></span>${go("me/requests", "Open")}</div>
        <div class="li unread"><span class="ic">${ic("flask-conical")}</span><span class="tx"><b>QuidQuo has a new build log entry</b><span>Eureka · 2 hours ago</span></span>${go("eureka/quidquo", "Open")}</div>
        <div class="li"><span class="ic">${ic("megaphone")}</span><span class="tx"><b>Your news is in review</b><span>We launched our second product · 28 Nov</span></span>${go("me/news", "Open")}</div>
      </div></div>` }),
    messages: () => ({ space: "house", title: "Messages", icon: "message-square", sub: "Your conversation with the VentureWeavers team.", html: `
      <div class="chat" id="chat"><div class="msg">Hi Laila, welcome to VentureWeavers. Ask us anything here.<small>VentureWeavers team · 1 Dec</small></div><div class="msg me">Thanks! When will Show 02 be announced?<small>You · 1 Dec</small></div><div class="msg">Soon. Tap Notify me on the show and you'll hear first.<small>Karim · 1 Dec</small></div></div>
      <form class="compose" id="compose"><input placeholder="Write a message" maxlength="2000" aria-label="Message"><button class="b b-t b-lg" type="submit">${ic("send")}Send</button></form>` }),
  };

  function brickrList(kind) {
    const list = SERVICES.filter((s) => s.kind === kind);
    return { space: "brickr", title: kind === "m" ? "Mentorship" : "Fractional services", icon: kind === "m" ? "compass" : "briefcase",
      sub: kind === "m" ? "Personal, output-oriented sessions that end in decisions and actions, tracked to completion." : "Experienced partners inside your venture or portfolio: in the decisions, in the work, measured by what it produces.",
      html: `<div class="row2"><div class="col"><div class="grid">${list.map((s) => cc({ img: s.img, bl: s.chip, title: s.name, desc: s.desc, tags: s.tags, go: "brickr/service/" + s.slug, foot: `<span style="margin-right:auto">${prov()}</span>${go("brickr/service/" + s.slug, "View details")}${go("brickr/meeting/" + s.slug, "Request a meeting", "b b-c")}` })).join("")}</div>
        <div class="card lock"><span class="ic" style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:rgba(181,83,47,.2);color:#e8896a">${ic("lock")}</span><span class="muted"><b style="color:#fff">Client space</b><br>Your project, plan and tasks, files and monthly reviews. Opens when you become a client.</span></div></div>
        <aside class="col"><div class="card"><h3>How it works</h3>${steps([["Request a meeting", "Pick a service, a day and a time."], ["We confirm", "Within 1–2 working days, by email."], ["Intro call", "30 minutes with both partners."], ["Proposal", "Scope, plan and terms, then we start."]])}</div>
        <div class="card">${go("me/requests", `${ic("inbox")}My requests`)}</div></aside></div>` };
  }

  function meetingForm(what, slotsOn = false) {
    return `<div class="card"><span class="eb">${what}</span><form class="f" ${okForm("Request sent", "We'll confirm within 1–2 working days by email, with a Google Meet link.")}>
      ${slotsOn ? `<label>Preferred day (Sun–Thu)</label><div class="pick">${slots().map((d, i) => `<button type="button" ${i === 0 ? 'class="on"' : ""}>${d}</button>`).join("")}</div>
      <label>Preferred time (Cairo)</label><div class="pick">${["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"].map((t, i) => `<button type="button" ${i === 1 ? 'class="on"' : ""}>${t}</button>`).join("")}</div>` : `<div class="two"><label>Organisation<input required placeholder="Team, portfolio or community"></label><label>How many people?<input placeholder="e.g. 25"></label></div>`}
      <label>What would you like to discuss?<textarea required placeholder="A few lines so we come prepared"></textarea></label>
      <button class="b b-c b-lg" type="submit">${ic("calendar-plus")}Send request</button></form></div>`;
  }

  function product(key, tab) {
    const p = PRODUCTS[key], wl = tab === "waitlist";
    return { space: "eureka", title: p.name, icon: "flask-conical", detail: true, html: `
      <div style="--pc:${p.pc};--pf:${p.pf};--t:${p.pc};--c:${p.pc}" class="col">
      <div class="prod-ban" style="background:${p.bg}">${p.logo}</div>
      <div class="sec-h"><p class="muted" style="font-size:15px">${p.line}</p><span class="st" style="background:${p.pc};color:${p.pf}">In development</span></div>
      <div class="tabset col"><div class="tabs"><button type="button" ${wl ? "" : 'class="on"'} data-tab="prog">Progress</button><button type="button" ${wl ? 'class="on"' : ""} data-tab="wait">Waiting list</button></div>
        <div data-pane="prog" ${wl ? "" : 'class="on"'}>
          <div class="card"><div class="sec-h"><h3>Where it is</h3><b>${p.pct}%</b></div><div class="bar"><i style="width:${p.pct}%"></i></div>
          <div>${STAGES.map(([n, d], i) => `<div class="stage-li ${i < p.stage ? "done" : i === p.stage ? "now" : ""}"><span class="n">${i < p.stage ? "✓" : i + 1}</span><span><b>${n}</b><span>${d}${i === p.stage ? " · In progress" : ""}</span></span></div>`).join("")}</div></div>
          <div class="card"><h3>Build log</h3><div class="log"><div><small>3 Dec 2026</small><b>First prototype in testing</b>Early users are trying the core flow.</div><div><small>20 Nov 2026</small><b>Research wrapped up</b>30+ conversations with the people it's for.</div></div><p class="sample">Sample entries.</p></div>
          <button type="button" class="b b-c b-lg" data-tabgo="wait">Join the waitlist</button>
        </div>
        <div data-pane="wait" ${wl ? 'class="on"' : ""}>
          <div class="card"><h3>Be first in</h3><p class="muted">Join the waitlist and we'll let you in early. One entry per member.</p>
          <form class="f" ${okForm("You're on the list", `We'll let you know as soon as ${p.name} opens to the waitlist.`)}><label>I am a</label><div class="pick">${p.roles.map((r, i) => `<button type="button" ${i === 0 ? 'class="on"' : ""}>${r}</button>`).join("")}</div>
          <label>What would you use it for?<textarea placeholder="Optional"></textarea></label><button type="submit" class="b b-c b-lg">Join the waitlist</button></form></div>
        </div>
      </div></div>` };
  }

  /* ------------------------------------------------------------ panel open / close */
  const panel = $("#panel"), pBody = $("#pBody"), crumb = $("#crumb"), lead = $("#pLead");
  let openRoute = null;
  function resolve(route) {
    const parts = route.split("/");
    for (let n = parts.length; n > 0; n--) {
      const key = parts.slice(0, n).join("/");
      if (P[key]) return P[key](parts.slice(n).join("/"));
    }
    return null;
  }
  function openPanel(route) {
    const m = resolve(route);
    if (!m) return;
    openRoute = route;
    const sp = m.space;
    if (sp !== "house") goSlide(idx(sp), false);
    panel.className = `panel p-${sp}`;
    panel.style.setProperty("--c", C[sp]); panel.style.setProperty("--t", T[sp]);
    lead.innerHTML = m.detail ? `<button type="button" class="p-back" id="pBack">${ic("arrow-left")}Back</button>` : `<span class="p-chip">${ic(m.icon)}</span>`;
    crumb.innerHTML = `${sp !== "house" ? `<button type="button" data-close>${NAMES[sp]}</button>${ic("chevron-right")}` : ""}<b>${m.title}</b>`;
    pBody.innerHTML = `<div class="p-in">${m.detail ? "" : `<div><h1 class="p-title" id="pTitle">${m.title}</h1>${m.sub ? `<p class="p-sub">${m.sub}</p>` : ""}</div>`}${m.html}</div>`;
    if (m.detail) pBody.querySelector(".p-in").insertAdjacentHTML("afterbegin", `<span id="pTitle" hidden>${m.title}</span>`);
    app.classList.add("open");
    $("#stage").inert = true;
    pBody.scrollTop = 0;
    icons();
    $("#pBack")?.addEventListener("click", () => history.back());
    setTimeout(() => $("#pClose").focus({ preventScroll: true }), 50);
  }
  function closePanel() {
    if (!app.classList.contains("open")) return;
    app.classList.remove("open");
    $("#stage").inert = false;
    openRoute = null;
    history.pushState(null, "", `#s=${SLIDES[cur].key}`);
  }
  $("#pClose").addEventListener("click", closePanel);
  $("#shade").addEventListener("click", closePanel);

  function fromHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    const p = h.get("p"), s = h.get("s");
    if (p) { if (p !== openRoute) openPanel(p); return; }
    if (app.classList.contains("open")) { app.classList.remove("open"); $("#stage").inert = false; openRoute = null; }
    if (s) goSlide(idx(s), false);
  }
  addEventListener("hashchange", fromHash);

  /* ------------------------------------------------------------ toast */
  const toastEl = $("#toast");
  let toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), 2400); }

  /* ------------------------------------------------------------ one click handler for everything */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) return;
    if (t.matches("[data-go]")) { e.preventDefault(); location.hash = "p=" + t.dataset.go; return; }
    if (t.matches("[data-slide]")) { e.preventDefault(); if (app.classList.contains("open")) closePanel(); goSlide(idx(t.dataset.slide)); return; }
    if (t.matches("[data-close]")) { closePanel(); return; }
    if (t.matches("[data-notify]")) {
      const done = t.classList.toggle("done");
      if (done) { t.dataset.label = t.innerHTML; t.innerHTML = `${ic("check")}${t.dataset.notify || "We'll let you know"}`; icons(); toast(t.dataset.notify ? "Subscribed to the VW Newsletter" : "Done. You'll hear first."); }
      else { t.innerHTML = t.dataset.label; icons(); }
      return;
    }
    if (t.matches("[data-save]")) { const on = t.classList.toggle("done"); toast(on ? "Saved to My space › Saved" : "Removed from Saved"); return; }
    if (t.matches("[data-toast]")) { toast(t.dataset.toast); return; }
    if (t.matches("[data-tab]")) { const set = t.closest(".tabset"); $$("[data-tab]", set).forEach((b) => b.classList.toggle("on", b === t)); $$("[data-pane]", set).forEach((p) => p.classList.toggle("on", p.dataset.pane === t.dataset.tab)); return; }
    if (t.matches("[data-tabgo]")) { const set = t.closest(".tabset"); $(`[data-tab="${t.dataset.tabgo}"]`, set).click(); pBody.scrollTop = 0; return; }
    if (t.closest(".pick")) { const pk = t.closest(".pick"); if (pk.hasAttribute("data-multi")) t.classList.toggle("on"); else $$("button", pk).forEach((b) => b.classList.toggle("on", b === t)); return; }
    if (t.closest("[data-filter]")) {
      const bar = t.closest("[data-filter]"), v = t.dataset.v;
      $$("button", bar).forEach((b) => b.classList.toggle("on", b === t));
      $$("[data-k]", pBody).forEach((el) => { if (el.dataset.k) el.style.display = v === "all" || el.dataset.k === v ? "" : "none"; });
      return;
    }
    if (t.matches('[data-act="signout"]')) { toast("In the real app this signs you out."); return; }
    if (t.matches('[data-act="readall"]')) { $$(".unread", pBody).forEach((x) => x.classList.remove("unread")); $("#badge")?.remove(); toast("All caught up"); return; }
  });

  document.addEventListener("submit", (e) => {
    const f = e.target;
    e.preventDefault();
    if (f.id === "compose") {
      const inp = $("input", f), v = inp.value.trim();
      if (!v) return;
      const chat = $("#chat");
      chat.insertAdjacentHTML("beforeend", `<div class="msg me"></div>`);
      chat.lastElementChild.textContent = v;
      chat.lastElementChild.insertAdjacentHTML("beforeend", "<small>You · now</small>");
      inp.value = "";
      setTimeout(() => { chat.insertAdjacentHTML("beforeend", `<div class="msg">Thanks, Laila. The team will reply here soon.<small>VentureWeavers team · now</small></div>`); pBody.scrollTop = pBody.scrollHeight; }, 1100);
      pBody.scrollTop = pBody.scrollHeight;
      return;
    }
    if (f.classList.contains("f")) {
      f.outerHTML = `<div class="ok">${ic("check")}<h3>${f.dataset.okTitle || "Done"}</h3><p>${f.dataset.ok || ""}</p><button type="button" class="b" data-close>Close</button></div>`;
      icons();
      pBody.scrollTop = 0;
    }
  });

  /* ------------------------------------------------------------ start */
  /* the particle field (field.js) asks what is on screen: the five forms on Home, one form per pillar */
  window.VW_APP = {
    resolve() {
      const i = cur, s = SLIDES[i], el = slides[i]; // the screen being moved to, so the shape dissolves the moment the move starts
      const open = app.classList.contains("open");
      // where a box will sit once its screen has settled (screens slide and scale while moving)
      const rest = (box) => {
        const inner = el.firstElementChild, ir = inner.getBoundingClientRect(), b = box.getBoundingClientRect(), tr = track.getBoundingClientRect();
        const sc = ir.width / Math.max(1, inner.offsetWidth), icx = ir.left + ir.width / 2, icy = ir.top + ir.height / 2;
        const cx = tr.left + tr.width / 2 + (b.left + b.width / 2 - icx) / sc, cy = icy + (b.top + b.height / 2 - icy) / sc, w = b.width / sc, h = b.height / sc;
        return { left: cx - w / 2, top: cy - h / 2, width: w, height: h };
      };
      if (s.key === "house") return { name: "deck", deck: $("#deck"), deckRest: rest($("#deck")), tiles: $$("[data-tile]", el), dim: open ? 0.25 : 1 };
      if (s.key === "me") return { name: "ambient", dim: 0 };
      return { name: s.key, rect: rest($(".bld", el)), dim: open ? 0.25 : 1 };
    },
  };
  $$("[data-focus]").forEach((t) => {
    t.addEventListener("pointerenter", () => window.VWField?.focus(t.dataset.focus));
    t.addEventListener("pointerleave", () => window.VWField?.focus(null));
  });
  addEventListener("resize", () => { sizePan(); track.scrollTo({ left: cur * track.clientWidth }); morph(); dockArrows(); });
  icons();
  sizePan();
  setCur(0);
  morph();
  fromHash();
  requestAnimationFrame(dockArrows);
})();
