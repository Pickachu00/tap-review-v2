const BASE_CSS = `
*{box-sizing:border-box}
:root{--cream:#FFF3C2;--gold1:#B78400;--gold2:#F5D76A;--mute:#CDBB8A;--ok:#5be49b;--bad:#ff6b6b;--line:rgba(245,215,106,.18)}
html,body{margin:0}
body{min-height:100vh;color:var(--cream);font-family:Montserrat,sans-serif;background:radial-gradient(900px 520px at 70% -12%,rgba(245,215,106,.12),transparent 62%),linear-gradient(180deg,#0b0802 0%,#2B1D00 62%,#4A3200 100%);background-attachment:fixed}
body::before{content:"";position:fixed;inset:0;background-image:radial-gradient(rgba(245,215,106,.06) 1px,transparent 1px);background-size:22px 22px;pointer-events:none;z-index:0}
@keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes sweep{0%{background-position:150% 0}100%{background-position:-150% 0}}
@keyframes shine{to{background-position:200% center}}
@keyframes fadeUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes sweepBtn{0%{left:-75%}60%,100%{left:125%}}
@keyframes pulseLoad{0%,100%{transform:scale(.85);opacity:.7}50%{transform:scale(1.08);opacity:1}}
@keyframes grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.boot{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:#0b0802;transition:opacity .6s ease,visibility .6s}
.boot.hide{opacity:0;visibility:hidden}
.pulse{width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#FFF3C2,#F5D76A 45%,#B78400);animation:pulseLoad 1.6s ease-in-out infinite;box-shadow:0 0 30px rgba(245,215,106,.4)}
.topbar{position:fixed;top:0;left:0;right:0;height:60px;z-index:40;display:flex;align-items:center;gap:14px;padding:0 16px;background:rgba(11,8,2,.72);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.burger{width:40px;height:40px;padding:0;border-radius:12px;border:1px solid var(--line);background:rgba(245,215,106,.06);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer}
.burger i{display:block;width:18px;height:2px;border-radius:2px;background:var(--gold2);transition:transform .3s,opacity .3s}
.burger.open i:nth-child(1){transform:translateY(7px) rotate(45deg)}
.burger.open i:nth-child(2){opacity:0}
.burger.open i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.tb-title{font-family:"Playfair Display",serif;font-size:18px;font-weight:800;color:var(--gold2)}
.drawer{position:fixed;top:0;left:0;bottom:0;width:270px;max-width:82vw;z-index:60;padding:80px 16px 22px;background:linear-gradient(180deg,#1a1203,#0b0802);border-right:1px solid var(--line);transform:translateX(-105%);transition:transform .45s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;gap:6px}
.drawer.open{transform:none}
.scrim{position:fixed;inset:0;z-index:55;background:rgba(5,3,0,.6);opacity:0;visibility:hidden;transition:opacity .3s}
.scrim.open{opacity:1;visibility:visible}
.nav-label{margin:6px 10px 8px;font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:var(--mute)}
.nav a{display:flex;align-items:center;gap:12px;padding:13px 14px;border-radius:14px;color:var(--cream);text-decoration:none;font-size:14px;border:1px solid transparent;transition:background .2s,border-color .2s}
.nav a:hover{background:rgba(245,215,106,.06)}
.nav a.active{background:linear-gradient(90deg,rgba(183,132,0,.35),rgba(245,215,106,.12));border-color:rgba(245,215,106,.35);color:var(--gold2)}
.dot-i{width:8px;height:8px;border-radius:50%;background:var(--gold2);box-shadow:0 0 10px var(--gold2)}
.logout{margin-top:auto;color:var(--mute);font-size:13px;text-decoration:none;padding:12px 14px}
.main{position:relative;z-index:1;max-width:1000px;margin:0 auto;padding:84px 18px 40px}
.h1{margin:0 0 4px;font-family:"Playfair Display",serif;font-size:28px;font-weight:800;color:transparent;background:linear-gradient(90deg,#FFF3C2 0%,#F5D76A 45%,#FFF3C2 70%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;animation:shine 6s linear infinite}
.sub{margin:0 0 22px;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:var(--mute)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;margin-bottom:18px}
.stat{padding:18px;border-radius:20px;background:linear-gradient(160deg,rgba(43,29,0,.78),rgba(11,8,2,.92));border:1px solid var(--line);animation:rise .7s ease-out both}
.stat b{display:block;font-family:"Playfair Display",serif;font-size:30px;color:var(--gold2)}
.stat > span{font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:var(--mute)}
.trend{display:block;margin-top:6px;font-size:11px;letter-spacing:.3px;color:var(--mute)}
.up{color:var(--ok)!important}
.down{color:var(--bad)!important}
.panel{position:relative;padding:20px;margin-bottom:18px;border-radius:20px;background:linear-gradient(160deg,rgba(43,29,0,.72),rgba(11,8,2,.9));border:1px solid var(--line);overflow:hidden;animation:rise .7s ease-out both}
.panel h2{margin:0 0 16px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--mute);font-weight:600}
.bars{display:flex;align-items:flex-end;gap:6px;height:190px;overflow-x:auto}
.col{flex:1;min-width:18px;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}
.col .val{font-size:9px;color:var(--gold2);height:14px;line-height:14px}
.col .fill{width:100%;max-width:28px;border-radius:8px 8px 3px 3px;background:linear-gradient(180deg,#F5D76A,#B78400);transform-origin:bottom;animation:grow .9s cubic-bezier(.2,.8,.2,1) both}
.col .lb{font-size:9px;color:var(--mute);margin-top:6px;height:14px}
.donut-row{display:flex;gap:22px;align-items:center;flex-wrap:wrap;justify-content:center}
.donut{width:170px;height:170px;flex-shrink:0}
.dn{font-family:"Playfair Display",serif;font-size:26px;font-weight:800;fill:#F5D76A}
.dl{font-size:9px;letter-spacing:2px;fill:#CDBB8A;text-transform:uppercase}
.legend{flex:1;min-width:180px}
.legend div{display:flex;align-items:center;gap:10px;font-size:13px;padding:7px 0;border-bottom:1px dashed var(--line)}
.legend b{margin-left:auto;color:var(--gold2);font-weight:600;font-size:12px}
.sw{width:10px;height:10px;border-radius:3px;flex-shrink:0}
.search{width:100%;padding:13px 14px;margin-bottom:16px;border-radius:14px;border:1px solid var(--line);background:rgba(11,8,2,.6);color:var(--cream);font-family:Montserrat,sans-serif;font-size:14px}
.search:focus{outline:none;border-color:var(--gold2)}
.row{display:grid;grid-template-columns:46px 1fr auto;gap:14px;align-items:center;padding:14px;border-radius:16px;border:1px solid var(--line);margin-bottom:10px;color:var(--cream);text-decoration:none;background:rgba(245,215,106,.03);transition:transform .25s,border-color .25s,background .25s;animation:rise .5s ease-out both}
.row:hover{transform:translateX(4px);border-color:rgba(245,215,106,.5);background:rgba(245,215,106,.06)}
.no{width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#FFF3C2,#F5D76A 50%,#B78400);color:#2B1D00;font-family:"Playfair Display",serif;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px}
.nm{font-weight:600;font-size:15px}
.meta{margin-top:3px;font-size:12px;color:var(--mute)}
.num{text-align:right;font-size:14px;color:var(--gold2);font-weight:700;white-space:nowrap}
.num small{display:block;font-size:9px;font-weight:500;color:var(--mute);letter-spacing:.5px;text-transform:uppercase}
.badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:9px;font-weight:700;letter-spacing:.5px;margin-left:8px;vertical-align:middle}
.b-on{background:rgba(91,228,155,.12);color:var(--ok);border:1px solid rgba(91,228,155,.4)}
.b-warn{background:rgba(245,215,106,.1);color:var(--gold2);border:1px solid rgba(245,215,106,.4)}
.empty{padding:16px;border-radius:14px;border:1px dashed var(--line);color:var(--mute);font-size:13px;text-align:center}
table.t{width:100%;border-collapse:collapse;font-size:13px}
.t th,.t td{padding:10px 6px;text-align:left;border-bottom:1px solid var(--line)}
.t th{font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:var(--mute);font-weight:600}
.t td.n{text-align:right;color:var(--gold2);font-weight:700}
.bar-h{height:6px;border-radius:99px;background:rgba(245,215,106,.1);overflow:hidden;min-width:60px}
.bar-h i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#B78400,#F5D76A);width:0;animation:fillX 1.2s ease-out .3s forwards}
@keyframes fillX{to{width:var(--w)}}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 18px;align-items:center}
.btn-gold{display:inline-block;padding:12px 16px;border-radius:14px;background:linear-gradient(90deg,#B78400,#F5D76A);color:#1a1200;font-weight:700;font-size:13px;text-decoration:none;font-family:Montserrat,sans-serif}
.btn-ghost{display:inline-block;padding:12px 16px;border-radius:14px;border:1px solid var(--line);color:var(--cream);text-decoration:none;font-size:13px;background:rgba(245,215,106,.05);font-family:Montserrat,sans-serif}
.btn-danger{padding:12px 16px;border-radius:14px;border:1px solid rgba(255,107,107,.45);background:rgba(255,107,107,.08);color:#ffb4b4;font-size:13px;font-family:Montserrat,sans-serif;cursor:pointer}
.head{text-align:center;margin-bottom:22px}
.emblem{margin:0 auto 12px;width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 30%,#FFF3C2,#F5D76A 45%,#B78400);color:#2B1D00;font-family:"Playfair Display",serif;font-size:24px;font-weight:800;box-shadow:0 0 24px rgba(245,215,106,.35)}
.journey{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.jstep{flex:1;min-width:120px;padding:14px;border-radius:16px;border:1px solid var(--line);text-align:center}
.jstep b{display:block;font-family:"Playfair Display",serif;font-size:22px;color:var(--gold2)}
.jstep span{font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:var(--mute)}
.jarrow{color:var(--gold2);font-size:18px}
.auth{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px 18px}
.card{position:relative;z-index:1;width:100%;max-width:420px;padding:34px 26px 28px;border-radius:26px;background:linear-gradient(160deg,rgba(43,29,0,.8),rgba(11,8,2,.92));border:1px solid rgba(245,215,106,.22);box-shadow:0 30px 80px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,243,194,.08);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);animation:rise .9s cubic-bezier(.2,.8,.2,1) both;overflow:hidden}
.card::before{content:"";position:absolute;inset:0;border-radius:26px;padding:1px;background:linear-gradient(120deg,transparent 30%,rgba(245,215,106,.9) 50%,transparent 70%);background-size:250% 100%;animation:sweep 5s linear infinite;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.brand{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 12px;color:var(--gold2);font-size:11px;letter-spacing:4px;text-transform:uppercase}
.brand::before,.brand::after{content:"";width:36px;height:1px;background:linear-gradient(90deg,transparent,var(--gold2))}
.brand::after{transform:scaleX(-1)}
.auth h1{margin:0 0 6px;text-align:center;font-family:"Playfair Display",serif;font-size:28px;font-weight:800;color:transparent;background:linear-gradient(90deg,#FFF3C2 0%,#F5D76A 45%,#FFF3C2 70%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;animation:shine 6s linear infinite}
.sub-c{margin:0 0 22px;text-align:center;font-size:13px;color:var(--mute)}
.auth label{display:block;margin:18px 0 8px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--mute)}
.field{width:100%;padding:13px 14px;border-radius:14px;border:1px solid rgba(245,215,106,.25);background:rgba(11,8,2,.6);color:var(--cream);font-family:Montserrat,sans-serif;font-size:15px;transition:border-color .25s,box-shadow .25s}
.field:focus{outline:none;border-color:var(--gold2);box-shadow:0 0 0 4px rgba(245,215,106,.12)}
.msg{margin:0 0 14px;padding:12px 14px;border-radius:14px;font-size:13px;line-height:1.5;background:rgba(255,107,107,.08);border:1px solid rgba(255,107,107,.45);color:#ffb4b4}
.pin-wrap{position:relative;height:96px;margin:6px 0 0}
.stage{position:absolute;inset:0}
.cell{position:absolute;top:50%;left:50%;width:58px;height:70px;margin:0;border-radius:16px;display:flex;align-items:center;justify-content:center;font-family:"Playfair Display",serif;font-size:30px;color:var(--gold2);background:linear-gradient(160deg,rgba(43,29,0,.92),rgba(11,8,2,.96));border:1px solid rgba(245,215,106,.3);box-shadow:0 10px 24px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,243,194,.1);transform:translate(-50%,-50%) translate(var(--x),0)}
.pin-wrap.verifying .cell{border-color:var(--gold2)}
.pin-wrap.ok .cell{border-color:var(--ok);color:var(--ok);box-shadow:0 0 22px rgba(91,228,155,.45);animation:rippleOk .9s cubic-bezier(.2,.8,.2,1) var(--d) both}
.pin-wrap.bad .cell{border-color:var(--bad);color:var(--bad);box-shadow:0 0 22px rgba(255,107,107,.4);animation:rippleBad .7s ease-out var(--d) both}
@keyframes rippleOk{0%{transform:translate(-50%,-50%) translate(var(--x),0) scale(.8)}55%{transform:translate(-50%,-50%) translate(var(--x),0) scale(1.12)}100%{transform:translate(-50%,-50%) translate(var(--x),0) scale(1)}}
@keyframes rippleBad{0%{transform:translate(-50%,-50%) translate(var(--x),0)}25%{transform:translate(-50%,-50%) translate(calc(var(--x) - 7px),0)}50%{transform:translate(-50%,-50%) translate(calc(var(--x) + 7px),0)}75%{transform:translate(-50%,-50%) translate(calc(var(--x) - 4px),0)}100%{transform:translate(-50%,-50%) translate(var(--x),0)}}
.verify{display:none;align-items:center;justify-content:center;gap:12px;margin:16px 0 0;font-size:12px;letter-spacing:3px;text-transform:uppercase;color:var(--gold2)}
.verify.show{display:flex;animation:fadeUp .4s ease-out both}
.ring{width:20px;height:20px;border-radius:50%;background:conic-gradient(var(--gold2) 0 28%,transparent 28% 100%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));animation:spin .8s linear infinite}
.status-ok{margin:18px 0 0;text-align:center;font-size:13px;letter-spacing:1px;color:var(--ok);animation:fadeUp .6s ease-out .6s both}
.btn-main{position:relative;overflow:hidden;width:100%;margin-top:22px;padding:15px;border:0;border-radius:16px;font-family:Montserrat,sans-serif;font-size:15px;font-weight:700;letter-spacing:.5px;color:#1a1200;background:linear-gradient(90deg,#B78400,#F5D76A);cursor:pointer;box-shadow:0 10px 30px rgba(245,215,106,.22)}
.btn-main:disabled{opacity:.6;cursor:wait}
.btn-main::after{content:"";position:absolute;top:0;left:-75%;width:50%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);animation:sweepBtn 3s ease-in-out infinite;pointer-events:none}
.footer{position:relative;z-index:1;margin-top:20px;font-size:11px;color:#8a7650;text-align:center;letter-spacing:.4px}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
`;

