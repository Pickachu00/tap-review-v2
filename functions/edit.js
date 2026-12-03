const CSS = `
*{box-sizing:border-box}
:root{--cream:#FFF3C2;--gold1:#B78400;--gold2:#F5D76A;--mute:#CDBB8A;--ok:#5be49b;--bad:#ff6b6b;--line:rgba(245,215,106,.18)}
body{margin:0;min-height:100vh;padding:32px 18px 28px;display:flex;flex-direction:column;align-items:center;color:var(--cream);font-family:Montserrat,sans-serif;background:radial-gradient(900px 520px at 50% -12%,rgba(245,215,106,.14),transparent 62%),radial-gradient(640px 420px at 100% 110%,rgba(183,132,0,.2),transparent 60%),linear-gradient(180deg,#0b0802 0%,#2B1D00 62%,#4A3200 100%);background-attachment:fixed}
body::before{content:"";position:fixed;inset:0;background-image:radial-gradient(rgba(245,215,106,.06) 1px,transparent 1px);background-size:22px 22px;pointer-events:none}
@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes sweep{0%{background-position:150% 0}100%{background-position:-150% 0}}
@keyframes shine{to{background-position:200% center}}
@keyframes sweepBtn{0%{left:-75%}60%,100%{left:125%}}
@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes toastIn{from{opacity:0}to{opacity:1}}
.card{position:relative;z-index:1;width:100%;max-width:440px;padding:32px 24px 26px;border-radius:26px;background:linear-gradient(160deg,rgba(43,29,0,.8),rgba(11,8,2,.92));border:1px solid rgba(245,215,106,.22);box-shadow:0 30px 80px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,243,194,.08);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);animation:rise .9s cubic-bezier(.2,.8,.2,1) both;overflow:hidden}
.card::before{content:"";position:absolute;inset:0;border-radius:26px;padding:1px;background:linear-gradient(120deg,transparent 30%,rgba(245,215,106,.9) 50%,transparent 70%);background-size:250% 100%;animation:sweep 5s linear infinite;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.brand{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 10px;color:var(--gold2);font-size:11px;letter-spacing:4px;text-transform:uppercase}
.brand::before,.brand::after{content:"";width:36px;height:1px;background:linear-gradient(90deg,transparent,var(--gold2))}
.brand::after{transform:scaleX(-1)}
h1{margin:0 0 6px;text-align:center;font-family:"Playfair Display",serif;font-size:26px;font-weight:800;color:transparent;background:linear-gradient(90deg,#FFF3C2 0%,#F5D76A 45%,#FFF3C2 70%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;animation:shine 6s linear infinite}
.head{margin:14px 0 6px;padding-bottom:12px;border-bottom:1px solid var(--line);font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--mute)}
.status{margin:12px 0 6px;padding:12px 14px;border-radius:14px;background:rgba(91,228,155,.08);border:1px solid rgba(91,228,155,.4);color:var(--ok);font-size:13px;line-height:1.5}
.msg{margin:12px 0 6px;padding:14px;border-radius:14px;background:rgba(245,215,106,.07);border:1px solid rgba(245,215,106,.35);color:var(--gold2);font-size:13px;line-height:1.5}
label{display:block;margin:18px 0 8px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--mute)}
.hint{margin:-2px 0 8px;font-size:11px;color:var(--mute);letter-spacing:.3px;line-height:1.6}
input,select,textarea{width:100%;padding:13px 14px;border-radius:14px;border:1px solid rgba(245,215,106,.25);background:rgba(11,8,2,.6);color:var(--cream);font-family:Montserrat,sans-serif;font-size:15px;color-scheme:dark;transition:border-color .25s,box-shadow .25s,background .25s}
textarea{resize:vertical;line-height:1.5}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--gold2);background:rgba(11,8,2,.85);box-shadow:0 0 0 4px rgba(245,215,106,.12)}
select option{background:#2B1D00;color:var(--cream)}
.hrs{display:flex;flex-direction:column;gap:8px;margin-top:6px}
.hr{display:grid;grid-template-columns:44px 1fr 1fr;gap:6px;align-items:center}
.hr .day{font-size:12px;font-weight:700;color:var(--gold2)}
.hr input[type=time]{padding:9px 8px;font-size:14px}
.hr.closed input[type=time]{opacity:.35}
.hr .cl{grid-column:1/-1;font-size:12px;color:var(--mute);display:flex;align-items:center;gap:8px;margin:0}
.hr .cl input{width:auto;margin:0;accent-color:#F5D76A}
button{width:100%;margin-top:20px;padding:15px;border:0;border-radius:16px;font-family:Montserrat,sans-serif;font-size:15px;font-weight:700;letter-spacing:.5px;cursor:pointer;position:relative;overflow:hidden;transition:transform .15s,opacity .2s,box-shadow .2s}
button:active{transform:scale(.98)}
button:disabled{opacity:.6;cursor:wait}
.save{color:#1a1200;background:linear-gradient(90deg,#B78400,#F5D76A);box-shadow:0 10px 30px rgba(245,215,106,.22)}
.save::after{content:"";position:absolute;top:0;left:-75%;width:50%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);animation:sweepBtn 3s ease-in-out infinite;pointer-events:none}
.reset{margin-top:12px;background:rgba(255,107,107,.08);color:#ffb4b4;border:1px solid rgba(255,107,107,.45);box-shadow:none}
.toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,24px);opacity:0;width:max-content;max-width:90%;padding:14px 22px;border-radius:14px;background:rgba(11,8,2,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(91,228,155,.55);color:var(--ok);font-size:14px;font-weight:600;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.5);transition:opacity .45s ease,transform .45s cubic-bezier(.2,.8,.2,1);pointer-events:none;z-index:10}
.toast.show{opacity:1;transform:translate(-50%,0)}
.footer{margin-top:22px;font-size:11px;color:#8a7650;text-align:center;letter-spacing:.4px}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
`;

