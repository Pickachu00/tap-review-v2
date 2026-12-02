// Fixed look for every card
const FLOW_SECONDS = 1.8; // dot grid speed, lower = faster

// Brand-style button colours. glow = the button's own colour, used as a soft outer light
const BTN = {
  google: { g: "linear-gradient(90deg,#D9A90C,#F7D54E 50%,#E9B80F)", tx: "#1B1500", glow: "rgba(255,200,40,.6)" },
  wa:     { g: "linear-gradient(90deg,#1DB954,#5CE68F 50%,#25D366)", tx: "#ffffff", glow: "rgba(37,211,102,.6)" },
  ig:     { g: "linear-gradient(90deg,#F58529,#DD2A7B 55%,#8134AF)", tx: "#ffffff", glow: "rgba(221,42,123,.6)" },
  fb:     { g: "linear-gradient(90deg,#1877F2,#6AA8FF 50%,#1565D8)", tx: "#ffffff", glow: "rgba(24,119,242,.65)" },
  menu:   { g: "linear-gradient(90deg,#0E7C6B,#3CD6B5 50%,#0E8F7A)", tx: "#ffffff", glow: "rgba(60,214,181,.6)" },
  svc:    { g: "linear-gradient(90deg,#1E3A8A,#5B8DEF 50%,#2E5BD0)", tx: "#ffffff", glow: "rgba(91,141,239,.65)" },
};

