const CSS = `
*{box-sizing:border-box}
:root{--cream:#FFF3C2;--gold1:#B78400;--gold2:#F5D76A;--mute:#CDBB8A;--ok:#5be49b;--bad:#ff6b6b}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px 18px;color:var(--cream);font-family:Montserrat,sans-serif;background:radial-gradient(900px 520px at 50% -12%,rgba(245,215,106,.16),transparent 62%),radial-gradient(640px 420px at 100% 110%,rgba(183,132,0,.2),transparent 60%),linear-gradient(180deg,#0b0802 0%,#2B1D00 62%,#4A3200 100%);background-attachment:fixed}
body::before{content:"";position:fixed;inset:0;background-image:radial-gradient(rgba(245,215,106,.07) 1px,transparent 1px);background-size:22px 22px;pointer-events:none}
.card{position:relative;z-index:1;width:100%;max-width:420px;padding:34px 26px 28px;border-radius:26px;background:linear-gradient(160deg,rgba(43,29,0,.8),rgba(11,8,2,.92));border:1px solid rgba(245,215,106,.22);box-shadow:0 30px 80px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,243,194,.08);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);animation:rise .9s cubic-bezier(.2,.8,.2,1) both;overflow:hidden}
.card::before{content:"";position:absolute;inset:0;border-radius:26px;padding:1px;background:linear-gradient(120deg,transparent 30%,rgba(245,215,106,.9) 50%,transparent 70%);background-size:250% 100%;animation:sweep 5s linear infinite;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes sweep{0%{background-position:150% 0}100%{background-position:-150% 0}}
.brand{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 12px;color:var(--gold2);font-size:11px;letter-spacing:4px;text-transform:uppercase}
.brand::before,.brand::after{content:"";width:36px;height:1px;background:linear-gradient(90deg,transparent,var(--gold2))}
.brand::after{transform:scaleX(-1)}
h1{margin:0 0 6px;text-align:center;font-family:"Playfair Display",serif;font-size:28px;font-weight:800;color:transparent;background:linear-gradient(90deg,#FFF3C2 0%,#F5D76A 45%,#FFF3C2 70%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;animation:shine 6s linear infinite}
@keyframes shine{to{background-position:200% center}}
.sub{margin:0 0 22px;text-align:center;font-size:13px;color:var(--mute);letter-spacing:.3px}
label{display:block;margin:18px 0 8px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--mute)}
.field{width:100%;padding:13px 14px;border-radius:14px;border:1px solid rgba(245,215,106,.25);background:rgba(11,8,2,.6);color:var(--cream);font-family:Montserrat,sans-serif;font-size:15px;transition:border-color .25s,box-shadow .25s}
.field:focus{outline:none;border-color:var(--gold2);box-shadow:0 0 0 4px rgba(245,215,106,.12)}
.msg{margin:0 0 14px;padding:12px 14px;border-radius:14px;font-size:13px;line-height:1.5;background:rgba(255,107,107,.08);border:1px solid rgba(255,107,107,.45);color:#ffb4b4}
.pin-wrap{position:relative;height:96px;margin:4px 0 0}
.stage{position:absolute;inset:0}
.cell{position:absolute;top:50%;left:50%;width:58px;height:70px;margin:0;border-radius:16px;display:flex;align-items:center;justify-content:center;font-family:"Playfair Display",serif;font-size:30px;color:var(--gold2);background:linear-gradient(160deg,rgba(43,29,0,.92),rgba(11,8,2,.96));border:1px solid rgba(245,215,106,.3);box-shadow:0 10px 24px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,243,194,.1);transform:translate(-50%,-50%) translate(var(--x),0);transition:border-color .3s,box-shadow .3s}
.cell.filled{border-color:var(--gold2);box-shadow:0 0 18px rgba(245,215,106,.28),inset 0 1px 0 rgba(255,243,194,.1)}
.pin-wrap.verifying .cell{border-color:var(--gold2)}
.pin-input{position:absolute;inset:0;width:100%;height:100%;z-index:5;opacity:0;border:0;background:transparent;font-size:16px;caret-color:transparent;cursor:text}
.pin-wrap.ok .cell{border-color:var(--ok);color:var(--ok);box-shadow:0 0 22px rgba(91,228,155,.45);animation:rippleOk .9s cubic-bezier(.2,.8,.2,1) var(--d) both}
.pin-wrap.bad .cell{border-color:var(--bad);color:var(--bad);box-shadow:0 0 22px rgba(255,107,107,.4);animation:rippleBad .7s ease-out var(--d) both}
@keyframes rippleOk{0%{transform:translate(-50%,-50%) translate(var(--x),0) scale(.8)}55%{transform:translate(-50%,-50%) translate(var(--x),0) scale(1.12)}100%{transform:translate(-50%,-50%) translate(var(--x),0) scale(1)}}
@keyframes rippleBad{0%{transform:translate(-50%,-50%) translate(var(--x),0)}25%{transform:translate(-50%,-50%) translate(calc(var(--x) - 7px),0)}50%{transform:translate(-50%,-50%) translate(calc(var(--x) + 7px),0)}75%{transform:translate(-50%,-50%) translate(calc(var(--x) - 4px),0)}100%{transform:translate(-50%,-50%) translate(var(--x),0)}}
.verify{display:none;align-items:center;justify-content:center;gap:12px;margin:16px 0 0;font-size:12px;letter-spacing:3px;text-transform:uppercase;color:var(--gold2)}
.verify.show{display:flex;animation:fadeUp .4s ease-out both}
.ring{width:20px;height:20px;border-radius:50%;background:conic-gradient(var(--gold2) 0 28%,transparent 28% 100%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.status-ok{margin:18px 0 0;text-align:center;font-size:13px;letter-spacing:1px;color:var(--ok);animation:fadeUp .6s ease-out .6s both}
.btn-main{position:relative;overflow:hidden;width:100%;margin-top:22px;padding:15px;border:0;border-radius:16px;font-family:Montserrat,sans-serif;font-size:15px;font-weight:700;letter-spacing:.5px;color:#1a1200;background:linear-gradient(90deg,#B78400,#F5D76A);cursor:pointer;box-shadow:0 10px 30px rgba(245,215,106,.22);transition:transform .15s,opacity .2s}
.btn-main:active{transform:scale(.98)}
.btn-main:disabled{opacity:.6;cursor:wait}
.btn-main::after{content:"";position:absolute;top:0;left:-75%;width:50%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);animation:sweepBtn 3s ease-in-out infinite;pointer-events:none}
@keyframes sweepBtn{0%{left:-75%}60%,100%{left:125%}}
.footer{margin-top:24px;font-size:11px;color:#8a7650;text-align:center;letter-spacing:.4px}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
`;

