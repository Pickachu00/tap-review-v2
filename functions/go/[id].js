const ALLOWED = ["google", "wa", "ig", "fb", "loc", "menu", "services"];

const isHttps = (u) => typeof u === "string" && /^https:\/\/\S+$/.test(u);

async function logClick(env, card, btn, request) {
  try {
    if (!env.DB) return;
    const country = request.cf && request.cf.country ? request.cf.country : null;
    await env.DB.prepare("INSERT INTO clicks (card, btn, ts, country) VALUES (?, ?, ?, ?)")
      .bind(card, btn, Date.now(), country)
      .run();
  } catch (e) {
    // ignore logging failures
  }
}

export async function onRequest(context) {
  const { env, request } = context;
  const url = new URL(request.url);
  const id = String(context.params.id || "").replace(/\D/g, "").slice(0, 6);
  const b = url.searchParams.get("b") || "";
  const noRedirect = url.searchParams.get("n") === "1";

  if (!id || !ALLOWED.includes(b)) {
    return new Response("Not found", { status: 404 });
  }

  const info = JSON.parse((await env.TAPREVIEW.get("info:" + id)) || "{}");
  if (!info.name) return new Response("Not found", { status: 404 });

  const logging = logClick(env, id, b, request);
  context.waitUntil ? context.waitUntil(logging) : await logging;

  // Menu and services open on their own page, so just count and stop
  if (noRedirect || b === "menu" || b === "services") {
    return new Response(null, { status: 204 });
  }

  let target = "";
  if (b === "google") target = info.google;
  if (b === "ig") target = info.instagram;
  if (b === "fb") target = info.facebook;
  if (b === "loc") target = info.mapsLink;
  if (b === "wa") {
    const num = info.whatsapp
      ? (info.whatsapp.length === 10 ? "91" + info.whatsapp : info.whatsapp)
      : "";
    target = num ? "https://wa.me/" + num : "";
  }

  if (!isHttps(target)) return new Response("Not found", { status: 404 });
  return Response.redirect(target, 302);
}
