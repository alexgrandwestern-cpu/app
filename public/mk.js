// Utilidades compartidas del marketplace
window.MK = (() => {
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const money = (n) => "$" + Number(n).toLocaleString("en-US");
  const initials = (n = "") => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const stars = (r, n) => (r ? `★ ${r.toFixed(2)} <span style="color:var(--muted);font-weight:400">(${n})</span>` : `<span style="color:var(--muted);font-weight:500">Nuevo</span>`);
  const priceTxt = (s) => (s.unit === "cotizar" || s.price == null ? "Cotización gratis" : `${s.unit === "desde" ? "Desde " : ""}${money(s.price)}`);
  const CAT_ICON = { "Licencia de licor": "🍷", "Layout y merchandising": "🗺️", "Capacitación BASSET": "🎓", "Permisos y zonificación": "🏛️", "Seguro / dram shop": "🛡️", Otro: "✨" };
  const STATUS = { requested: "Solicitada", accepted: "Aceptada", declined: "Rechazada", completed: "Completada", cancelled: "Cancelada" };
  async function api(path, opts = {}) {
    const r = await fetch(path, { ...opts, headers: { "Content-Type": "application/json", ...(opts.headers || {}) } });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `Error ${r.status}`);
    return d;
  }
  const date = (s) => (s ? new Date(s).toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" }) : "");
  // El menú y el pie de página ahora los pone /site-nav.js en todas las páginas.
  function chrome() {}
  return { esc, money, initials, stars, priceTxt, CAT_ICON, STATUS, api, date, chrome };
})();
