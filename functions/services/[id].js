const CSS = `
*{box-sizing:border-box}
body{margin:0;min-height:100vh;padding:26px 18px 40px;color:#ffffff;font-family:Montserrat,sans-serif;background:linear-gradient(180deg,#040814 0%,#0B1A3F 35%,#1452C4 70%,#3B8BFF 100%) fixed;position:relative;overflow-x:hidden}
@keyframes flow{from{background-position:0 0}to{background-position:0 26px}}
@keyframes svcIn{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
.dust{position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.6;background-size:26px 26px;animation:flow 1.8s linear infinite}
.dust.lt{background-image:radial-gradient(circle,#ffffff 1.2px,transparent 1.7px);-webkit-mask-image:linear-gradient(180deg,#000 15%,rgba(0,0,0,0) 60%);mask-image:linear-gradient(180deg,#000 15%,rgba(0,0,0,0) 60%)}
.dust.dk{background-image:radial-gradient(circle,#061238 1.2px,transparent 1.7px);-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,0) 40%,#000 85%);mask-image:linear-gradient(180deg,rgba(0,0,0,0) 40%,#000 85%)}
.wrap{position:relative;z-index:1;max-width:480px;margin:0 auto}
.back{display:inline-block;padding:8px 14px;border:1px solid rgba(255,214,90,.55);border-radius:99px;color:#FFE38A;font-size:13px;font-weight:600;text-decoration:none;background:rgba(4,8,20,.45)}
.head{text-align:center;margin:18px 0 26px}
h1{margin:0;font-family:"Playfair Display",serif;font-size:32px;font-weight:800;color:#ffffff;text-shadow:0 2px 0 rgba(0,0,0,.35)}
.sub{margin:10px 0 0;font-size:12px;font-weight:600;letter-spacing:2.5px;text-transform:uppercase;color:#9DB8F0}
.svc{display:flex;gap:14px;align-items:center;padding:14px 16px;margin-bottom:10px;border-radius:16px;background:linear-gradient(90deg,rgba(10,26,63,.85),rgba(10,79,196,.55));border:1px solid rgba(255,214,90,.45);box-shadow:0 8px 20px rgba(0,0,0,.35),0 0 18px rgba(255,214,90,.12);font-size:15px;line-height:1.4;color:#ffffff;opacity:0;transform:translateX(-14px);animation:svcIn .5s ease-out forwards}
.svc b{flex-shrink:0;width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#FFE066,#D9A90C);color:#1B1500;display:flex;align-items:center;justify-content:center;font-size:13px}
.empty{text-align:center;color:#9DB8F0;margin-top:40px}
.footer{position:relative;z-index:1;margin-top:30px;text-align:center;font-size:11px;color:rgba(255,255,255,.7)}
@media (prefers-reduced-motion: reduce){.dust{display:none}.svc{opacity:1;transform:none;animation:none}}
`;

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

export async function onRequest(context) {
  const { env, request } = context;
  const id = String(context.params.id || "").replace(/\D/g, "").slice(0, 6);
  if (!id) return new Response("Not found", { status: 404 });

  if (!(await env.TAPREVIEW.get("pin:" + id))) {
    return Response.redirect(new URL("/activate?card=" + id, request.url).href, 302);
  }

  const info = JSON.parse((await env.TAPREVIEW.get("info:" + id)) || "{}");
  if (!info.name) return new Response("Not found", { status: 404 });

  const services = Array.isArray(info.services) ? info.services : [];

  const list = services.length
    ? services.map((s, i) => `<div class="svc" style="animation-delay:${(i * 0.06).toFixed(2)}s"><b>${i + 1}</b><span>${esc(s)}</span></div>`).join("")
    : `<p class="empty">No services added yet.</p>`;

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Services · ${esc(info.name)}</title><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body><div class="dust lt" aria-hidden="true"></div><div class="dust dk" aria-hidden="true"></div><div class="wrap">
    <a class="back" href="/r/${id}">← Back</a>
    <header class="head">
      <h1>Our Services</h1>
      <p class="sub">${esc(info.name)}</p>
    </header>
    ${list}
    <p class="footer">© 2026 Debajyoti Shaw. All rights reserved.</p>
  </div></body></html>`;

  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
