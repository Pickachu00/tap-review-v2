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
.about-hero{text-align:center;padding:26px 20px;border-radius:20px;border:1px solid var(--line);background:linear-gradient(160deg,rgba(43,29,0,.78),rgba(11,8,2,.92));margin-bottom:18px;animation:rise .7s ease-out both}
.about-hero h2{margin:12px 0 6px;font-family:"Playfair Display",serif;font-size:26px;color:var(--gold2)}
.about-hero p{margin:0;color:var(--mute);font-size:13px;line-height:1.6}
.about-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px}
.about-p{margin:6px 0;font-size:13px;color:var(--mute);line-height:1.6}
.step{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-bottom:1px dashed var(--line)}
.step .n{flex-shrink:0;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 30%,#FFF3C2,#F5D76A 50%,#B78400);color:#2B1D00;font-weight:800}
.step h3{margin:0 0 4px;font-size:15px;color:var(--cream)}
.step p{margin:0;font-size:13px;color:var(--mute);line-height:1.6}
.list{margin:0;padding:0;list-style:none}
.list li{padding:10px 0 10px 22px;position:relative;border-bottom:1px dashed var(--line);font-size:14px;color:var(--cream)}
.list li::before{content:"";position:absolute;left:0;top:17px;width:8px;height:8px;border-radius:50%;background:var(--gold2);box-shadow:0 0 8px var(--gold2)}
.contact span{display:block;padding:10px 0;border-bottom:1px dashed var(--line);font-size:14px;color:var(--cream)}
.contact small{display:block;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:var(--mute);margin-bottom:3px}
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

// Business details shown on the Home and About pages. All text is in English.
const ABOUT = {
  company: "Shaw Dynamic Tap Ltd.",
  tagline: "Google Reviews, WhatsApp, Menu and Location, all in one NFC & QR card",
  owner: "Debajyoti Shaw",
  role: "Founder",
  phone: "+91 99327 01113",
  email: "debajyotishaw2008@gmail.com",
  whatsappText: "+91 99327 01113",
  location: "Ghatal, West Bengal, India",
  steps: [
    { title: "Tap the card", text: "Customers tap an NFC card or scan a QR code with their phone." },
    { title: "Choose an option", text: "They select Google Review, WhatsApp, Instagram, Menu, Services or Location." },
    { title: "Track results", text: "This dashboard shows scans and button clicks for every card in real time." },
  ],
  services: [
    "NFC and QR card setup",
    "Google Review collection",
    "Digital menu and services pages",
    "Live scan and click reporting",
  ],
};

const BTN_KEYS = ["google", "wa", "ig", "fb", "loc", "menu", "services"];
const BTN_LABELS = {
  google: "Google Review", wa: "WhatsApp", ig: "Instagram",
  fb: "Facebook", loc: "Location", menu: "Menu", services: "Services",
};
const PIE = ["#F5D76A", "#B78400", "#FFF3C2", "#8a5a12", "#e8b64a", "#5f4208", "#D9382B"];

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
  return diff === 0;
}

