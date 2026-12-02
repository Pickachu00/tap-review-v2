// 13 palettes, each as 6 hex colours from darkest to lightest.
// Card n uses palette ((n - 1) % 13) + 1, so 14 is the same as 1.
const PALETTES = [
  ["#0A1F44", "#0D3E7C", "#1579E6", "#5BAFF9", "#B9DEFF", "#EAF6FF"], // Glacier Blue
  ["#2B010B", "#540012", "#8F001A", "#D4193C", "#FF6B7A", "#FFE7EA"], // Cherry Cola
  ["#0B2A3D", "#104E6F", "#1E7EA0", "#4DB6D6", "#A9E4F7", "#E6F8FF"], // Arctic Ice
  ["#091747", "#0D2C8E", "#1746A2", "#3B82F6", "#7DB2FF", "#E6F0FF"], // Royal Sapphire
  ["#004D4D", "#007E7A", "#00B3A6", "#34DCC7", "#A6F4EA", "#E8FFFB"], // Tropical Aqua
  ["#381A27", "#6E2D40", "#98546D", "#C27C92", "#E7A9BA", "#F7E4E9"], // Dusty Rose
  ["#0B1405", "#1F3D0D", "#4A7C0E", "#8FD728", "#C7F45B", "#EAFED6"], // Cyber Lime
  ["#4B2E83", "#6C44D9", "#9671F6", "#BCA6FF", "#DDD0FF", "#F5F2FF"], // Lavender
  ["#24103D", "#4B1E7A", "#7038A5", "#A56DE2", "#D6B6F5", "#F3E8FF"], // Amethyst
  ["#3B1F0E", "#6A2E14", "#A14E22", "#D2693C", "#E8A067", "#FCE9D8"], // Burnt Copper
  ["#071D16", "#0E3B2E", "#174D38", "#2E7D5B", "#5EBE97", "#D6F7E8"], // Midnight Emerald
  ["#351016", "#A52E36", "#E25454", "#FF806A", "#FFB29D", "#FFE5DE"], // Sunset Coral
  ["#1B3B1A", "#2E5D2C", "#5B8F43", "#8FCF6A", "#C7E9A5", "#F3FBE6"], // Pistachio
];

