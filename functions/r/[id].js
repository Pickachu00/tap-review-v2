// Fixed look for every card
const FLOW_SECONDS = 1.8; // dot grid speed, lower = faster

// Button colours. glow = the button's own colour, used as a soft outer light
const BTN = {
  google: { g: "linear-gradient(90deg,#D9A90C,#F7D54E 50%,#E9B80F)", tx: "#1B1500", glow: "rgba(255,200,40,.6)" },
  wa:     { g: "linear-gradient(90deg,#1DB954,#5CE68F 50%,#25D366)", tx: "#ffffff", glow: "rgba(37,211,102,.6)" },
  ig:     { g: "linear-gradient(90deg,#F58529,#DD2A7B 55%,#8134AF)", tx: "#ffffff", glow: "rgba(221,42,123,.6)" },
  fb:     { g: "linear-gradient(90deg,#1877F2,#6AA8FF 50%,#1565D8)", tx: "#ffffff", glow: "rgba(24,119,242,.65)" },
  loc:    { g: "linear-gradient(90deg,#C81E1E,#FF6B5B 50%,#D9382B)", tx: "#ffffff", glow: "rgba(255,80,60,.6)" },
  menu:   { g: "linear-gradient(90deg,#8A6010,#F7D54E 50%,#B8860B)", tx: "#1B1200", glow: "rgba(247,213,78,.55)" },
  svc:    { g: "linear-gradient(90deg,#1E3A8A,#5B8DEF 50%,#2E5BD0)", tx: "#ffffff", glow: "rgba(91,141,239,.65)" },
};

// Star timing: stars light one by one, hold, then all go dim together, then loop
const STAR_STEP = 0.5;  // seconds between each star lighting up
const STAR_HOLD = 4.0;  // all five stay lit until this second
const STAR_OFF = 4.5;   // all dim again at this second
const STAR_CYCLE = 5.0; // full loop length in seconds
const pct = (s) => ((s / STAR_CYCLE) * 100).toFixed(2) + "%";
const DIM = "fill:rgba(255,230,0,.2);filter:none";
const LIT = "fill:#FFE600;filter:drop-shadow(0 0 10px rgba(255,230,0,.8))";
const STAR_KF = [0, 1, 2, 3, 4].map((i) => {
  const on = i * STAR_STEP;
  return `@keyframes st${i}{0%{${DIM}}${pct(on)}{${DIM}}${pct(on + 0.25)}{${LIT}}${pct(STAR_HOLD)}{${LIT}}${pct(STAR_OFF)}{${DIM}}100%{${DIM}}}.st${i}{animation:st${i} ${STAR_CYCLE}s ease-in-out infinite}`;
}).join("");

const CSS = `
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:30px 18px 26px;color:#ffffff;font-family:Montserrat,sans-serif;background:linear-gradient(180deg,#040814 0%,#0B1A3F 35%,#1452C4 70%,#3B8BFF 100%) fixed}
@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes sweep{0%{background-position:150% 0}100%{background-position:-150% 0}}
@keyframes shine{0%{left:-45%}55%,100%{left:120%}}
@keyframes btnIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes flow{from{background-position:0 0}to{background-position:0 26px}}
${STAR_KF}
.dust{position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.6;background-size:26px 26px;animation:flow ${FLOW_SECONDS}s linear infinite}
.dust.lt{background-image:radial-gradient(circle,#ffffff 1.2px,transparent 1.7px);-webkit-mask-image:linear-gradient(180deg,#000 15%,rgba(0,0,0,0) 60%);mask-image:linear-gradient(180deg,#000 15%,rgba(0,0,0,0) 60%)}
.dust.dk{background-image:radial-gradient(circle,#061238 1.2px,transparent 1.7px);-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,0) 40%,#000 85%);mask-image:linear-gradient(180deg,rgba(0,0,0,0) 40%,#000 85%)}
.stars{position:relative;z-index:1;display:flex;gap:10px;justify-content:center;margin:0 0 16px}
.star{width:50px;height:50px;fill:rgba(255,230,0,.2)}
.card{position:relative;z-index:1;width:100%;max-width:440px;padding:32px 24px 28px;border-radius:26px;text-align:center;background:linear-gradient(180deg,#0A1A3F 0%,#0B2D74 55%,#0A4FC4 100%);border:1px solid rgba(255,214,90,.55);box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 36px rgba(255,200,60,.18);animation:rise .9s cubic-bezier(.2,.8,.2,1) both;overflow:hidden}
.card::before{content:"";position:absolute;inset:0;border-radius:26px;padding:1px;background:linear-gradient(120deg,transparent 30%,#FFD65A 50%,transparent 70%);background-size:250% 100%;animation:sweep 6s linear infinite;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.shop{margin:0;font-family:"Playfair Display",serif;font-size:30px;font-weight:800;line-height:1.2;color:#ffffff;text-shadow:0 2px 0 rgba(0,0,0,.35);cursor:pointer;user-select:none;-webkit-user-select:none}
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
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}.dust{display:none}.star{fill:#FFE600!important;filter:drop-shadow(0 0 10px rgba(255,230,0,.75))}}
`;