const CATEGORIES = [
  "Accountant", "Bakery", "Bank", "Bar & Lounge", "Beauty Parlour", "Bookstore", "Cafe",
  "Car Service", "Clinic", "Clothing", "Coaching", "Coffee Shop", "Courier", "Cyber Cafe",
  "Dental Clinic", "Digital Service Centre", "Electronics", "Event Planning", "Fast Food",
  "Florist", "Footwear", "Garage", "Grocery", "Gym", "Hardware", "Hospital", "Hotel",
  "Insurance", "IT Services", "Jewellery", "Juice Bar", "Laundry", "Lawyer", "Medical",
  "Mobile Shop", "Pet Shop", "Petrol Pump", "Pharmacy", "Photo Studio", "Printing",
  "Real Estate", "Restaurant", "Retail Shop", "Salon", "School", "Spa", "Stationery",
  "Sweet Shop", "Tailor", "Travel Agency", "Tuition Centre", "Other"
];

const DAYS = [
  ["mon", "Mon"], ["tue", "Tue"], ["wed", "Wed"], ["thu", "Thu"],
  ["fri", "Fri"], ["sat", "Sat"], ["sun", "Sun"],
];

const MAX_SERVICES = 20;
const MAX_MENU = 150;

const TOAST_SCRIPT = `<script>
(function(){
  var t = document.getElementById("toast");
  if (!t) return;
  requestAnimationFrame(function(){ t.classList.add("show"); });
  setTimeout(function(){ t.classList.remove("show"); }, 2800);
})();
</script>`;

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function clean(s, max) {
  return String(s ?? "").trim().slice(0, max);
}

function digitsOnly(s) {
  return String(s ?? "").replace(/\D/g, "").slice(0, 15);
}

function isHttps(u) {
  return !u || /^https:\/\/\S+$/.test(u);
}

function parseServices(raw) {
  return String(raw ?? "")
    .split(/\r?\n/)
    .map((s) => s.trim().slice(0, 120))
    .filter(Boolean)
    .slice(0, MAX_SERVICES);
}

