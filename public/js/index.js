    const yr = document.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();
    fetch("/api/public-stats").then((r) => r.json()).then((d) => {
      if (!d.ready) return;
      const f = (n) => n.toLocaleString("en-US");
      const set = (id, v) => { const el = document.getElementById(id); if (el && v != null) el.textContent = f(v); };
      set("s-lic", d.totalLicenses);
      set("s-food", d.foodBusinesses);
      set("s-pros", d.prospects);
    }).catch(() => {});

    // Botones "Pregúntale a Ale": abren el asistente flotante; si no cargó, siguen el enlace a /ale.
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-ale-open],[data-ale-ask]");
      if (!a || !window.Ale) return;
      e.preventDefault();
      const q = a.getAttribute("data-ale-ask");
      if (q) window.Ale.ask(q); else window.Ale.open();
    });