const ICON = {
  maps: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>`,
  wa: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c2.2.9 2.6.7 3.1.7a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c-.1-.1-.2-.2-.4-.3z"/></svg>`,
  ig: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>`,
  fb: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.2c0-.9.3-1.4 1.5-1.4H17V2h-2.6C11.6 2 10.7 3.8 10.7 6v2H8v3.4h2.7V22H14V11.4h2.8l.4-3.4z"/></svg>`,
  svc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 9h6M8 13h6"/></svg>`,
};

const STAR_PATH = `<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>`;

function starsHtml() {
  let out = "";
  for (let i = 0; i < 5; i++) {
    out += `<svg class="star st${i}" viewBox="0 0 24 24">${STAR_PATH}</svg>`;
  }
  return `<div class="stars" aria-hidden="true">${out}</div>`;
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
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Review Us</title><link rel="icon" type="image/png" href="/favicon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body><div class="dust lt" aria-hidden="true"></div><div class="dust dk" aria-hidden="true"></div>${opts.top || ""}<div class="card">${body}</div><p class="footer">© 2026 Debajyoti Shaw. All rights reserved.</p>${opts.script || ""}</body></html>`,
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
  return `<a class="btn" href="${esc(href)}" target="_blank" rel="noopener" style="--g:${brand.g};--tx:${brand.tx};--glow:${brand.glow};${style}"><span class="ico">${icon}</span><span class="btn-label">${label}</span></a>`;
}

function navBtn(href, icon, label, brand, style, track) {
  return `<a class="btn" href="${esc(href)}" onclick="trk('${track}')" style="--g:${brand.g};--tx:${brand.tx};--glow:${brand.glow};${style}"><span class="ico">${icon}</span><span class="btn-label">${label}</span></a>`;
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
  if (typeof info.mapsLink === "string" && /^https:\/\//.test(info.mapsLink)) {
    buttons.push(linkBtn(info.mapsLink, ICON.maps, "Location", BTN.loc, d()));
  }

  const hasMenu = Array.isArray(info.menuItems) && info.menuItems.length > 0;
  if (hasMenu) {
    buttons.push(navBtn(`/menu/${id}`, ICON.menu, "View Menu", BTN.menu, d(), "menu"));
  }

  const services = Array.isArray(info.services) ? info.services : [];
  if (services.length) {
    buttons.push(navBtn(`/services/${id}`, ICON.svc, "Our Services", BTN.svc, d(), "services"));
  }

  const sub = [info.category, info.area].filter(Boolean).map(esc).join(" · ");

  const body = `
    <h2 class="shop" id="shop">${esc(info.name)}</h2>
    ${sub ? `<p class="sub">${sub}</p>` : ""}
    ${hoursLine(info)}
    ${buttons.length ? buttons.join("") : `<p class="msg">No links added yet.</p>`}`;

  const script = `<script>
(function(){
  var ID = "${id}";
  window.trk = function(b) {
    try { fetch("/go/" + ID + "?b=" + b + "&n=1", { keepalive: true }); } catch (e) {}
  };

  var el = document.getElementById("shop");
  var taps = [];
  el.addEventListener("click", function(){
    var now = Date.now();
    taps = taps.filter(function(t){ return now - t < 1000; });
    taps.push(now);
    if (taps.length >= 3) { window.location.href = "/login?card=" + ID; }
  });
})();
</script>`;

  return page(body, { top: starsHtml(), script });
                                }