// YYYY-MM-DD in IST
export function istDay(ts) {
  return new Date(ts + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
}

export function istToday() {
  return istDay(Date.now());
}

export function isSet(info, k) {
  if (k === "google") return !!info.google;
  if (k === "loc") return !!info.mapsLink;
  if (k === "wa") return !!info.whatsapp;
  if (k === "ig") return !!info.instagram;
  if (k === "fb") return !!info.facebook;
  if (k === "menu") return Array.isArray(info.menuItems) && info.menuItems.length > 0;
  if (k === "services") return Array.isArray(info.services) && info.services.length > 0;
  return false;
}

export function htmlResponse(html, headers = {}) {
  return new Response(html, {
    headers: Object.assign({ "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }, headers),
  });
}

export function statHtml(n, label, extra = "") {
  return `<div class="stat"><b data-count="${n}">${n}</b><span>${esc(label)}</span>${extra}</div>`;
}

// entries: [["YYYY-MM-DD", count], ...]
export function barsHtml(entries) {
  const max = Math.max(1, ...entries.map(([, n]) => n));
  const cols = entries.map(([k, n], i) => {
    const h = n ? Math.max(4, Math.round((n / max) * 130)) : 3;
    return `<div class="col"><span class="val">${n || ""}</span><div class="fill" style="height:${h}px;animation-delay:${(i * 0.04).toFixed(2)}s"></div><span class="lb">${esc(k.slice(8))}</span></div>`;
  }).join("");
  return `<div class="bars">${cols}</div>`;
}

// parts: [{label, value, color}]
export function donut(parts) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const R = 60, C = 2 * Math.PI * R;
  let off = 0;
  const segs = parts.filter((p) => p.value > 0).map((p) => {
    const len = (C * p.value) / total;
    const seg = `<circle r="${R}" cx="80" cy="80" fill="none" stroke="${p.color}" stroke-width="22" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 80 80)"/>`;
    off += len;
    return seg;
  }).join("");
  return `<svg viewBox="0 0 160 160" class="donut" role="img" aria-label="Button clicks"><circle r="${R}" cx="80" cy="80" fill="none" stroke="rgba(245,215,106,.08)" stroke-width="22"/>${segs}<text x="80" y="78" text-anchor="middle" class="dn">${total}</text><text x="80" y="97" text-anchor="middle" class="dl">clicks</text></svg>`;
}

export function legend(parts) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const rows = parts.map((p) =>
    `<div><span class="sw" style="background:${p.color}"></span>${esc(p.label)}<b>${p.value} · ${Math.round((p.value / total) * 100)}%</b></div>`
  ).join("");
  return `<div class="legend">${rows}</div>`;
}

export function layout(active, title, body, extraScript = "") {
  const link = (key, href, label) =>
    `<a href="${href}" class="${active === key ? "active" : ""}"><span class="dot-i"></span>${label}</a>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${esc(title)}</title><link rel="icon" type="image/png" href="/favicon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${BASE_CSS}</style></head><body>
<div class="boot" id="boot"><div class="pulse"></div></div>
<header class="topbar"><button class="burger" id="burger" type="button" aria-label="Open menu"><i></i><i></i><i></i></button><span class="tb-title">Owner Panel</span></header>
<div class="scrim" id="scrim"></div>
<nav class="drawer" id="drawer"><p class="nav-label">Navigation</p><div class="nav">${link("home", "/owner?view=home", "Home")}${link("data", "/owner?view=data", "Cards")}${link("top", "/owner?view=top", "Top Cards")}${link("stats", "/owner?view=stats", "Button Stats")}${link("about", "/owner?view=about", "About")}</div><a class="logout" href="/owner?logout=1">Log out</a></nav>
<main class="main">${body}</main>
<p class="footer">© 2026 Debajyoti Shaw. All rights reserved.</p>
<script>${SHELL_JS}</script>${extraScript}
</body></html>`;
}

function authPage(body, opts = {}) {
  const refresh = opts.refresh ? `<meta http-equiv="refresh" content="${opts.refresh}">` : "";
  return htmlResponse(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">${refresh}<title>Owner Login</title><link rel="icon" type="image/png" href="/favicon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${BASE_CSS}</style></head><body><div class="auth"><div class="card">${body}</div><p class="footer">© 2026 Debajyoti Shaw. All rights reserved.</p></div>${opts.script || ""}</body></html>`,
    opts.headers || {}
  );
}

function orbitCells(state) {
  return [0, 1, 2, 3].map((i) => {
    const x = (i - 1.5) * 70;
    const d = i === 1 || i === 2 ? 0 : 0.2;
    return `<span class="cell" style="--x:${x}px;--d:${d}s"></span>`;
  }).join("");
}

function loginBody(notice, state) {
  return `
    <p class="brand">Restricted Access</p>
    <h1>Owner Panel</h1>
    <p class="sub-c">Enter owner password</p>
    ${notice ? `<p class="msg">${esc(notice)}</p>` : ""}
    <form method="POST" id="authForm">
      <label for="pass">Password</label>
      <input class="field" id="pass" type="password" name="pass" autocomplete="current-password" required>
      <div class="pin-wrap ${state}" id="pinWrap"><div class="stage">${orbitCells(state)}</div></div>
      <p class="verify" id="verify"><span class="ring"></span><span>Verifying</span></p>
      <button class="btn-main" id="btn" type="submit">Enter</button>
    </form>`;
}

function okLoginBody() {
  return `
    <p class="brand">Restricted Access</p>
    <h1>Access granted</h1>
    <p class="sub-c">Welcome back</p>
    <div class="pin-wrap ok"><div class="stage">${orbitCells("ok")}</div></div>
    <p class="status-ok">Opening dashboard…</p>`;
}

function redirect(location, status = 303) {
  return new Response(null, { status, headers: { Location: location } });
}

async function loadDashboard(env) {
  const list = await env.TAPREVIEW.list({ prefix: "pin:" });
  const ids = list.keys.map((k) => k.name.slice(4)).sort((a, b) => Number(a) - Number(b));

  const infos = {};
  for (const id of ids) {
    infos[id] = JSON.parse((await env.TAPREVIEW.get("info:" + id)) || "{}");
  }

  const d = {
    ids, infos,
    scans: {}, clicks: {}, btn: {}, countries: [], first: {},
    totals: { scans: 0, last7: 0, prev7: 0, clicks: 0, clicks7: 0 },
    daily: {}, dailyClicks: {},
  };

  const now = Date.now();
  for (let i = 13; i >= 0; i--) {
    const k = istDay(now - i * 86400000);
    d.daily[k] = 0;
    d.dailyClicks[k] = 0;
  }

  if (env.DB) {
    const since14 = now - 14 * 86400000;
    const since7 = now - 7 * 86400000;
        const all = await env.DB.prepare(
      "SELECT card, COUNT(*) AS n, MAX(ts) AS last FROM scans GROUP BY card"
    ).all();
    for (const r of all.results) d.scans[r.card] = { n: r.n, last: r.last };
    d.totals.scans = all.results.reduce((s, r) => s + r.n, 0);

    const firstRows = await env.DB.prepare("SELECT card, MIN(ts) AS first FROM scans GROUP BY card").all();
    for (const r of firstRows.results) d.first[r.card] = r.first;

    const w = await env.DB.prepare("SELECT COUNT(*) AS n FROM scans WHERE ts >= ?").bind(since7).first();
    d.totals.last7 = w ? w.n : 0;

    const p = await env.DB.prepare("SELECT COUNT(*) AS n FROM scans WHERE ts >= ? AND ts < ?")
      .bind(since14, since7).first();
    d.totals.prev7 = p ? p.n : 0;

    const dayRows = await env.DB.prepare("SELECT ts FROM scans WHERE ts >= ?").bind(since14).all();
    for (const r of dayRows.results) {
      const k = istDay(r.ts);
      if (k in d.daily) d.daily[k]++;
    }

    const cRows = await env.DB.prepare(
      "SELECT country, COUNT(*) AS n FROM scans GROUP BY country ORDER BY n DESC LIMIT 6"
    ).all();
    d.countries = cRows.results.map((r) => [r.country || "Unknown", r.n]);

    const cl = await env.DB.prepare("SELECT card, btn, COUNT(*) AS n FROM clicks GROUP BY card, btn").all();
    for (const r of cl.results) {
      d.clicks[r.card] = d.clicks[r.card] || {};
      d.clicks[r.card][r.btn] = r.n;
      d.btn[r.btn] = (d.btn[r.btn] || 0) + r.n;
      d.totals.clicks += r.n;
    }

    const c7 = await env.DB.prepare("SELECT COUNT(*) AS n FROM clicks WHERE ts >= ?").bind(since7).first();
    d.totals.clicks7 = c7 ? c7.n : 0;

    const cDay = await env.DB.prepare("SELECT ts FROM clicks WHERE ts >= ?").bind(since14).all();
    for (const r of cDay.results) {
      const k = istDay(r.ts);
      if (k in d.dailyClicks) d.dailyClicks[k]++;
    }
  }
  return d;
}

function totalClicks(d, id) {
  return d.clicks[id] ? Object.values(d.clicks[id]).reduce((a, b) => a + b, 0) : 0;
}

// Lifetime ranking: most clicks first, then most scans
function rankedIds(d) {
  return [...d.ids].sort((a, b) =>
    (totalClicks(d, b) - totalClicks(d, a)) || ((d.scans[b]?.n || 0) - (d.scans[a]?.n || 0))
  );
}

function rankRow(d, id, rank, i) {
  const info = d.infos[id];
  const s = d.scans[id];
  const first = d.first[id];
  const meta = [info.area || "—", info.category || "", first ? "first scan " + istDay(first) : ""]
    .filter(Boolean).map(esc).join(" · ");
  return `<a class="row" href="/e/${esc(id)}" style="animation-delay:${(i * 0.05).toFixed(2)}s">
    <span class="no">${rank}</span>
    <span><span class="nm">${esc(info.name || "Not set up")}</span><span class="meta" style="display:block">${meta}</span></span>
    <span class="num"><div>${totalClicks(d, id)}<small>clicks</small></div><div style="margin-top:6px">${s ? s.n : 0}<small>scans</small></div></span>
  </a>`;
}

function homeView(d) {
  const t = d.totals;
  const incomplete = d.ids.filter((id) => !d.infos[id].name).length;

  let trend = "";
  if (t.prev7 > 0) {
    const ch = Math.round(((t.last7 - t.prev7) / t.prev7) * 100);
    trend = `<span class="trend ${ch >= 0 ? "up" : "down"}">${ch >= 0 ? "▲" : "▼"} ${Math.abs(ch)}% vs last week</span>`;
  } else if (t.last7 > 0) {
    trend = `<span class="trend up">▲ New this week</span>`;
  }

  const top = rankedIds(d).slice(0, 3);
  const topHtml = top.length
    ? top.map((id, i) => rankRow(d, id, i + 1, i)).join("")
    : `<p class="empty">No cards yet.</p>`;

  return `
    <h1 class="h1">Overview</h1>
    <p class="sub">Live numbers · India time</p>
    <div class="grid">
      ${statHtml(d.ids.length, "Activated cards")}
      ${statHtml(incomplete, "Incomplete setup")}
      ${statHtml(t.scans, "Total scans")}
      ${statHtml(t.last7, "Scans · 7 days", trend)}
      ${statHtml(t.clicks, "Button clicks")}
      ${statHtml(t.clicks7, "Clicks · 7 days")}
    </div>
    <div class="panel"><h2>Scans · last 14 days</h2>${barsHtml(Object.entries(d.daily))}</div>
    <div class="panel"><h2>Top cards · lifetime</h2>${topHtml}
      <p style="margin:10px 0 0"><a class="btn-ghost" href="/owner?view=top">See all ranked cards</a></p>
    </div>
    <div class="panel"><h2>About</h2>
      <p class="sub" style="margin:0 0 6px;letter-spacing:1.5px">${esc(ABOUT.company)}</p>
      <p class="about-p">${esc(ABOUT.tagline)}</p>
      <p class="about-p">${esc(ABOUT.owner)} · ${esc(ABOUT.role)}</p>
      <p class="about-p">${esc(ABOUT.phone)} · ${esc(ABOUT.email)}</p>
      <p style="margin:10px 0 0"><a class="btn-ghost" href="/owner?view=about">Full about</a></p>
    </div>`;
}

function dataView(d) {
  const rows = d.ids.map((id, i) => {
    const info = d.infos[id];
    const s = d.scans[id];
    const c = totalClicks(d, id);
    const complete = !!info.name;
    const badge = complete
      ? `<span class="badge b-on">Active</span>`
      : `<span class="badge b-warn">Incomplete</span>`;
    const hay = (id + " " + (info.name || "") + " " + (info.area || "")).toLowerCase();
    return `<a class="row" href="/e/${esc(id)}" data-s="${esc(hay)}" style="animation-delay:${(i * 0.04).toFixed(2)}s">
      <span class="no">${esc(id)}</span>
      <span><span class="nm">${esc(info.name || "Not set up")}</span>${badge}<span class="meta" style="display:block">${esc(info.area || "—")}${info.category ? " · " + esc(info.category) : ""}</span></span>
      <span class="num"><div>${s ? s.n : 0}<small>scans</small></div><div style="margin-top:6px">${c}<small>clicks</small></div></span>
    </a>`;
  }).join("");

  return `
    <h1 class="h1">Cards</h1>
    <p class="sub">${d.ids.length} activated · tap a card to open its profile</p>
    <input class="search" id="q" type="search" placeholder="Search by number, name or area">
    <div id="list">${rows || `<p class="empty">No activated cards yet.</p>`}</div>
    <p class="empty" id="none" style="display:none">No match</p>`;
}

function topView(d) {
  const ids = rankedIds(d);
  const rows = ids.map((id, i) => rankRow(d, id, i + 1, i)).join("");
  return `
    <h1 class="h1">Top Cards</h1>
    <p class="sub">Lifetime ranking · most clicks first · tap a card for details</p>
    ${rows || `<p class="empty">No activated cards yet.</p>`}`;
}

function statsView(d) {
  const parts = BTN_KEYS.map((k, i) => ({ label: BTN_LABELS[k], value: d.btn[k] || 0, color: PIE[i] }));
  const countries = d.countries.length
    ? `<table class="t"><tr><th>Country</th><th>Scans</th></tr>${d.countries.map(([c, n]) => `<tr><td>${esc(c)}</td><td class="n">${n}</td></tr>`).join("")}</table>`
    : `<p class="empty">No scans yet.</p>`;

  return `
    <h1 class="h1">Button Stats</h1>
    <p class="sub">All cards · lifetime</p>
    <div class="panel"><h2>Button clicks · all cards</h2><div class="donut-row">${donut(parts)}${legend(parts)}</div></div>
    <div class="panel"><h2>Scans by country</h2>${countries}</div>`;
}

function aboutView() {
  const steps = ABOUT.steps.map((s, i) =>
    `<div class="step"><b class="n">${i + 1}</b><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></div>`
  ).join("");
  const services = ABOUT.services.map((s) => `<li>${esc(s)}</li>`).join("");
  const contact = [
    ["Phone", ABOUT.phone],
    ["Email", ABOUT.email],
    ["WhatsApp", ABOUT.whatsappText],
    ["Location", ABOUT.location],
  ].filter(([, v]) => v).map(([k, v]) => `<span><small>${esc(k)}</small>${esc(v)}</span>`).join("");

  return `
    <h1 class="h1">About</h1>
    <p class="sub">Business &amp; service details</p>
    <div class="about-hero">
      <div class="emblem">${esc(ABOUT.company.charAt(0))}</div>
      <h2>${esc(ABOUT.company)}</h2>
      <p>${esc(ABOUT.tagline)}</p>
    </div>
    <div class="about-grid">
      <div class="panel"><h2>How it works</h2>${steps}</div>
      <div class="panel"><h2>Services</h2><ul class="list">${services}</ul></div>
    </div>
    <div class="panel"><h2>Contact</h2><div class="contact">${contact}</div></div>
    <div class="panel"><h2>Owner</h2><p class="about-p">${esc(ABOUT.owner)} · ${esc(ABOUT.role)}</p></div>`;
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  if (url.searchParams.get("logout") === "1") {
    const token = getCookie(request, "tr_owner");
    if (token) await env.TAPREVIEW.delete("owner:" + token);
    return new Response(null, {
      status: 302,
      headers: {
        Location: "/owner",
        "Set-Cookie": "tr_owner=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0",
      },
    });
  }

  if (request.method === "POST") {
    const form = await request.formData();

    if (form.get("action") === "reset") {
      if (!(await isOwner(request, env))) return redirect("/owner");
      const card = String(form.get("card") || "").replace(/\D/g, "").slice(0, 6);
      if (card) {
        await env.TAPREVIEW.delete(card);
        await env.TAPREVIEW.delete("pin:" + card);
        await env.TAPREVIEW.delete("info:" + card);
        await env.TAPREVIEW.delete("fail:" + card);
      }
      return redirect("/owner?view=data");
    }

    // Login
        const pass = String(form.get("pass") || "");
    const expected = env.OWNER_PASS || "";

    // Small delay on every attempt slows brute force
    await new Promise((r) => setTimeout(r, 800));

    if (!expected || !safeEqual(pass, expected)) {
      return authPage(loginBody("Wrong password.", "bad"), { script: LOGIN_SCRIPT });
    }

    const token = crypto.randomUUID();
    await env.TAPREVIEW.put("owner:" + token, "1", { expirationTtl: 3600 });
    return authPage(okLoginBody(), {
      refresh: "2;url=/owner",
      headers: {
        "Set-Cookie": `tr_owner=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=3600`,
      },
    });
  }

  if (!(await isOwner(request, env))) {
    return authPage(loginBody("", ""), { script: LOGIN_SCRIPT });
  }

  const view = url.searchParams.get("view") || "home";

  // About needs no database data, so skip loading it
  if (view === "about") {
    return htmlResponse(layout("about", "Owner Panel · About", aboutView()));
  }

  const data = await loadDashboard(env);

  if (view === "data") {
    return htmlResponse(layout("data", "Owner Panel · Cards", dataView(data), DATA_SCRIPT));
  }
  if (view === "top") {
    return htmlResponse(layout("top", "Owner Panel · Top Cards", topView(data)));
  }
  if (view === "stats") {
    return htmlResponse(layout("stats", "Owner Panel · Button Stats", statsView(data)));
  }
  return htmlResponse(layout("home", "Owner Panel", homeView(data)));
}

export { BTN_KEYS, BTN_LABELS, PIE };
