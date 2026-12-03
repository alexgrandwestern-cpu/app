// Navegación única de Alex Solutions, Inc.
// Un solo menú (arriba) y un solo pie de página para todas las páginas.
// Uso: <script src="/site-nav.js"></script> como primer elemento del <body>.
//   data-dark="auto"  → el menú sigue el tema claro/oscuro de la página (guía de layout).
//   data-mode="app"   → dentro del panel privado: agrega un menú "Sitio" en la barra del panel.
//   data-footer="off" → no agrega el pie de página.
(function () {
  const me = document.currentScript;
  const opt = (k) => (me && me.dataset[k]) || "";
  const path = location.pathname.replace(/\/+$/, "") || "/";

  // Fuente única de verdad del menú. Para agregar o quitar una sección, edita solo esta lista.
  const MAIN = [
    { href: "/", label: "Inicio", match: (p) => p === "/" },
    { href: "/#servicio", label: "Licencias de licor", match: () => false },
    { href: "/asesoria-layout", label: "Layout de tiendas", match: (p) => p.startsWith("/asesoria-layout") },
    { href: "/basset", label: "Guía BASSET", match: (p) => p.startsWith("/basset") },
    { href: "/eventos", label: "Eventos", match: (p) => p.startsWith("/eventos") || p.startsWith("/evento/") },
    { href: "/expertos", label: "Expertos", match: (p) => /^\/(expertos|experto\/|experto-panel\/|reserva\/|unete)/.test(p) },
    { href: "/contacto", label: "Contacto", match: (p) => p.startsWith("/contacto") || p.startsWith("/qr") },
  ];
  const MORE = [
    { href: "/ale", label: "Pregúntale a Ale" },
    { href: "/unete", label: "Ofrece tus servicios" },
    { href: "/qr", label: "Abrir en el teléfono" },
    { href: "/privacidad", label: "Privacidad" },
    { href: "/terminos", label: "Términos" },
  ];

  const css = `
  :root{--sn-h:64px}
  html{scroll-padding-top:calc(var(--sn-h) + 52px)}
  .sn{--sn-bg:rgba(251,248,243,.9);--sn-ink:#1d1a16;--sn-muted:#6b6359;--sn-line:#e7dfd2;--sn-brand:#7a1f2b;--sn-soft:#f6e9e3;--sn-gold:#c8942f;
    position:sticky;top:0;z-index:1000;background:var(--sn-bg);backdrop-filter:saturate(1.4) blur(10px);-webkit-backdrop-filter:saturate(1.4) blur(10px);
    border-bottom:1px solid var(--sn-line);font:500 15px/1.2 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--sn-ink)}
  .sn *{box-sizing:border-box}
  .sn a{text-decoration:none}
  .sn-in{max-width:1200px;margin:0 auto;padding:0 16px;height:var(--sn-h);display:flex;align-items:center;gap:18px}
  .sn-logo{display:flex;align-items:center;gap:10px;font:700 18px Fraunces,Georgia,serif;color:var(--sn-ink);white-space:nowrap;margin-right:auto}
  .sn-mark{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,var(--sn-brand),var(--sn-gold));display:grid;place-items:center;color:#fff;font-size:18px}
  .sn-links{display:flex;align-items:center;gap:4px}
  .sn-links a{color:var(--sn-muted);padding:8px 11px;border-radius:999px;white-space:nowrap}
  .sn-links a:hover{color:var(--sn-ink);background:var(--sn-soft)}
  .sn-links a[aria-current="page"]{color:var(--sn-brand);background:var(--sn-soft);font-weight:600}
  .sn-cta{display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border-radius:999px;background:var(--sn-brand);color:#fff!important;font-weight:600;white-space:nowrap}
  .sn-cta:hover{filter:brightness(1.1)}
  .sn-burger{display:none;width:42px;height:42px;border-radius:12px;border:1px solid var(--sn-line);background:transparent;color:var(--sn-ink);cursor:pointer;place-items:center}
  .sn-menu{display:none}
  @media (max-width:1120px){
    .sn-links,.sn-in>.sn-cta{display:none}
    .sn-burger{display:grid}
    .sn.open .sn-menu{display:block;border-top:1px solid var(--sn-line);padding:8px 16px 18px;max-height:calc(100vh - var(--sn-h));overflow:auto}
    .sn-menu a{display:block;padding:13px 12px;border-radius:12px;color:var(--sn-ink);font-size:16px}
    .sn-menu a[aria-current="page"]{background:var(--sn-soft);color:var(--sn-brand);font-weight:600}
    .sn-menu hr{border:0;border-top:1px solid var(--sn-line);margin:8px 0}
    .sn-menu .sn-sub{color:var(--sn-muted);font-size:15px;padding:10px 12px}
    .sn-menu .sn-cta{display:flex;justify-content:center;margin-top:10px;padding:13px}
  }
  .sn-dark{--sn-bg:rgba(23,16,15,.9);--sn-ink:#f2e8e2;--sn-muted:#b5a39e;--sn-line:#3d2e2b;--sn-brand:#e07c93;--sn-soft:#3d1f27}
  .sn-dark .sn-cta{color:#230c12!important}
  /* Pie de página */
  .snf{border-top:1px solid #e7dfd2;background:#f4eee5;color:#6b6359;font:14px/1.6 Inter,system-ui,sans-serif;padding:40px 0 70px;margin-top:40px}
  .snf-in{max-width:1200px;margin:0 auto;padding:0 16px;display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:28px}
  .snf b.t{display:block;color:#1d1a16;font-weight:600;margin-bottom:8px}
  .snf a{display:block;color:#6b6359;text-decoration:none;padding:3px 0}
  .snf a:hover{color:#7a1f2b}
  .snf .brand{font:700 18px Fraunces,Georgia,serif;color:#1d1a16}
  .snf .legal{grid-column:1/-1;border-top:1px solid #e7dfd2;padding-top:16px;font-size:13px}
  @media (max-width:760px){.snf-in{grid-template-columns:1fr 1fr}.snf-in>div:first-child{grid-column:1/-1}}
  .snf-dark{background:#1b1312;border-color:#3d2e2b;color:#b5a39e}
  .snf-dark b.t,.snf-dark .brand{color:#f2e8e2}.snf-dark a{color:#b5a39e}.snf-dark .legal{border-color:#3d2e2b}
  /* Menú "Sitio" dentro del panel */
  .sn-site{position:relative}
  .sn-site>button{display:inline-flex;align-items:center;gap:6px}
  .sn-drop{position:absolute;right:0;top:calc(100% + 8px);min-width:240px;background:#fff;border:1px solid #e7dfd2;border-radius:14px;box-shadow:0 16px 40px rgba(0,0,0,.15);padding:8px;z-index:1000;display:none;font:500 14px Inter,system-ui,sans-serif}
  .sn-site.open .sn-drop{display:block}
  .sn-drop a{display:block;padding:9px 12px;border-radius:10px;color:#1d1a16;text-decoration:none}
  .sn-drop a:hover{background:#f6e9e3;color:#7a1f2b}
  .sn-drop hr{border:0;border-top:1px solid #e7dfd2;margin:6px 0}
  @media print{.sn,.snf{display:none}}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const cur = (it) => (it.match ? it.match(path) : path === it.href) ? ' aria-current="page"' : "";
  const link = (it) => `<a href="${it.href}"${cur(it)}>${it.label}</a>`;

  // ---------- Panel privado: menú "Sitio" en la barra superior ----------
  if (opt("mode") === "app") {
    const host = document.querySelector(".top-actions");
    if (!host) return;
    const wrap = document.createElement("div");
    wrap.className = "sn-site";
    wrap.innerHTML = `<button type="button" class="btn btn-ghost btn-sm" aria-haspopup="true" aria-expanded="false">🧭 <span class="hide-sm">Sitio</span> ▾</button>
      <div class="sn-drop" role="menu">${MAIN.map(link).join("")}<hr>${MORE.map(link).join("")}</div>`;
    host.insertBefore(wrap, host.firstElementChild ? host.firstElementChild.nextSibling : null);
    const b = wrap.querySelector("button");
    b.addEventListener("click", (e) => { e.stopPropagation(); const o = wrap.classList.toggle("open"); b.setAttribute("aria-expanded", String(o)); });
    document.addEventListener("click", () => { wrap.classList.remove("open"); b.setAttribute("aria-expanded", "false"); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") wrap.classList.remove("open"); });
    return;
  }

  // ---------- Menú superior del sitio público ----------
  const header = document.createElement("header");
  header.className = "sn";
  header.innerHTML = `
    <div class="sn-in">
      <a href="/" class="sn-logo" aria-label="Alex Solutions, Inc — Inicio"><span class="sn-mark">🍷</span><span>Alex Solutions, Inc</span></a>
      <nav class="sn-links" aria-label="Menú principal">${MAIN.map(link).join("")}</nav>
      <a href="/login" class="sn-cta" data-sn-auth>Entrar</a>
      <button type="button" class="sn-burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="sn-menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
    <nav class="sn-menu" id="sn-menu" aria-label="Menú">
      ${MAIN.map(link).join("")}<hr>${MORE.map((it) => link(it).replace("<a ", '<a class="sn-sub" ')).join("")}
      <a href="/login" class="sn-cta" data-sn-auth>Entrar</a>
    </nav>`;
  document.body.insertBefore(header, document.body.firstChild);

  const burger = header.querySelector(".sn-burger");
  burger.addEventListener("click", () => {
    const o = header.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(o));
    burger.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú");
  });
  header.querySelectorAll(".sn-menu a").forEach((a) => a.addEventListener("click", () => header.classList.remove("open")));
  addEventListener("resize", () => { if (innerWidth > 1120) header.classList.remove("open"); });

  // Tema oscuro (solo en páginas que lo soportan)
  const dark = opt("dark") === "auto";
  const isDark = () => {
    const t = document.documentElement.dataset.theme;
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  };
  const applyTheme = () => { const d = dark && isDark(); header.classList.toggle("sn-dark", d); footer && footer.classList.toggle("snf-dark", d); };

  // Si hay sesión iniciada, "Entrar" se convierte en "Mi panel"
  fetch("/session", { credentials: "same-origin" }).then((r) => r.json()).then((d) => {
    if (!d || !d.auth) return;
    header.querySelectorAll("[data-sn-auth]").forEach((a) => { a.href = "/app"; a.textContent = "Mi panel →"; });
  }).catch(() => {});

  // ---------- Pie de página ----------
  let footer = null;
  function addFooter() {
    if (opt("footer") === "off") return;
    footer = document.createElement("footer");
    footer.className = "snf";
    const y = new Date().getFullYear();
    footer.innerHTML = `
      <div class="snf-in">
        <div><div class="brand">🍷 Alex Solutions, Inc</div><p style="margin:8px 0 0">Licencias de licor, layout de tiendas, eventos y expertos para restaurantes y tiendas de Chicago.</p></div>
        <div><b class="t">Servicios</b><a href="/#servicio">Licencias de licor</a><a href="/asesoria-layout">Layout de tiendas</a><a href="/basset">Guía BASSET</a><a href="/eventos">Eventos</a><a href="/expertos">Expertos</a></div>
        <div><b class="t">Para expertos</b><a href="/expertos">Buscar expertos</a><a href="/unete">Ofrece tus servicios</a><a href="/login">Mi panel</a></div>
        <div><b class="t">Empresa</b><a href="/ale">Pregúntale a Ale</a><a href="/contacto">Contacto</a><a href="/qr">Abrir en el teléfono</a><a href="/privacidad">Privacidad</a><a href="/terminos">Términos</a></div>
        <div class="legal"><span>© ${y} Alex Solutions, Inc</span> · <span>Chicago</span> · <span>Alex Zavala</span></div>
      </div>`;
    document.body.appendChild(footer);
    applyTheme();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addFooter); else addFooter();

  // Ale, la asistente virtual, flotando en todas las páginas públicas (en /ale va dentro de la página)
  if (opt("ale") !== "off") { const a = document.createElement("script"); a.src = "/ale-widget.js"; a.defer = true; document.body.appendChild(a); }

  applyTheme();
  if (dark) {
    new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applyTheme);
  }
})();