const CSS = `
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:36px 18px 26px;color:var(--txt);font-family:Montserrat,sans-serif;background:radial-gradient(900px 520px at 50% -12%,color-mix(in srgb,var(--acc) 24%,transparent),transparent 62%),radial-gradient(640px 420px at 100% 110%,color-mix(in srgb,var(--acc2) 30%,transparent),transparent 60%),linear-gradient(180deg,var(--bg0) 0%,var(--bg1) 60%,var(--bg0) 100%);background-attachment:fixed}
body::before{content:"";position:fixed;inset:0;background-image:radial-gradient(color-mix(in srgb,var(--soft) 12%,transparent) 1px,transparent 1px);background-size:22px 22px;pointer-events:none}
@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes sweep{0%{background-position:150% 0}100%{background-position:-150% 0}}
@keyframes shine{to{background-position:200% center}}
@keyframes breathe{0%,100%{box-shadow:0 0 16px color-mix(in srgb,var(--acc) 35%,transparent)}50%{box-shadow:0 0 30px color-mix(in srgb,var(--acc) 55%,transparent)}}
@keyframes btnIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes up{from{transform:translateY(80px);opacity:0}to{transform:none;opacity:1}}
@keyframes miIn{to{opacity:1;transform:none}}
@keyframes svcIn{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes sweepBtn{0%{left:-75%}60%,100%{left:125%}}
.card{position:relative;z-index:1;width:100%;max-width:440px;padding:34px 24px 26px;border-radius:26px;text-align:center;background:linear-gradient(160deg,color-mix(in srgb,var(--bg1) 80%,transparent),color-mix(in srgb,var(--bg0) 92%,transparent));border:1px solid color-mix(in srgb,var(--acc) 28%,transparent);box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.08);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);animation:rise .9s cubic-bezier(.2,.8,.2,1) both;overflow:hidden}
.card::before{content:"";position:absolute;inset:0;border-radius:26px;padding:1px;background:linear-gradient(120deg,transparent 30%,var(--acc) 50%,transparent 70%);background-size:250% 100%;animation:sweep 6s linear infinite;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.emblem{margin:0 auto 14px;width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 30%,var(--txt),var(--soft) 45%,var(--acc));color:var(--bg0);font-family:"Playfair Display",serif;font-size:24px;font-weight:800;animation:breathe 3.6s ease-in-out infinite}
.shop{margin:0;font-family:"Playfair Display",serif;font-size:30px;font-weight:800;line-height:1.2;letter-spacing:.3px;cursor:pointer;user-select:none;-webkit-user-select:none;color:transparent;background:linear-gradient(90deg,var(--txt) 0%,var(--soft) 45%,var(--txt) 70%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;animation:shine 6s linear infinite}
.sub{margin:12px 0 0;font-size:11px;font-weight:500;letter-spacing:2.5px;text-transform:uppercase;color:color-mix(in srgb,var(--txt) 65%,transparent)}
.hours{display:flex;align-items:center;justify-content:center;gap:8px;margin:12px 0 0;font-size:13px;color:color-mix(in srgb,var(--txt) 85%,transparent)}
.dot{width:8px;height:8px;border-radius:50%;display:inline-block}
.dot.on{background:#5be49b;box-shadow:0 0 8px #5be49b;animation:blink 1.8s ease-in-out infinite}
.dot.off{background:#ff6b6b;box-shadow:0 0 6px #ff6b6b}
.btn{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;width:100%;margin:12px 0 0;padding:13px 16px;border-radius:16px;border:1px solid color-mix(in srgb,var(--acc) 30%,transparent);background:color-mix(in srgb,var(--bg0) 60%,transparent);color:var(--txt);font-family:Montserrat,sans-serif;font-size:14.5px;font-weight:600;letter-spacing:.2px;text-decoration:none;text-align:left;cursor:pointer;box-shadow:0 5px 0 rgba(0,0,0,.45);transition:transform .15s,box-shadow .15s;animation:btnIn .6s ease-out both;animation-delay:var(--d,0s)}
.btn:hover{transform:translateY(-1px);box-shadow:0 6px 0 rgba(0,0,0,.45),0 10px 26px color-mix(in srgb,var(--acc) 28%,transparent)}
.btn:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(0,0,0,.45)}
.btn::after{content:"";position:absolute;top:0;left:-75%;width:45%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);animation:sweepBtn 5s ease-in-out infinite;pointer-events:none}
.btn.brand{background:var(--grad);color:var(--on);border-color:transparent;box-shadow:0 5px 0 var(--edge),0 0 22px var(--glow)}
.btn.brand:active{box-shadow:0 1px 0 var(--edge),0 0 16px var(--glow)}
.gold{--grad:linear-gradient(90deg,#B78400,#F5D76A);--edge:#7A5200;--glow:rgba(245,215,106,.35);--on:#1a1200}
.wa{--grad:linear-gradient(90deg,#128C4A,#25D366);--edge:#0a5a2e;--glow:rgba(37,211,102,.35);--on:#ffffff}
.ig{--grad:linear-gradient(90deg,#FEDA75,#FA7E1E 50%,#D62976);--edge:#7a1a4a;--glow:rgba(214,41,118,.35);--on:#ffffff}
.fb{--grad:linear-gradient(90deg,#0B4FD0,#1877F2);--edge:#06337e;--glow:rgba(24,119,242,.38);--on:#ffffff}
.theme{--grad:linear-gradient(90deg,var(--acc2),var(--acc));--edge:color-mix(in srgb,var(--acc2) 55%,#000);--glow:color-mix(in srgb,var(--acc) 40%,transparent);--on:var(--bg0)}
.ico{flex-shrink:0;width:32px;height:32px;border-radius:50%;background:#FFF3C2;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.3)}
.ico svg{width:16px;height:16px}
.btn-label{flex:1;text-align:center;padding-right:32px}
.msg{margin:14px 0 0;padding:14px;border-radius:14px;background:color-mix(in srgb,var(--acc) 10%,transparent);border:1px solid color-mix(in srgb,var(--acc) 45%,transparent);color:var(--soft);font-size:14px;line-height:1.5}
.footer{margin-top:24px;font-size:11px;color:color-mix(in srgb,var(--txt) 45%,transparent);text-align:center;letter-spacing:.4px}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:none;align-items:flex-end;justify-content:center;z-index:50}
.overlay.open{display:flex;animation:fadeIn .3s ease-out}
.sheet{display:flex;flex-direction:column;width:100%;max-width:440px;height:80vh;background:linear-gradient(180deg,var(--bg1),var(--bg0));border-radius:26px 26px 0 0;border:1px solid color-mix(in srgb,var(--acc) 30%,transparent);border-bottom:0;box-shadow:0 -20px 60px rgba(0,0,0,.6);overflow:hidden;animation:up .45s cubic-bezier(.2,.8,.2,1)}
.sheet-head{flex:0 0 auto;padding:18px 22px 14px;text-align:center;border-bottom:1px solid color-mix(in srgb,var(--acc) 22%,transparent)}
.grip{width:44px;height:4px;border-radius:99px;background:color-mix(in srgb,var(--acc) 50%,transparent);margin:0 auto 12px}
.sheet h3{margin:0;font-family:"Playfair Display",serif;font-size:24px;font-weight:800;color:var(--soft)}
.sheet .sub2{margin:6px 0 0;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:color-mix(in srgb,var(--txt) 65%,transparent)}
.sheet-foot{flex:0 0 auto;padding:12px 20px 22px;border-top:1px solid color-mix(in srgb,var(--acc) 22%,transparent)}
.close{width:100%;padding:14px;border:0;border-radius:14px;background:linear-gradient(90deg,var(--acc2),var(--acc));color:var(--bg0);font-weight:700;font-size:15px;cursor:pointer;font-family:Montserrat,sans-serif;box-shadow:0 5px 0 var(--acc2)}
.close:active{transform:translateY(3px);box-shadow:0 2px 0 var(--acc2)}
.svc-list{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:16px 20px}
.svc{display:flex;gap:14px;align-items:center;padding:14px 16px;margin-bottom:10px;border-radius:16px;background:color-mix(in srgb,var(--acc) 7%,transparent);border:1px solid color-mix(in srgb,var(--acc) 20%,transparent);font-size:15px;line-height:1.4;color:var(--txt);animation:svcIn .5s ease-out both}
.svc b{flex-shrink:0;width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--soft),var(--acc));color:var(--bg0);display:flex;align-items:center;justify-content:center;font-size:13px}
.mlist{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:18px 22px 10px}
.mg{margin-bottom:22px}
.mg h4{margin:0 0 12px;display:flex;align-items:center;gap:10px;font-family:"Playfair Display",serif;font-size:18px;font-weight:700;letter-spacing:1px;color:var(--soft)}
.mg h4::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,var(--acc),transparent)}
.mi{padding:8px 0 12px;border-bottom:1px dashed color-mix(in srgb,var(--acc) 25%,transparent);opacity:0;transform:translateY(10px);animation:miIn .5s ease-out forwards}
.mi-row{display:flex;align-items:baseline;gap:8px;font-size:15px;color:var(--txt)}
.mi-name{flex:0 1 auto;font-weight:600}
.mi-dots{flex:1;min-width:14px;border-bottom:1px dotted color-mix(in srgb,var(--acc) 55%,transparent);transform:translateY(-4px)}
.mi-price{flex-shrink:0;font-weight:700;color:var(--soft)}
.mi-desc{margin:4px 0 0;font-size:12.5px;font-style:italic;line-height:1.45;color:color-mix(in srgb,var(--txt) 70%,transparent);text-align:left}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}.mi,.svc{opacity:1;transform:none}}
`;