const CSS = `
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:30px 18px 26px;color:#ffffff;font-family:Montserrat,sans-serif;background:linear-gradient(180deg,#040814 0%,#0B1A3F 35%,#1452C4 70%,#3B8BFF 100%) fixed}
@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes sweep{0%{background-position:150% 0}100%{background-position:-150% 0}}
@keyframes shine{0%{left:-45%}55%,100%{left:120%}}
@keyframes btnIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes up{from{transform:translateY(80px);opacity:0}to{transform:none;opacity:1}}
@keyframes miIn{to{opacity:1;transform:none}}
@keyframes svcIn{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes flow{from{background-position:0 0}to{background-position:0 26px}}
@keyframes twinkle{0%,100%{fill:rgba(255,230,0,.18);filter:drop-shadow(0 0 2px rgba(255,230,0,.2))}50%{fill:#FFE600;filter:drop-shadow(0 0 12px rgba(255,230,0,.85))}}
.dust{position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.6;background-size:26px 26px;animation:flow ${FLOW_SECONDS}s linear infinite}
.dust.lt{background-image:radial-gradient(circle,#ffffff 1.2px,transparent 1.7px);-webkit-mask-image:linear-gradient(180deg,#000 15%,rgba(0,0,0,0) 60%);mask-image:linear-gradient(180deg,#000 15%,rgba(0,0,0,0) 60%)}
.dust.dk{background-image:radial-gradient(circle,#061238 1.2px,transparent 1.7px);-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,0) 40%,#000 85%);mask-image:linear-gradient(180deg,rgba(0,0,0,0) 40%,#000 85%)}
.stars{position:relative;z-index:1;display:flex;gap:10px;justify-content:center;margin:0 0 16px}
.star{width:50px;height:50px}
.star.on{fill:#FFE600;filter:drop-shadow(0 0 10px rgba(255,230,0,.75))}
.star.load{fill:rgba(255,230,0,.2);animation:twinkle 1.6s ease-in-out infinite;animation-delay:var(--sd,0s)}
.card{position:relative;z-index:1;width:100%;max-width:440px;padding:32px 24px 28px;border-radius:26px;text-align:center;background:linear-gradient(180deg,#0A1A3F 0%,#0B2D74 55%,#0A4FC4 100%);border:1px solid rgba(255,214,90,.55);box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 36px rgba(255,200,60,.18);animation:rise .9s cubic-bezier(.2,.8,.2,1) both;overflow:hidden}
.card::before{content:"";position:absolute;inset:0;border-radius:26px;padding:1px;background:linear-gradient(120deg,transparent 30%,#FFD65A 50%,transparent 70%);background-size:250% 100%;animation:sweep 6s linear infinite;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.shop{margin:0;font-family:"Playfair Display",serif;font-size:30px;font-weight:800;line-height:1.2;color:#ffffff;text-shadow:0 2px 0 rgba(0,0,0,.35);cursor:pointer;user-select:none;-webkit-user-select:none}
.shop-line{width:56%;height:2px;margin:14px auto 0;border-radius:99px;background:linear-gradient(90deg,transparent,#FFD65A,transparent);box-shadow:0 0 12px rgba(255,214,90,.6)}
.sub{margin:14px 0 0;font-size:12px;font-weight:600;letter-spacing:2.5px;text-transform:uppercase;color:#9DB8F0}
.hours{display:flex;align-items:center;justify-content:center;gap:8px;margin:12px 0 0;font-size:13px;color:#ffffff}
.dot{width:8px;height:8px;border-radius:50%;display:inline-block}
.dot.on{background:#5be49b;box-shadow:0 0 8px #5be49b;animation:blink 1.8s ease-in-out infinite}
.dot.off{background:#ff6b6b;box-shadow:0 0 6px #ff6b6b}
.btn{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;width:100%;margin:14px 0 0;padding:14px 18px;border-radius:16px;border:0;background:var(--g);color:var(--tx);font-family:Montserrat,sans-serif;font-size:15px;font-weight:600;text-decoration:none;text-align:left;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 10px 22px rgba(0,0,0,.35),0 0 24px var(--glow);transition:transform .15s,box-shadow .15s;animation:btnIn .6s ease-out both;animation-delay:var(--d,0s)}
.btn::before{content:"";position:absolute;top:0;bottom:0;left:-45%;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.4),transparent);transform:skewX(-20deg);animation:shine 4.5s ease-in-out infinite;pointer-events:none}
.btn:hover{transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 12px 26px rgba(0,0,0,.4),0 0 30px var(--glow)}
.btn:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 4px 10px rgba(0,0,0,.3),0 0 14px var(--glow)}
.ico{flex-shrink:0;width:30px;height:30px;display:flex;align-items:center;justify-content:center;color:var(--tx)}
.ico svg{width:24px;height:24px}
.btn-label{flex:1;text-align:center;padding-right:30px}
.msg{margin:14px 0 0;padding:14px;border-radius:14px;background:rgba(4,8,20,.45);border:1px solid rgba(255,214,90,.45);color:#ffffff;font-size:14px;line-height:1.5}
.footer{position:relative;z-index:1;margin-top:24px;font-size:11px;color:rgba(255,255,255,.7);text-align:center;letter-spacing:.4px}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:none;align-items:flex-end;justify-content:center;z-index:50}
.overlay.open{display:flex;animation:fadeIn .3s ease-out}
.sheet{display:flex;flex-direction:column;width:100%;max-width:440px;height:80vh;background:linear-gradient(180deg,#0A1A3F 0%,#0B2D74 55%,#0A4FC4 100%);border-radius:26px 26px 0 0;border:1px solid rgba(255,214,90,.55);border-bottom:0;box-shadow:0 -20px 60px rgba(0,0,0,.6);overflow:hidden;animation:up .45s cubic-bezier(.2,.8,.2,1)}
.sheet-head{flex:0 0 auto;padding:18px 22px 14px;text-align:center;border-bottom:1px solid rgba(255,214,90,.35)}
.grip{width:44px;height:4px;border-radius:99px;background:#FFD65A;margin:0 auto 12px}
.sheet h3{margin:0;font-family:"Playfair Display",serif;font-size:24px;font-weight:800;color:#ffffff}
.sheet .sub2{margin:6px 0 0;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:#9DB8F0}
.sheet-foot{flex:0 0 auto;padding:12px 20px 22px;border-top:1px solid rgba(255,214,90,.35)}
.close{width:100%;padding:14px;border:0;border-radius:14px;background:linear-gradient(90deg,#D9A90C,#F7D54E 50%,#E9B80F);color:#1B1500;font-weight:700;font-size:15px;cursor:pointer;font-family:Montserrat,sans-serif;box-shadow:0 0 18px rgba(255,200,40,.5)}
.close:active{transform:translateY(2px)}
.svc-list{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:16px 20px}
.svc{display:flex;gap:14px;align-items:center;padding:14px 16px;margin-bottom:10px;border-radius:16px;background:rgba(4,8,20,.35);border:1px solid rgba(255,214,90,.35);font-size:15px;line-height:1.4;color:#ffffff;animation:svcIn .5s ease-out both}
.svc b{flex-shrink:0;width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#FFE066,#D9A90C);color:#1B1500;display:flex;align-items:center;justify-content:center;font-size:13px}
.mlist{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:18px 22px 10px}
.mg{margin-bottom:22px}
.mg h4{margin:0 0 12px;display:flex;align-items:center;gap:10px;font-family:"Playfair Display",serif;font-size:18px;font-weight:700;letter-spacing:1px;color:#ffffff}
.mg h4::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,#FFD65A,transparent)}
.mi{padding:8px 0 12px;border-bottom:1px dashed rgba(255,214,90,.35);opacity:0;transform:translateY(10px);animation:miIn .5s ease-out forwards}
.mi-row{display:flex;align-items:baseline;gap:8px;font-size:15px;color:#ffffff}
.mi-name{flex:0 1 auto;font-weight:600}
.mi-dots{flex:1;min-width:14px;border-bottom:1px dotted #FFD65A;transform:translateY(-4px)}
.mi-price{flex-shrink:0;font-weight:700;color:#FFE066}
.mi-desc{margin:4px 0 0;font-size:12.5px;font-style:italic;line-height:1.45;color:#9DB8F0;text-align:left}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}.mi,.svc{opacity:1;transform:none}.dust{display:none}}
`;