const SCRIPT = `<script>
(function(){
  var form = document.getElementById("authForm");
  var inp = document.getElementById("pinIn");
  var wrap = document.getElementById("pinWrap");
  var verify = document.getElementById("verify");
  var btn = document.getElementById("btn");
  if (!form || !inp || !wrap) return;
  var cells = [].slice.call(wrap.querySelectorAll(".cell"));

  function paint() {
    var n = inp.value.length;
    cells.forEach(function (c, i) {
      c.textContent = i < n ? "\\u2022" : "";
      c.classList.toggle("filled", i < n);
    });
  }
  inp.addEventListener("input", function () {
    inp.value = inp.value.replace(/\\D/g, "").slice(0, 4);
    wrap.classList.remove("ok", "bad");
    paint();
  });

  function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }

  // Cells orbit around the centre, then settle into a row
  function orbit(list, dur, done) {
    var start = null, rx = 112, ry = 30, S = 70;
    function frame(now) {
      if (start === null) start = now;
      var ms = now - start;
      var t = ms / 1000;
      var k = Math.min(1, ms / dur);
      var m = ease(Math.max(0, Math.min(1, (k - 0.6) / 0.4)));
      list.forEach(function (c, i) {
        var a = t * 4 + i * Math.PI / 2;
        var ox = Math.cos(a) * rx, oy = Math.sin(a) * ry;
        var rowX = (i - 1.5) * S;
        var x = ox * (1 - m) + rowX * m;
        var y = oy * (1 - m);
        var depth = (Math.sin(a) + 1) / 2;
        var sc = 0.8 + 0.2 * depth;
        c.style.transform = "translate(-50%,-50%) translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + sc.toFixed(3) + ")";
        c.style.zIndex = String(Math.round(depth * 10));
        c.style.opacity = (0.5 + 0.5 * depth).toFixed(2);
      });
      if (k < 1) requestAnimationFrame(frame); else done();
    }
    requestAnimationFrame(frame);
  }

  var busy = false;
  form.addEventListener("submit", function (e) {
    if (busy) { e.preventDefault(); return; }
    if (!/^\\d{4}$/.test(inp.value)) return;
    e.preventDefault();
    busy = true;
    btn.disabled = true;
    wrap.classList.add("verifying");
    verify.classList.add("show");
    orbit(cells, 2000, function () { form.submit(); });
  });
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

function page(body, opts = {}) {
  const refresh = opts.refresh ? `<meta http-equiv="refresh" content="${opts.refresh}">` : "";
  const headers = Object.assign(
    { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
    opts.headers || {}
  );
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">${refresh}<title>Card Login</title><link rel="icon" type="image/png" href="/favicon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body><div class="card">${body}</div><p class="footer">© 2026 Debajyoti Shaw. All rights reserved.</p>${opts.script || ""}</body></html>`,
    { headers }
  );
}

