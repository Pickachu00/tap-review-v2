const CSS = `
*{box-sizing:border-box}
body{margin:0;min-height:100vh;padding:26px 18px 40px;color:#FFF3C2;font-family:Montserrat,sans-serif;background:linear-gradient(180deg,#140D00 0%,#2B1D00 45%,#3D2A03 100%) fixed}
.wrap{max-width:480px;margin:0 auto}
.back{display:inline-block;padding:8px 14px;border:1px solid rgba(247,213,78,.6);border-radius:99px;color:#F7D54E;font-size:13px;font-weight:600;text-decoration:none;background:rgba(20,13,0,.5)}
.head{text-align:center;margin:18px 0 26px}
.orn{color:#C9A227;letter-spacing:10px;font-size:14px}
h1{margin:10px 0 0;font-family:"Playfair Display",serif;font-size:34px;font-weight:800;color:#FFE38A;text-shadow:0 0 18px rgba(247,213,78,.35)}
.sub{margin:8px 0 0;font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#D9C27A}
.grp{margin-bottom:26px}
.grp h2{display:flex;align-items:center;gap:12px;margin:0 0 12px;font-family:"Playfair Display",serif;font-size:22px;font-weight:700;color:#F7D54E}
.grp h2::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,#C9A227,transparent)}
.item{padding:8px 0 12px;border-bottom:1px dashed rgba(201,162,39,.4);opacity:0;transform:translateY(8px);animation:in .45s ease-out forwards}
.row{display:flex;align-items:baseline;gap:8px;font-size:15px;color:#FFF3C2}
.name{font-weight:600}
.dots{flex:1;min-width:14px;border-bottom:1px dotted #C9A227;transform:translateY(-4px)}
.price{font-weight:700;color:#F7D54E}
.desc{margin:4px 0 0;font-size:12.5px;font-style:italic;line-height:1.45;color:#D9C27A}
.empty{text-align:center;color:#D9C27A;margin-top:40px}
.footer{margin-top:30px;text-align:center;font-size:11px;color:rgba(255,243,194,.6)}
@keyframes in{to{opacity:1;transform:none}}
@media (prefers-reduced-motion: reduce){.item{opacity:1;transform:none;animation:none}}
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
  const groupsHtml = groups.map((g) => `
    <section class="grp">
      <h2>${esc(g.cat || "Menu")}</h2>
      ${g.items.map((it) => {
        const delay = (idx++ * 0.04).toFixed(2);
        return `<div class="item" style="animation-delay:${delay}s">
          <div class="row"><span class="name">${esc(it.name)}</span><span class="dots"></span>${it.price ? `<span class="price">${esc(it.price)}</span>` : ""}</div>
          ${it.desc ? `<p class="desc">${esc(it.desc)}</p>` : ""}
        </div>`;
      }).join("")}
    </section>`).join("");

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Menu · ${esc(info.name)}</title><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body><div class="wrap">
    <a class="back" href="/r/${id}">← Back</a>
    <header class="head">
      <div class="orn">✦ ✦ ✦</div>
      <h1>Our Menu</h1>
      <p class="sub">${esc(info.name)}</p>
    </header>
    ${groupsHtml || `<p class="empty">No menu added yet.</p>`}
    <p class="footer">© 2026 Debajyoti Shaw. All rights reserved.</p>
  </div></body></html>`;

  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