// "# Starters" starts a category. "Name | Price | Description" is one item.
function parseMenu(raw) {
  const items = [];
  let cat = "";
  for (const line of String(raw ?? "").split(/\r?\n/)) {
    const t = line.trim();
    if (!t) continue;
    if (t.startsWith("#")) {
      cat = t.replace(/^#+/, "").trim().slice(0, 40);
      continue;
    }
    const parts = t.split("|").map((p) => p.trim());
    const name = (parts[0] || "").slice(0, 80);
    if (!name) continue;
    items.push({
      cat,
      name,
      price: (parts[1] || "").slice(0, 20),
      desc: parts.slice(2).join(" | ").slice(0, 140),
    });
    if (items.length >= MAX_MENU) break;
  }
  return items;
}

// Reverse of parseMenu, so the textarea shows what was saved
function menuToText(items) {
  const lines = [];
  let cat = null;
  for (const it of Array.isArray(items) ? items : []) {
    if (it.cat !== cat) {
      if (it.cat) lines.push("# " + it.cat);
      cat = it.cat;
    }
    const parts = [it.name, it.price || ""];
    if (it.desc) parts.push(it.desc);
    lines.push(parts.join(" | ").replace(/ \| $/, ""));
  }
  return lines.join("\n");
}

function parseHours(body) {
  const out = {};
  for (const [key] of DAYS) {
    const o = String(body.get(`h_${key}_o`) || "").trim();
    const c = String(body.get(`h_${key}_c`) || "").trim();
    const closed = body.get(`h_${key}_closed`) === "on";
    const valid = /^\d{2}:\d{2}$/.test(o) && /^\d{2}:\d{2}$/.test(c);
    out[key] = !closed && valid ? { o, c } : null;
  }
  return out;
}

function getCookie(request, name) {
  const header = request.headers.get("Cookie") || "";
  const match = header.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return match ? match[1] : null;
}

function page(body, opts = {}) {
  const toast = opts.toast ? `<div class="toast" id="toast">${esc(opts.toast)}</div>` : "";
  const script = opts.toast ? TOAST_SCRIPT : "";
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Card Settings</title><link rel="icon" type="image/png" href="/favicon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body><div class="card">${body}</div><p class="footer">© 2026 Debajyoti Shaw. All rights reserved.</p>${toast}${script}</body></html>`,
    { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } }
  );
}

function renderHours(hours) {
  const rows = DAYS.map(([key, label]) => {
    const h = hours && hours[key];
    const closed = !h;
    return `<div class="hr${closed ? " closed" : ""}">
      <span class="day">${label}</span>
      <input type="time" name="h_${key}_o" value="${esc(h ? h.o : "")}" aria-label="${label} opens">
      <input type="time" name="h_${key}_c" value="${esc(h ? h.c : "")}" aria-label="${label} closes">
      <label class="cl"><input type="checkbox" name="h_${key}_closed"${closed ? " checked" : ""}> Closed on ${label}</label>
    </div>`;
  }).join("");
  return `<div class="hrs">${rows}</div>`;
}

function renderForm(card, info, notice) {
  const v = (k) => esc(info[k] || "");
  const current = info.category || "Other";
  const options = CATEGORIES
    .map((c) => `<option value="${esc(c)}"${c === current ? " selected" : ""}>${esc(c)}</option>`)
    .join("");
  const services = Array.isArray(info.services) ? info.services : [];

  return `
    <p class="brand">Card Settings</p>
    <h1>Card ${esc(card)}</h1>
    <div class="head">Business details</div>
    <p class="status">Card ${esc(card)} is unlocked. You can edit its details or reset it.</p>
    ${notice ? `<p class="msg">${esc(notice)}</p>` : ""}
    <form method="POST" onsubmit="var b=this.querySelector('button');b.disabled=true;b.textContent='Saving...';">
      <label>Business Name</label>
      <input name="name" value="${v("name")}" required>
      <label>City / Area Location</label>
      <input name="area" value="${v("area")}">
      <label>Business Category</label>
      <select name="category">${options}</select>
      <label>Google Maps URL or Review Link (Optional)</label>
      <input name="google" type="url" value="${v("google")}" placeholder="https://...">
      <label>Google Maps Location Link (Optional)</label>
      <p class="hint">Google Maps-এ দোকানের নাম খুঁজে Share → Copy link করে এখানে paste করুন।</p>
      <input name="mapsLink" type="url" value="${v("mapsLink")}" placeholder="https://maps.app.goo.gl/...">
      <label>WhatsApp Phone Number (Optional)</label>
      <input name="whatsapp" inputmode="tel" value="${v("whatsapp")}" placeholder="e.g. 9876543210">
      <label>Instagram Profile Link (Optional)</label>
      <input name="instagram" type="url" value="${v("instagram")}" placeholder="https://instagram.com/yourhandle">
      <label>Facebook Page Link (Optional)</label>
      <input name="facebook" type="url" value="${v("facebook")}" placeholder="https://facebook.com/yourpage">
      <label>Menu (Optional)</label>
      <p class="hint">প্রতি লাইনে একটা আইটেম: <b>নাম | দাম | বিবরণ</b> (বিবরণ ঐচ্ছিক)। ক্যাটাগরির জন্য আগে <b># Starters</b> লিখুন।</p>
      <textarea name="menu" rows="10" placeholder="# Starters&#10;Chicken Roll | 120 | Spicy, with onion&#10;Veg Chop | 60&#10;# Main Course&#10;Kolkata Biryani | 250 | With egg &amp; potato">${esc(menuToText(info.menuItems))}</textarea>
      <label>Opening Hours (Optional)</label>
      <p class="hint">প্রতিদিনের খোলার ও বন্ধের সময় দিন। বন্ধ থাকলে "Closed" টিক দিন।</p>
      ${renderHours(info.hours)}
      <label>Our Services (Optional)</label>
      <p class="hint">এক লাইনে একটা করে সার্ভিস লিখুন, সর্বোচ্চ ${MAX_SERVICES}টি।</p>
      <textarea name="services" rows="6" placeholder="Online form fill-up&#10;Aadhaar services&#10;Passport help">${esc(services.join("\n"))}</textarea>
      <button class="save" name="action" value="save">Save Card Details</button>
    </form>
    <form method="POST" onsubmit="return confirm('Reset this card to available? All details will be removed.')">
      <button class="reset" name="action" value="wipe">Wipe / Reset Card to Available</button>
    </form>`;
}