const SHELL_JS = `
(function(){
  var boot = document.getElementById("boot");
  var burger = document.getElementById("burger");
  var drawer = document.getElementById("drawer");
  var scrim = document.getElementById("scrim");
  function setOpen(open) {
    burger.classList.toggle("open", open);
    drawer.classList.toggle("open", open);
    scrim.classList.toggle("open", open);
  }
  burger.addEventListener("click", function () { setOpen(!drawer.classList.contains("open")); });
  scrim.addEventListener("click", function () { setOpen(false); });

  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var dur = Math.min(2400, 600 + target * 0.6);
    var start = null;
    el.textContent = "0";
    function step(ts) {
      if (start === null) start = ts;
      var k = Math.min(1, (ts - start) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * e).toLocaleString("en-IN");
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  setTimeout(function () {
    if (boot) boot.classList.add("hide");
    [].forEach.call(document.querySelectorAll("[data-count]"), countUp);
  }, 2000);
})();
`;

const LOGIN_SCRIPT = `<script>
(function(){
  var form = document.getElementById("authForm");
  var inp = document.getElementById("pass");
  var wrap = document.getElementById("pinWrap");
  var verify = document.getElementById("verify");
  var btn = document.getElementById("btn");
  if (!form || !inp || !wrap) return;
  var cells = [].slice.call(wrap.querySelectorAll(".cell"));

  function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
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
    if (!inp.value) return;
    e.preventDefault();
    busy = true;
    btn.disabled = true;
    wrap.classList.add("verifying");
    verify.classList.add("show");
    orbit(cells, 2000, function () { form.submit(); });
  });
})();
</script>`;