// count = how many digits are filled (never the digits themselves)
function pinBlock(state, count) {
  const cells = [0, 1, 2, 3].map((i) => {
    const x = (i - 1.5) * 70;
    const d = i === 1 || i === 2 ? 0 : 0.2;
    const on = i < count;
    return `<span class="cell${on ? " filled" : ""}" style="--x:${x}px;--d:${d}s">${on ? "•" : ""}</span>`;
  }).join("");
  return `<div class="pin-wrap ${state}" id="pinWrap"><div class="stage">${cells}</div><input class="pin-input" id="pinIn" name="pin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required></div>`;
}

function renderLogin(card, notice, state = "", count = 0) {
  return `
    <p class="brand">Secure Access</p>
    <h1>Card Login</h1>
    <p class="sub">Enter your 4-digit secret PIN</p>
    ${notice ? `<p class="msg">${esc(notice)}</p>` : ""}
    <form method="POST" id="authForm">
      <label for="card">Card number</label>
      <input class="field" id="card" name="card" value="${esc(card)}" inputmode="numeric" required>
      <label>Secret PIN</label>
      ${pinBlock(state, count)}
      <p class="verify" id="verify"><span class="ring"></span><span>Verifying</span></p>
      <button class="btn-main" id="btn" type="submit">Login</button>
    </form>`;
}

function okBody(card) {
  return `
    <p class="brand">Secure Access</p>
    <h1>Card ${esc(card)}</h1>
    <p class="sub">PIN verified</p>
    ${pinBlock("ok", 4)}
    <p class="status-ok">Unlocked. Opening your card…</p>`;
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const MAX_FAILS = 5;
const LOCK_SECONDS = 120;      // 2 minutes
const SESSION_SECONDS = 1800;  // 30 minutes

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === "GET") {
    const url = new URL(request.url);
    return page(renderLogin(clean(url.searchParams.get("card"), 6), ""), { script: SCRIPT });
  }

  const form = await request.formData();
  const card = clean(form.get("card"), 6);
  const pin = clean(form.get("pin"), 4);

  if (!/^\d{1,6}$/.test(card)) return page(renderLogin(card, "Card number must be digits only."), { script: SCRIPT });
  if (!/^\d{4}$/.test(pin)) return page(renderLogin(card, "PIN must be exactly 4 digits."), { script: SCRIPT });

  const failKey = "fail:" + card;
  const fails = parseInt((await env.TAPREVIEW.get(failKey)) || "0", 10);
  if (fails >= MAX_FAILS) {
    return page(renderLogin(card, "Too many wrong attempts. Try again after 2 minutes."), { script: SCRIPT });
  }

  const savedHash = await env.TAPREVIEW.get("pin:" + card);
  if (!savedHash) return page(renderLogin(card, "This card is not activated yet."), { script: SCRIPT });

  if ((await sha256(card + ":" + pin)) !== savedHash) {
    await env.TAPREVIEW.put(failKey, String(fails + 1), { expirationTtl: LOCK_SECONDS });
    const left = Math.max(0, MAX_FAILS - (fails + 1));
    return page(renderLogin(card, `Wrong PIN. ${left} attempts left.`, "bad", 4), { script: SCRIPT });
  }

  await env.TAPREVIEW.delete(failKey);
  const token = crypto.randomUUID();
  await env.TAPREVIEW.put("session:" + token, card, { expirationTtl: SESSION_SECONDS });

  return page(okBody(card), {
    refresh: "2;url=/edit",
    script: "",
    headers: {
      "Set-Cookie": `tr_session=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_SECONDS}`,
    },
  });
}