export async function onRequest(context) {
  const { request, env } = context;

  const token = getCookie(request, "tr_session");
  const card = token ? await env.TAPREVIEW.get("session:" + token) : null;
  if (!card) {
    return Response.redirect(new URL("/login", request.url).href, 302);
  }

  if (request.method === "GET") {
    const info = JSON.parse((await env.TAPREVIEW.get("info:" + card)) || "{}");
    return page(renderForm(card, info, ""));
  }

  const body = await request.formData();

  if (body.get("action") === "wipe") {
    await env.TAPREVIEW.delete(card);
    await env.TAPREVIEW.delete("pin:" + card);
    await env.TAPREVIEW.delete("info:" + card);
    await env.TAPREVIEW.delete("session:" + token);
    return page(`<p class="brand">Card ${esc(card)}</p><h1>Reset complete</h1><p class="msg">Card has been reset to available.</p>`, {
      toast: "Card has been reset to available.",
    });
  }

  const data = {
    name: clean(body.get("name"), 80),
    area: clean(body.get("area"), 80),
    category: clean(body.get("category"), 40),
    google: clean(body.get("google"), 500),
    mapsLink: clean(body.get("mapsLink"), 500),
    whatsapp: digitsOnly(body.get("whatsapp")),
    instagram: clean(body.get("instagram"), 300),
    facebook: clean(body.get("facebook"), 300),
    menuItems: parseMenu(body.get("menu")),
    hours: parseHours(body),
    services: parseServices(body.get("services")),
  };

  if (!data.name) return page(renderForm(card, data, "Business name is required."));
  if (!isHttps(data.google)) return page(renderForm(card, data, "Google link must start with https://"));
  if (!isHttps(data.mapsLink)) return page(renderForm(card, data, "Location link must start with https://"));
  if (!isHttps(data.instagram)) return page(renderForm(card, data, "Instagram link must start with https://"));
  if (!isHttps(data.facebook)) return page(renderForm(card, data, "Facebook link must start with https://"));
  if (data.whatsapp && data.whatsapp.length < 10) {
    return page(renderForm(card, data, "WhatsApp number must be at least 10 digits."));
  }

  await env.TAPREVIEW.put("info:" + card, JSON.stringify(data));

  const primary =
    data.google || data.instagram || data.facebook || (data.whatsapp ? "https://wa.me/" + data.whatsapp : "");
  if (primary) {
    await env.TAPREVIEW.put(card, primary);
  } else {
    await env.TAPREVIEW.delete(card);
  }

  return page(renderForm(card, data, ""), {
    toast: "Card details saved successfully.",
  });
      }