// Icons use currentColor, so each button's own text colour is used
const ICON = {
  maps: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>`,
  wa: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c2.2.9 2.6.7 3.1.7a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c-.1-.1-.2-.2-.4-.3z"/></svg>`,
  ig: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>`,
  fb: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.2c0-.9.3-1.4 1.5-1.4H17V2h-2.6C11.6 2 10.7 3.8 10.7 6v2H8v3.4h2.7V22H14V11.4h2.8l.4-3.4z"/></svg>`,
  svc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 9h6M8 13h6"/></svg>`,
};

const STAR = `<svg class="star %CLS%" style="%STYLE%" viewBox="0 0 24 24"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>`;

// Filled stars glow steadily. The rest pulse softly, like reviews still loading.
// Default is 3 filled stars when info.rating is not set.
function starsHtml(rating) {
  const r = Math.min(5, Math.max(0, Math.round(Number(rating ?? 3))));
  let out = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= r) {
      out += STAR.replace("%CLS%", "on").replace("%STYLE%", "");
    } else {
      out += STAR.replace("%CLS%", "load").replace("%STYLE%", `--sd:${((i - r - 1) * 0.3).toFixed(1)}s`);
    }
  }
  return `<div class="stars" aria-label="${r} of 5 stars">${out}</div>`;
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function fmtTime(t) {
  const [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  const hh = ((h + 11) % 12) + 1;
  return hh + ":" + String(m).padStart(2, "0") + " " + ap;
}

function toMin(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function hoursLine(info) {
  const h = info.hours;
  if (!h || typeof h !== "object") return "";
  const keys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const ist = new Date(Date.now() + 5.5 * 3600 * 1000);
  const today = h[keys[ist.getUTCDay()]];
  const valid = (x) => x && /^\d{2}:\d{2}$/.test(x.o || "") && /^\d{2}:\d{2}$/.test(x.c || "");
  if (!valid(today)) {
    return `<p class="hours"><span class="dot off"></span>Closed today</p>`;
  }
  const now = ist.getUTCHours() * 60 + ist.getUTCMinutes();
  const o = toMin(today.o);
  const c = toMin(today.c);
  const isOpen = c > o ? now >= o && now < c : now >= o || now < c;
  const text = isOpen
    ? `Open now · closes ${fmtTime(today.c)}`
    : `Closed now · opens ${fmtTime(today.o)}`;
  return `<p class="hours"><span class="dot ${isOpen ? "on" : "off"}"></span>${esc(text)}</p>`;
}

function page(body, opts = {}) {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Review Us</title><link rel="icon" type="image/png" href="/favicon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body><div class="dust lt" aria-hidden="true"></div><div class="dust dk" aria-hidden="true"></div>${opts.top || ""}<div class="card">${body}</div>${opts.extra || ""}<p class="footer">© 2026 Debajyoti Shaw. All rights reserved.</p>${opts.script || ""}</body></html>`,
    { headers: { "content-type": "text/html; charset=utf-8" } }
  );
}

async function logScan(env, card, request) {
  try {
    if (!env.DB) return;
    const country = request.cf && request.cf.country ? request.cf.country : null;
    await env.DB.prepare("INSERT INTO scans (card, ts, country) VALUES (?, ?, ?)")
      .bind(card, Date.now(), country)
      .run();
  } catch (e) {
    // ignore logging failures
  }
}

function linkBtn(href, icon, label, brand, style) {
  return `<a class="btn" href="${href}" target="_blank" rel="noopener" style="--g:${brand.g};--tx:${brand.tx};--glow:${brand.glow};${style}"><span class="ico">${icon}</span><span class="btn-label">${label}</span></a>`;
}

function openBtn(id, icon, label, brand, style) {
  return `<button class="btn" type="button" id="${id}" style="--g:${brand.g};--tx:${brand.tx};--glow:${brand.glow};${style}"><span class="ico">${icon}</span><span class="btn-label">${label}</span></button>`;
}

function menuPanel(info) {
  const items = Array.isArray(info.menuItems) ? info.menuItems : [];
  const groups = [];
  for (const it of items) {
    let g = groups.find((x) => x.cat === (it.cat || ""));
    if (!g) {
      g = { cat: it.cat || "", items: [] };
      groups.push(g);
    }
    g.items.push(it);
  }
  let idx = 0;
  const html = groups.map((g) => `
    <div class="mg">
      ${g.cat ? `<h4>${esc(g.cat)}</h4>` : ""}
      ${g.items.map((it) => {
        const delay = (idx++ * 0.06).toFixed(2);
        return `<div class="mi" style="animation-delay:${delay}s">
          <div class="mi-row"><span class="mi-name">${esc(it.name)}</span><span class="mi-dots"></span>${it.price ? `<span class="mi-price">${esc(it.price)}</span>` : ""}</div>
          ${it.desc ? `<p class="mi-desc">${esc(it.desc)}</p>` : ""}
        </div>`;
      }).join("")}
    </div>`).join("");

  return `
    <div class="overlay" id="menuOverlay">
      <div class="sheet">
        <div class="sheet-head">
          <div class="grip"></div>
          <h3>Our Menu</h3>
          <p class="sub2">${esc(info.name)}</p>
        </div>
        <div class="mlist" id="menuList">${html}</div>
        <div class="sheet-foot"><button class="close" type="button" id="menuClose">Close</button></div>
      </div>
    </div>`;
}

function servicesPanel(info, services) {
  return `
    <div class="overlay" id="svcOverlay">
      <div class="sheet">
        <div class="sheet-head">
          <div class="grip"></div>
          <h3>Our Services</h3>
          <p class="sub2">${esc(info.name)}</p>
        </div>
        <div class="svc-list" id="svcList">
          ${services.map((s, i) => `<div class="svc" style="animation-delay:${(i * 0.06).toFixed(2)}s"><b>${i + 1}</b><span>${esc(s)}</span></div>`).join("")}
        </div>
        <div class="sheet-foot"><button class="close" type="button" id="svcClose">Close</button></div>
      </div>
    </div>`;
}

export async function onRequest(context) {
  const { env, request } = context;
  const id = String(context.params.id || "").replace(/\D/g, "").slice(0, 6);

  if (!id) return new Response("Card not found", { status: 404 });

  const activated = await env.TAPREVIEW.get("pin:" + id);
  if (!activated) {
    return Response.redirect(new URL("/activate?card=" + id, request.url).href, 302);
  }

  const logging = logScan(env, id, request);
  context.waitUntil ? context.waitUntil(logging) : await logging;

  const info = JSON.parse((await env.TAPREVIEW.get("info:" + id)) || "{}");
  if (!info.name) {
    return page(`<p class="msg">This card is not set up yet.</p>`);
  }

  let n = 0;
  const d = () => `--d:${(n++ * 0.08).toFixed(2)}s`;

  const buttons = [];
  if (info.google) {
    buttons.push(linkBtn(`/go/${id}?b=google`, ICON.maps, "Leave a Google Review", BTN.google, d()));
  }
  if (info.whatsapp) {
    buttons.push(linkBtn(`/go/${id}?b=wa`, ICON.wa, "Connect on WhatsApp", BTN.wa, d()));
  }
  if (info.instagram) {
    buttons.push(linkBtn(`/go/${id}?b=ig`, ICON.ig, "Follow on Instagram", BTN.ig, d()));
  }
  if (info.facebook) {
    buttons.push(linkBtn(`/go/${id}?b=fb`, ICON.fb, "Like on Facebook", BTN.fb, d()));
  }

  const hasMenu = Array.isArray(info.menuItems) && info.menuItems.length > 0;
  if (hasMenu) {
    buttons.push(openBtn("menuOpen", ICON.menu, "View Menu", BTN.menu, d()));
  }

  const services = Array.isArray(info.services) ? info.services : [];
  if (services.length) {
    buttons.push(openBtn("svcOpen", ICON.svc, "Our Services", BTN.svc, d()));
  }

  const sub = [info.category, info.area].filter(Boolean).map(esc).join(" · ");

  const body = `
    <h2 class="shop" id="shop">${esc(info.name)}</h2>
    <div class="shop-line"></div>
    ${sub ? `<p class="sub">${sub}</p>` : ""}
    ${hoursLine(info)}
    ${buttons.length ? buttons.join("") : `<p class="msg">No links added yet.</p>`}`;

  const extra = (hasMenu ? menuPanel(info) : "") + (services.length ? servicesPanel(info, services) : "");

  const script = `<script>
(function(){
  var ID = "${id}";
  function track(b) {
    try { fetch("/go/" + ID + "?b=" + b + "&n=1", { keepalive: true }); } catch (e) {}
  }

  var el = document.getElementById("shop");
  var taps = [];
  el.addEventListener("click", function(){
    var now = Date.now();
    taps = taps.filter(function(t){ return now - t < 1000; });
    taps.push(now);
    if (taps.length >= 3) { window.location.href = "/login?card=" + ID; }
  });

  function wire(openId, overlayId, closeId, listId, name) {
    var ob = document.getElementById(openId);
    var o = document.getElementById(overlayId);
    if (!ob || !o) return;
    ob.addEventListener("click", function(){
      track(name);
      o.classList.add("open");
      var l = document.getElementById(listId);
      if (l) l.scrollTop = 0;
    });
    document.getElementById(closeId).addEventListener("click", function(){ o.classList.remove("open"); });
    o.addEventListener("click", function(e){ if (e.target === o) o.classList.remove("open"); });
  }
  wire("menuOpen", "menuOverlay", "menuClose", "menuList", "menu");
  wire("svcOpen", "svcOverlay", "svcClose", "svcList", "services");
})();
</script>`;

  return page(body, { top: starsHtml(info.rating), script, extra });
}