// Small icons inside cream badges
const ICON = {
  maps: `<svg viewBox="0 0 24 24" fill="#B78400"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>`,
  wa: `<svg viewBox="0 0 24 24" fill="#25d366"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c2.2.9 2.6.7 3.1.7a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c-.1-.1-.2-.2-.4-.3z"/></svg>`,
  ig: `<svg viewBox="0 0 24 24" fill="none" stroke="#D62976" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="#D62976" stroke="none"/></svg>`,
  fb: `<svg viewBox="0 0 24 24" fill="#1877f2"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>`,
  svc: `<svg viewBox="0 0 24 24" fill="none" stroke="#B78400" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="#B78400" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 9h6M8 13h6"/></svg>`,
};

// Theme for this card: palette chosen by card number, repeats every 13
function themeVars(id) {
  const n = parseInt(id, 10) || 1;
  const p = PALETTES[(n - 1) % PALETTES.length];
  return `--bg0:${p[0]};--bg1:${p[1]};--acc2:${p[2]};--acc:${p[3]};--soft:${p[4]};--txt:${p[5]}`;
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
  const vars = opts.vars || "";
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Review Us</title><link rel="icon" type="image/png" href="/favicon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body style="${vars}"><div class="card">${body}</div>${opts.extra || ""}<p class="footer">© 2026 Debajyoti Shaw. All rights reserved.</p>${opts.script || ""}</body></html>`,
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

function btn(cls, href, icon, label, style) {
  return `<a class="btn brand ${cls}" href="${href}" target="_blank" rel="noopener" style="${style}"><span class="ico">${icon}</span><span class="btn-label">${label}</span></a>`;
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

  const vars = themeVars(id);

  const activated = await env.TAPREVIEW.get("pin:" + id);
  if (!activated) {
    return Response.redirect(new URL("/activate?card=" + id, request.url).href, 302);
  }

  const logging = logScan(env, id, request);
  context.waitUntil ? context.waitUntil(logging) : await logging;

  const info = JSON.parse((await env.TAPREVIEW.get("info:" + id)) || "{}");
  if (!info.name) {
    return page(`<p class="msg">This card is not set up yet.</p>`, { vars });
  }

  let n = 0;
  const d = () => `--d:${(n++ * 0.08).toFixed(2)}s`;

  const buttons = [];
  if (info.google) {
    buttons.push(btn("gold", `/go/${id}?b=google`, ICON.maps, "Leave a Google Review", d()));
  }
  if (info.whatsapp) {
    buttons.push(btn("wa", `/go/${id}?b=wa`, ICON.wa, "Connect on WhatsApp", d()));
  }
  if (info.instagram) {
    buttons.push(btn("ig", `/go/${id}?b=ig`, ICON.ig, "Follow on Instagram", d()));
  }
  if (info.facebook) {
    buttons.push(btn("fb", `/go/${id}?b=fb`, ICON.fb, "Like on Facebook", d()));
  }

  const hasMenu = Array.isArray(info.menuItems) && info.menuItems.length > 0;
  if (hasMenu) {
    buttons.push(`<button class="btn brand theme" type="button" id="menuOpen" style="${d()}"><span class="ico">${ICON.menu}</span><span class="btn-label">View Menu</span></button>`);
  }

  const services = Array.isArray(info.services) ? info.services : [];
  if (services.length) {
    buttons.push(`<button class="btn brand theme" type="button" id="svcOpen" style="${d()}"><span class="ico">${ICON.svc}</span><span class="btn-label">Our Services</span></button>`);
  }

  const sub = [info.category, info.area].filter(Boolean).map(esc).join(" · ");

  const body = `
    <div class="emblem">${esc(String(info.name).charAt(0))}</div>
    <h2 class="shop" id="shop">${esc(info.name)}</h2>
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

  return page(body, { vars, script, extra });
}
