// Ale: asistente virtual flotante de Alex Solutions, Inc.
// - Botón flotante en todas las páginas públicas (lo carga /site-nav.js).
// - En /ale se muestra completo dentro de la página (#ale-root).
// La conversación se guarda en la pestaña (sessionStorage) para seguirla al navegar entre páginas.
(function () {
  if (window.__ale) return; window.__ale = true;
  if (document.readyState === "loading") return document.addEventListener("DOMContentLoaded", start);
  start();
  function start() {
  let lang = "es";
  try { lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lp_lang") || "es"; } catch {}
  if (lang !== "en") lang = "es";
  const L = (es, en) => (lang === "en" ? en : es);
  const KEY = "ale_chat_v1";
  const inline = document.getElementById("ale-root");

  const HELLO = L(
    "¡Hola! Soy **Ale** 🍷, la asistente de Alex Solutions. Te ayudo con licencias de licor, el certificado BASSET, el layout de tu tienda, el bar de tu evento o a encontrar un experto. ¿Qué se te antoja resolver hoy?",
    "Hi! I'm **Ale** 🍷, Alex Solutions' assistant. I can help with liquor licenses, BASSET certification, your store layout, your event bar or finding an expert. What can I help you pour… I mean, solve today?"
  );
  const START = [
    L("¿Cómo saco mi licencia de licor?", "How do I get a liquor license?"),
    L("¿Qué es el BASSET y cómo lo obtengo?", "What is BASSET and how do I get it?"),
    L("Quiero bar para mi evento", "I want a bar for my event"),
    L("¿Cómo acomodo mi tienda para vender más?", "How should I lay out my store to sell more?"),
  ];

  let chat = [];
  try { chat = JSON.parse(sessionStorage.getItem(KEY) || "[]"); } catch {}
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(chat.slice(-30))); } catch {} };

  const css = `
  .ale{--a-brand:#7a1f2b;--a-brand2:#a8323f;--a-gold:#f2cf85;--a-ink:#1d1a16;--a-muted:#6b6359;--a-line:#e7dfd2;--a-bg:#fbf8f3;--a-surface:#fff;font:15px/1.5 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--a-ink)}
  .ale *{box-sizing:border-box}
  .ale-fab{position:fixed;right:16px;bottom:16px;z-index:9998;display:flex;align-items:center;gap:10px;border:0;border-radius:999px;padding:8px 18px 8px 8px;background:linear-gradient(135deg,var(--a-brand),var(--a-brand2));color:#fff;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 12px 30px rgba(122,31,43,.4)}
  .ale-fab:hover{transform:translateY(-2px)}
  .ale-av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--a-gold),#c8942f);color:#2a0711;display:grid;place-items:center;font:700 17px Fraunces,Georgia,serif;flex:none}
  .ale-fab .dot{position:absolute;top:6px;left:36px;width:10px;height:10px;border-radius:50%;background:#3cc46b;border:2px solid #fff}
  .ale-panel{position:fixed;right:16px;bottom:16px;z-index:9999;width:min(400px,calc(100vw - 32px));height:min(620px,calc(100vh - 96px));background:var(--a-surface);border:1px solid var(--a-line);border-radius:22px;box-shadow:0 24px 70px rgba(0,0,0,.25);display:none;flex-direction:column;overflow:hidden}
  .ale.open .ale-panel{display:flex}.ale.open .ale-fab{display:none}
  .ale-inline .ale-panel{position:static;display:flex;width:100%;height:min(680px,calc(100vh - 160px));min-height:480px;box-shadow:0 1px 2px rgba(30,20,10,.06),0 8px 24px rgba(30,20,10,.06)}
  .ale-head{display:flex;align-items:center;gap:12px;padding:14px 16px;background:linear-gradient(135deg,#3c0e16,var(--a-brand));color:#fff}
  .ale-head b{display:block;font:700 17px Fraunces,Georgia,serif}.ale-head small{opacity:.85;font-size:12px}
  .ale-head .x{margin-left:auto;display:flex;gap:6px}
  .ale-head button{background:rgba(255,255,255,.14);border:0;color:#fff;width:34px;height:34px;border-radius:10px;cursor:pointer;font-size:15px}
  .ale-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:var(--a-bg)}
  .ale-m{max-width:88%;padding:10px 14px;border-radius:16px;white-space:normal;word-wrap:break-word}
  .ale-m p{margin:0 0 6px}.ale-m p:last-child{margin:0}.ale-m ul{margin:4px 0;padding-left:18px}
  .ale-m.bot{background:var(--a-surface);border:1px solid var(--a-line);border-bottom-left-radius:4px;align-self:flex-start}
  .ale-m.me{background:var(--a-brand);color:#fff;border-bottom-right-radius:4px;align-self:flex-end}
  .ale-links{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .ale-links a{display:inline-block;padding:6px 12px;border-radius:999px;background:var(--a-brand);color:#fff;text-decoration:none;font-weight:600;font-size:13px}
  .ale-links a:hover{background:var(--a-brand2)}
  .ale-chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start}
  .ale-chips button{border:1px solid var(--a-line);background:var(--a-surface);color:var(--a-ink);border-radius:999px;padding:6px 12px;font:500 13px Inter,system-ui,sans-serif;cursor:pointer;text-align:left}
  .ale-chips button:hover{border-color:var(--a-brand);color:var(--a-brand)}
  .ale-typing{color:var(--a-muted);font-style:italic}
  .ale-form{display:flex;gap:8px;padding:12px;border-top:1px solid var(--a-line);background:var(--a-surface)}
  .ale-form input{flex:1;border:1px solid var(--a-line);border-radius:999px;padding:11px 14px;font:15px Inter,system-ui,sans-serif;color:var(--a-ink);background:var(--a-bg);min-width:0}
  .ale-form button{border:0;border-radius:999px;padding:0 16px;background:var(--a-brand);color:#fff;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}
  .ale-cta{display:flex;justify-content:center;padding:0 12px 10px;background:var(--a-surface)}
  .ale-cta button{border:0;background:none;color:var(--a-brand);font:600 13px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:underline}
  .ale-lead{background:var(--a-surface);border:1px solid var(--a-line);border-radius:16px;padding:12px;display:grid;gap:8px;align-self:stretch}
  .ale-lead input,.ale-lead select,.ale-lead textarea{width:100%;border:1px solid var(--a-line);border-radius:10px;padding:9px 11px;font:14px Inter,system-ui,sans-serif;color:var(--a-ink);background:var(--a-bg)}
  .ale-lead button{border:0;border-radius:999px;padding:10px;background:var(--a-brand);color:#fff;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}
  .ale-lead small{color:var(--a-muted)}
  @media (max-width:520px){.ale-fab span.t{display:none}.ale-fab{padding:8px}.ale-panel{right:8px;bottom:8px;width:calc(100vw - 16px);height:calc(100vh - 80px)}}
  @media print{.ale{display:none}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function md(t) {
    const lines = esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>").split("\n");
    let html = "", ul = false;
    for (const ln of lines) {
      const m = ln.match(/^\s*(?:[-•]|\d+\.)\s+(.*)/);
      if (m) { if (!ul) { html += "<ul>"; ul = true; } html += `<li>${m[1]}</li>`; continue; }
      if (ul) { html += "</ul>"; ul = false; }
      if (ln.trim()) html += `<p>${ln}</p>`;
    }
    return html + (ul ? "</ul>" : "");
  }
  const safeUrl = (u) => (typeof u === "string" && u.startsWith("/") && !u.startsWith("//") ? u : "/contacto");

  const root = document.createElement("div");
  root.className = "ale" + (inline ? " ale-inline open" : "");
  root.setAttribute("data-noi18n", "");
  root.innerHTML = `
    ${inline ? "" : `<button class="ale-fab" type="button" aria-label="${L("Abrir chat con Ale", "Open chat with Ale")}"><span class="ale-av">A</span><span class="dot"></span><span class="t">${L("Pregúntale a Ale", "Ask Ale")}</span></button>`}
    <section class="ale-panel" role="dialog" aria-label="${L("Chat con Ale", "Chat with Ale")}">
      <div class="ale-head"><span class="ale-av">A</span><div><b>Ale</b><small>${L("Asistente de Alex Solutions · responde al instante", "Alex Solutions assistant · instant answers")}</small></div>
        <div class="x"><button type="button" class="ale-new" title="${L("Nueva conversación", "New chat")}" aria-label="${L("Nueva conversación", "New chat")}">↺</button>${inline ? "" : `<button type="button" class="ale-close" aria-label="${L("Cerrar", "Close")}">✕</button>`}</div></div>
      <div class="ale-msgs" aria-live="polite"></div>
      <div class="ale-cta"><button type="button" class="ale-lead-btn">📞 ${L("Quiero que Alex me contacte", "I want Alex to contact me")}</button></div>
      <form class="ale-form"><input type="text" maxlength="600" placeholder="${L("Escribe tu pregunta…", "Type your question…")}" aria-label="${L("Tu pregunta", "Your question")}" /><button type="submit">${L("Enviar", "Send")}</button></form>
    </section>`;
  (inline || document.body).appendChild(root);

  const msgs = root.querySelector(".ale-msgs");
  const input = root.querySelector(".ale-form input");
  const scroll = () => { msgs.scrollTop = msgs.scrollHeight; };

  function bubble(role, text, extra) {
    const d = document.createElement("div");
    d.className = "ale-m " + (role === "user" ? "me" : "bot");
    d.innerHTML = role === "user" ? esc(text) : md(text);
    if (extra?.enlaces?.length) d.insertAdjacentHTML("beforeend", `<div class="ale-links">${extra.enlaces.map((l) => `<a href="${esc(safeUrl(l.url))}">${esc(l.texto)} →</a>`).join("")}</div>`);
    msgs.appendChild(d); scroll(); return d;
  }
  function chips(list) {
    msgs.querySelectorAll(".ale-chips").forEach((c) => c.remove());
    if (!list?.length) return;
    const c = document.createElement("div"); c.className = "ale-chips";
    list.forEach((q) => { const b = document.createElement("button"); b.type = "button"; b.textContent = q; b.addEventListener("click", () => send(q)); c.appendChild(b); });
    msgs.appendChild(c); scroll();
  }
  function render() {
    msgs.innerHTML = "";
    bubble("assistant", HELLO);
    chat.forEach((m) => bubble(m.role, m.content, m.extra));
    const last = chat[chat.length - 1];
    chips(last?.extra?.sugerencias?.length ? last.extra.sugerencias : chat.length ? [] : START);
  }

  let busy = false;
  async function send(q) {
    q = String(q || "").trim(); if (!q || busy) return;
    busy = true; chips([]);
    chat.push({ role: "user", content: q }); bubble("user", q); save();
    const t = bubble("assistant", L("Ale está escribiendo…", "Ale is typing…")); t.classList.add("ale-typing");
    let d;
    try {
      const r = await fetch("/api/ale/pregunta", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: chat.map(({ role, content }) => ({ role, content })), lang, page: location.pathname + location.hash }) });
      d = await r.json();
      if (!d.respuesta) d = { respuesta: d.answer || d.error || L("Ups, se me cayó la copa. Intenta otra vez.", "Oops, I dropped my glass. Try again."), enlaces: [], sugerencias: [] };
    } catch { d = { respuesta: L("No tengo conexión en este momento. Intenta de nuevo o escríbele a Alex.", "I can't connect right now. Try again or message Alex."), enlaces: [{ texto: L("Contacto", "Contact"), url: "/contacto" }], sugerencias: [] }; }
    t.remove();
    const extra = { enlaces: d.enlaces || [], sugerencias: d.sugerencias || [] };
    chat.push({ role: "assistant", content: d.respuesta, extra }); save();
    bubble("assistant", d.respuesta, extra); chips(extra.sugerencias);
    busy = false; input.focus();
  }

  function leadForm() {
    if (msgs.querySelector(".ale-lead")) return;
    const f = document.createElement("form"); f.className = "ale-lead";
    f.innerHTML = `<b>${L("¡Perfecto! Alex te contacta personalmente.", "Great! Alex will contact you personally.")}</b>
      <input name="nombre" required maxlength="80" placeholder="${L("Tu nombre", "Your name")}" autocomplete="name">
      <input name="contacto" required maxlength="120" placeholder="${L("Teléfono o correo", "Phone or email")}" autocomplete="tel">
      <select name="servicio"><option value="licencia_licor">${L("Licencia de licor", "Liquor license")}</option><option value="basset">BASSET</option><option value="layout">${L("Layout de tienda", "Store layout")}</option><option value="eventos">${L("Bar para evento", "Event bar")}</option><option value="expertos">${L("Expertos", "Experts")}</option><option value="otro">${L("Otro", "Other")}</option></select>
      <input name="negocio" maxlength="120" placeholder="${L("Negocio o tipo de evento (opcional)", "Business or event type (optional)")}">
      <textarea name="detalle" rows="2" maxlength="600" placeholder="${L("¿Qué necesitas? (opcional)", "What do you need? (optional)")}"></textarea>
      <button type="submit">${L("Enviar mis datos", "Send my info")}</button>
      <small>${L("Solo los usa Alex para contactarte.", "Only used by Alex to contact you.")} <a href="/privacidad">${L("Privacidad", "Privacy")}</a></small>`;
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(f)); body.lang = lang; body.page = location.pathname;
      const b = f.querySelector("button"); b.disabled = true;
      try {
        const r = await fetch("/api/ale/interesado", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.error || "Error");
        f.remove();
        const msg = L(`¡Listo, ${body.nombre}! 🥂 Alex ya tiene tus datos y te contacta pronto. Mientras, ¿te ayudo con algo más?`, `Done, ${body.nombre}! 🥂 Alex has your info and will reach out soon. Anything else I can help with?`);
        chat.push({ role: "assistant", content: msg }); save(); bubble("assistant", msg);
      } catch (err) { b.disabled = false; alert(err.message); }
    });
    msgs.appendChild(f); scroll(); f.querySelector("input").focus();
  }

  root.querySelector(".ale-form").addEventListener("submit", (e) => { e.preventDefault(); const v = input.value; input.value = ""; send(v); });
  root.querySelector(".ale-lead-btn").addEventListener("click", leadForm);
  root.querySelector(".ale-new").addEventListener("click", () => { chat = []; save(); render(); });
  if (!inline) {
    const open = (o) => { root.classList.toggle("open", o); try { sessionStorage.setItem("ale_open", o ? "1" : ""); } catch {} if (o) { scroll(); input.focus(); } };
    root.querySelector(".ale-fab").addEventListener("click", () => open(true));
    root.querySelector(".ale-close").addEventListener("click", () => open(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
    let wasOpen = false; try { wasOpen = sessionStorage.getItem("ale_open") === "1"; } catch {}
    if (wasOpen && innerWidth > 700) root.classList.add("open");
  }
  render();
  window.Ale = { open: () => root.classList.add("open"), ask: (q) => { root.classList.add("open"); send(q); } };
}
})();