const DATA_SCRIPT = `<script>
(function(){
  var q = document.getElementById("q");
  if (!q) return;
  q.addEventListener("input", function () {
    var v = q.value.trim().toLowerCase();
    var shown = 0;
    [].forEach.call(document.querySelectorAll("#list .row"), function (r) {
      var ok = !v || r.getAttribute("data-s").indexOf(v) > -1;
      r.style.display = ok ? "" : "none";
      if (ok) shown++;
    });
    document.getElementById("none").style.display = shown ? "none" : "block";
  });
})();
</script>`;

const BTN_KEYS = ["google", "wa", "ig", "fb", "menu", "services"];
const BTN_LABELS = {
  google: "Google Review", wa: "WhatsApp", ig: "Instagram",
  fb: "Facebook", menu: "Menu", services: "Services",
};
const PIE = ["#F5D76A", "#B78400", "#FFF3C2", "#8a5a12", "#e8b64a", "#5f4208"];

export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

export function getCookie(request, name) {
  const header = request.headers.get("Cookie") || "";
  const match = header.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return match ? match[1] : null;
}

export async function isOwner(request, env) {
  const token = getCookie(request, "tr_owner");
  if (!token) return false;
  return !!(await env.TAPREVIEW.get("owner:" + token));
}

// Constant-time comparison so the password check doesn't leak timing
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return
