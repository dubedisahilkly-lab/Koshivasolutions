const RECIPIENT = "koshivasolutions@gmail.com";
const ALLOWED_ORIGINS = new Set(["https://koshivasolutions.com", "https://www.koshivasolutions.com"]);

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Request origin not allowed." }, 403);
  if (!env.RESEND_API_KEY) return json({ error: "The enquiry service is not configured yet. Please email us directly." }, 503);

  let data;
  try { data = await request.json(); } catch { return json({ error: "Please submit a valid enquiry." }, 400); }
  // Quietly accept bot submissions without sending mail.
  if (String(data.website || "").trim()) return json({ success: true });
  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const service = String(data.service || "").trim();
  const budget = String(data.budget || "Not decided").trim();
  const details = String(data.details || "").trim();

  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160 ||
      !service || service.length > 120 || details.length < 10 || details.length > 4000) {
    return json({ error: "Please check the required fields and try again." }, 400);
  }

  const rows = [
    ["Name", name], ["Email", email], ["Requested service", service],
    ["Estimated budget", budget], ["Project details", details]
  ];
  const html = `<div style="font-family:Arial,sans-serif;color:#172033;line-height:1.6;max-width:680px">
    <h2 style="color:#5141a8">New website enquiry — Koshiva Solutions</h2>
    <p>A new project enquiry was submitted through koshivasolutions.com.</p>
    <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">
      ${rows.map(([label, value]) => `<tr><th align="left" valign="top" style="border:1px solid #ddd;background:#f6f7fb;width:180px">${escapeHtml(label)}</th><td style="border:1px solid #ddd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("")}
    </table>
  </div>`;
  const text = rows.map(([label, value]) => `${label}:\n${value}`).join("\n\n");

  const mail = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.RESEND_FROM || "Koshiva Website <website@koshivasolutions.com>",
      to: [RECIPIENT],
      reply_to: email,
      subject: `New project enquiry from ${name}`,
      html,
      text
    })
  });
  if (!mail.ok) {
    // Do not expose provider response or credentials to the browser.
    return json({ error: "We couldn't deliver your enquiry right now. Please email us directly." }, 502);
  }
  return json({ success: true });
}
