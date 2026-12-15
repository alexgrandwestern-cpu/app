// Avisos por correo a Alex cuando llega una solicitud nueva (Ale, eventos, reservas, expertos).
// Usa la API HTTP de Resend (https://resend.com), sin dependencias. Si faltan RESEND_API_KEY o
// NOTIFY_EMAIL no hace nada. Nunca bloquea ni rompe la respuesta al cliente.
const KEY = process.env.RESEND_API_KEY;
const TO = (process.env.NOTIFY_EMAIL || process.env.CONTACT_EMAIL || "").split(",").map((s) => s.trim()).filter(Boolean);
const FROM = process.env.NOTIFY_FROM || "LicenciaPro <onboarding@resend.dev>";
const SITE = (process.env.PUBLIC_URL || "https://licenciapro-chicago.onrender.com").replace(/\/$/, "");

export const notifyEnabled = () => !!(KEY && TO.length);

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// fields: [[etiqueta, valor], ...]; replyTo: correo del cliente para contestar directo
export function notify(subject, fields, { replyTo, link = "/app" } = {}) {
  if (!notifyEnabled()) return;
  const rows = fields.filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#6b6259;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;color:#1d1a16">${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("");
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px">
<h2 style="color:#7a1f2b;margin:0 0 12px">${esc(subject)}</h2>
<table style="border-collapse:collapse;font-size:14px">${rows}</table>
<p style="margin:20px 0"><a href="${SITE}${link}" style="background:#7a1f2b;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">Ver en el panel</a></p>
<p style="color:#9a9088;font-size:12px">Aviso automático de LicenciaPro Chicago.</p></div>`;
  const text = fields.map(([k, v]) => `${k}: ${v ?? ""}`).join("\n") + `\n\n${SITE}${link}`;
  const body = { from: FROM, to: TO, subject, html, text };
  if (replyTo && /@/.test(replyTo)) body.reply_to = replyTo;
  fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  }).then(async (r) => { if (!r.ok) console.error("Aviso por correo falló:", r.status, (await r.text()).slice(0, 200)); })
    .catch((e) => console.error("Aviso por correo falló:", e.message));
}
