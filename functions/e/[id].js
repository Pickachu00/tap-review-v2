import {
  BTN_KEYS, BTN_LABELS, PIE, esc, isOwner, istDay, istToday,
  isSet, donut, legend, layout, htmlResponse, statHtml, barsHtml,
} from "../owner.js";

export async function onRequest(context) {
  const { env, request } = context;
  const id = String(context.params.id || "").replace(/\D/g, "").slice(0, 6);
  if (!id) return new Response("Not found", { status: 404 });

  if (!(await isOwner(request, env))) {
    return new Response(null, { status: 302, headers: { Location: "/owner" } });
  }

  const activated = await env.TAPREVIEW.get("pin:" + id);
  if (!activated) return new Response("Card not found", { status: 404 });

  const info = JSON.parse((await env.TAPREVIEW.get("info:" + id)) || "{}");

  const now = Date.now();
  const since7 = now - 7 * 86400000;
  const today = istToday();

  let scanTotal = 0, lastScan = 0, scans7 = 0;
  const clicksTotal = {}, clicks7 = {}, clicksToday = {};
  const clicksDaily = {};
  for (let i = 13; i >= 0; i--) clicksDaily[istDay(now - i * 86400000)] = 0;

  if (env.DB) {
    const s = await env.DB.prepare("SELECT COUNT(*) AS n, MAX(ts) AS last FROM scans WHERE card = ?")
      .bind(id).first();
    scanTotal = s ? s.n : 0;
    lastScan = s && s.last ? s.last : 0;

    const s7 = await env.DB.prepare("SELECT COUNT(*) AS n FROM scans WHERE card = ? AND ts >= ?")
      .bind(id, since7).first();
    scans7 = s7 ? s7.n : 0;

    const rows = await env.DB.prepare("SELECT btn, ts FROM clicks WHERE card = ?").bind(id).all();
    for (const r of rows.results) {
      clicksTotal[r.btn] = (clicksTotal[r.btn] || 0) + 1;
      if (r.ts >= since7) clicks7[r.btn] = (clicks7[r.btn] || 0) + 1;
      const k = istDay(r.ts);
      if (k === today) clicksToday[r.btn] = (clicksToday[r.btn] || 0) + 1;
      if (k in clicksDaily) clicksDaily[k]++;
    }
  }

  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  const totalClicks = sum(clicksTotal);
  const click7Total = sum(clicks7);
  const todayTotal = sum(clicksToday);
  const conv = scanTotal ? Math.round((totalClicks / scanTotal) * 100) : 0;
  const lastText = lastScan
    ? new Date(lastScan + 5.5 * 3600 * 1000).toISOString().slice(0, 16).replace("T", " ")
    : "No scans yet";

  const parts = BTN_KEYS.map((k, i) => ({ label: BTN_LABELS[k], value: clicksTotal[k] || 0, color: PIE[i] }));

  const tableRows = BTN_KEYS.map((k) => {
    const total = clicksTotal[k] || 0;
    const share = totalClicks ? Math.round((total / totalClicks) * 100) : 0;
    const note = isSet(info, k) ? "" : ` <small style="color:#8a7650">(not set)</small>`;
    return `<tr>
      <td>${esc(BTN_LABELS[k])}${note}</td>
      <td class="n">${clicksToday[k] || 0}</td>
      <td class="n">${clicks7[k] || 0}</td>
      <td class="n">${total}</td>
      <td><div class="bar-h"><i style="--w:${share}%"></i></div></td>
    </tr>`;
  }).join("");

  const first = esc(String(info.name || "?").charAt(0));
  const subLine = [info.category, info.area].filter(Boolean).map(esc).join(" · ") || "Card " + esc(id);

  const body = `
    <div class="head">
      <div class="emblem">${first}</div>
      <h1 class="h1">${esc(info.name || "Not set up yet")}</h1>
      <p class="sub" style="margin:0">${subLine}</p>
    </div>

    <div class="actions">
      <a class="btn-gold" href="/r/${esc(id)}" target="_blank" rel="noopener">Open live profile</a>
      <a class="btn-ghost" href="/owner?view=data">← All cards</a>
      <form method="POST" action="/owner" onsubmit="return confirm('Reset card ${esc(id)}? Its details and PIN will be removed.')">
        <input type="hidden" name="action" value="reset">
        <input type="hidden" name="card" value="${esc(id)}">
        <button class="btn-danger" type="submit">Reset card</button>
      </form>
    </div>

    <div class="grid">
      ${statHtml(scanTotal, "Total scans")}
      ${statHtml(scans7, "Scans · 7 days")}
      ${statHtml(totalClicks, "Button clicks")}
      ${statHtml(click7Total, "Clicks · 7 days")}
    </div>

    <div class="panel">
      <h2>Journey</h2>
      <div class="journey">
        <div class="jstep"><b data-count="${scanTotal}">${scanTotal}</b><span>Scans</span></div>
        <span class="jarrow">→</span>
        <div class="jstep"><b data-count="${totalClicks}">${totalClicks}</b><span>Clicks</span></div>
        <span class="jarrow">→</span>
        <div class="jstep"><b>${conv}%</b><span>Click rate</span></div>
      </div>
      <p class="meta" style="margin:12px 0 0;font-size:12px;color:#CDBB8A">Last scan: ${esc(lastText)} (IST)</p>
    </div>

    <div class="panel">
      <h2>Button clicks · per button</h2>
      <div class="donut-row">${donut(parts)}${legend(parts)}</div>
      <div style="overflow-x:auto;margin-top:16px">
        <table class="t">
          <tr><th>Button</th><th>Today</th><th>7 days</th><th>Total</th><th>Share</th></tr>
          ${tableRows}
        </table>
      </div>
      <p class="meta" style="margin:10px 0 0;font-size:11px;color:#8a7650">Today's count: ${todayTotal}</p>
    </div>

    <div class="panel">
      <h2>Clicks · last 14 days</h2>
      ${barsHtml(Object.entries(clicksDaily))}
    </div>`;

  return htmlResponse(layout("data", "Card " + id, body));
}
