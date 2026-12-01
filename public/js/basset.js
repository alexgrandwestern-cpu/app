// Guía BASSET: contenido en español e inglés. El idioma sigue al selector del sitio (lp_lang).
(function () {
  let lang = "es";
  try { lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lp_lang") || "es"; } catch {}
  if (lang !== "en") lang = "es";
  const L = (es, en) => (lang === "en" ? en : es);

  // Fecha límite de nacimiento para tener 21 años hoy
  const d = new Date(); d.setFullYear(d.getFullYear() - 21);
  const born = d.toLocaleDateString(lang === "en" ? "en-US" : "es-MX", { day: "numeric", month: "long", year: "numeric" });

  const QUIZ = [
    { q: L("¿Cuál es la edad mínima para comprar o consumir alcohol en Illinois?", "What is the minimum age to buy or drink alcohol in Illinois?"),
      o: ["18", "19", "21"], a: 2, w: L("21 años, sin excepción para clientes en un bar o restaurante.", "21, with no exception for customers in a bar or restaurant.") },
    { q: L("Después de empezar a trabajar sirviendo alcohol en un restaurante, ¿cuánto tiempo tienes para obtener tu BASSET?", "After you start serving alcohol at a restaurant, how long do you have to get BASSET certified?"),
      o: [L("30 días", "30 days"), L("120 días", "120 days"), L("1 año", "1 year")], a: 1, w: L("La regla estatal da 120 días desde la contratación.", "State rules allow 120 days from hire.") },
    { q: L("¿Cuánto dura el certificado BASSET?", "How long is a BASSET certificate valid?"),
      o: [L("1 año", "1 year"), L("3 años", "3 years"), L("Para siempre", "Forever")], a: 1, w: L("Vale 3 años; después tomas el curso otra vez.", "It is valid for 3 years; then you take the course again.") },
    { q: L("Un cliente muestra una licencia de Illinois en formato vertical. ¿Qué te indica?", "A customer shows a vertical Illinois license. What does that tell you?"),
      o: [L("Que es de otro estado", "It is from another state"), L("Que la persona era menor de 21 cuando se emitió", "The person was under 21 when it was issued"), L("Que es falsa", "It is fake")], a: 1,
      w: L("Illinois emite identificaciones verticales a menores de 21. Revisa la fecha de nacimiento con cuidado: la persona puede haber cumplido 21 después.", "Illinois issues vertical IDs to people under 21. Check the birth date carefully: they may have turned 21 since.") },
    { q: L("¿Cuál de estas es una señal de que el cliente ya no debe recibir más alcohol?", "Which is a sign a customer should not be served more alcohol?"),
      o: [L("Pide un vaso de agua", "Asks for a glass of water"), L("Habla arrastrando las palabras y derrama su bebida", "Slurs words and spills their drink"), L("Pide el menú", "Asks for the menu")], a: 1,
      w: L("Habla arrastrada y falta de coordinación son señales claras de intoxicación.", "Slurred speech and poor coordination are clear signs of intoxication.") },
    { q: L("¿Qué hace que baje el nivel de alcohol en la sangre?", "What lowers blood alcohol level?"),
      o: [L("Café", "Coffee"), L("Una ducha fría", "A cold shower"), L("Solo el tiempo", "Only time")], a: 2,
      w: L("El cuerpo elimina más o menos una bebida estándar por hora. El café y el agua no lo aceleran.", "The body clears about one standard drink per hour. Coffee and water do not speed it up.") },
    { q: L("¿Cuál es la mejor forma de negar el servicio?", "What is the best way to refuse service?"),
      o: [L("En voz alta, para que todos escuchen", "Loudly, so everyone hears"), L("En privado, con calma, sin juzgar, y ofreciendo agua, comida o transporte", "Privately, calmly, without judgment, offering water, food or a ride"), L("Servir una más y luego negar", "Serve one more, then refuse")], a: 1,
      w: L("Hazlo con respeto y apoyo del gerente, y anótalo en el registro de incidentes.", "Do it respectfully with your manager's support, and write it in the incident log.") },
    { q: L("Según la Ley Dram Shop de Illinois, si sirves a alguien que luego causa daños por estar intoxicado…", "Under the Illinois Dram Shop Act, if you serve someone who then causes harm while intoxicated…"),
      o: [L("Nadie es responsable excepto el cliente", "Only the customer is responsible"), L("El negocio puede ser demandado por los daños", "The business can be sued for the damages"), L("Solo hay una advertencia", "There is only a warning")], a: 1,
      w: L("El establecimiento puede tener responsabilidad civil por daños causados por la persona intoxicada.", "The establishment can be civilly liable for harm caused by the intoxicated person.") },
  ];

  const CHECK = [
    L("Decidir el tipo de curso: en el local (restaurante/bar) o para llevar (tienda de licores).", "Choose the course type: on-premise (restaurant/bar) or off-premise (liquor store)."),
    L("Elegir un proveedor con licencia en el directorio oficial de la ILCC.", "Choose a licensed provider from the official ILCC directory."),
    L("Tomar el curso (en línea o en persona, en español o inglés si el proveedor lo ofrece).", "Take the course (online or in person, in Spanish or English if the provider offers it)."),
    L("Aprobar el examen final.", "Pass the final exam."),
    L("Descargar y guardar tu certificado (copia en el celular y en papel).", "Download and keep your certificate (a copy on your phone and on paper)."),
    L("Entregar una copia a tu empleador para su archivo.", "Give a copy to your employer for their records."),
    L("Verificar tu tarjeta en la búsqueda oficial de la ILCC (puede tardar hasta 30 días en aparecer).", "Check your card in the official ILCC lookup (it can take up to 30 days to appear)."),
    L("Poner un recordatorio para renovar antes de que pasen 3 años.", "Set a reminder to renew before 3 years pass."),
  ];

  const S = (id, kicker, title, intro, body) => `<section class="bs" id="${id}"><div class="container"><span class="kicker">${kicker}</span><h2>${title}</h2>${intro ? `<p class="intro">${intro}</p>` : ""}${body}</div></section>`;

  const html = `
  <header class="page-hero bh"><div class="container">
    <span class="eyebrow">${L("Guía gratuita · Illinois y Chicago", "Free guide · Illinois & Chicago")}</span>
    <h1>${L("Tu certificado BASSET y cómo <em>servir alcohol con responsabilidad</em>", "Your BASSET certificate and how to <em>serve alcohol responsibly</em>")}</h1>
    <p class="lead">${L("BASSET (Beverage Alcohol Sellers and Servers Education and Training) es la capacitación oficial de la Comisión de Control de Licores de Illinois (ILCC) para quienes venden o sirven bebidas alcohólicas. Aquí tienes el paso a paso para obtenerlo y lo esencial para servir de forma segura y legal.", "BASSET (Beverage Alcohol Sellers and Servers Education and Training) is the Illinois Liquor Control Commission (ILCC) official training for people who sell or serve alcohol. Here is the step-by-step to get it and the essentials to serve safely and legally.")}</p>
    <div class="acts"><a class="btn btn-primary" href="#obtener" style="background:#f2cf85;color:#2a0711">${L("Cómo obtenerlo →", "How to get it →")}</a><a class="btn btn-ghost" href="#servicio">${L("Servicio responsable", "Responsible service")}</a></div>
    <div class="facts">
      <div class="fact"><b>${L("Obligatorio", "Required")}</b><span>${L("en todo Illinois para servir alcohol en el local, desde el 1 de julio de 2018", "statewide to serve alcohol on-premise, since July 1, 2018")}</span></div>
      <div class="fact"><b>120 ${L("días", "days")}</b><span>${L("desde que empiezas a trabajar para certificarte", "from your hire date to get certified")}</span></div>
      <div class="fact"><b>3 ${L("años", "years")}</b><span>${L("de vigencia; luego se renueva", "of validity; then you renew")}</span></div>
      <div class="fact"><b>21</b><span>${L("años: edad mínima para comprar y consumir", "years: minimum age to buy and drink")}</span></div>
    </div>
  </div></header>

  <nav class="toc" aria-label="${L("Secciones de la guía", "Guide sections")}"><div class="container">
    <a href="#quien">${L("¿Quién lo necesita?", "Who needs it?")}</a><a href="#obtener">${L("Cómo obtenerlo", "How to get it")}</a><a href="#lista">${L("Mi lista", "My checklist")}</a>
    <a href="#servicio">${L("Servicio responsable", "Responsible service")}</a><a href="#id">${L("Identificaciones", "Checking IDs")}</a><a href="#senales">${L("Señales", "Warning signs")}</a>
    <a href="#negar">${L("Negar el servicio", "Refusing service")}</a><a href="#ley">${L("La ley", "The law")}</a><a href="#examen">${L("Practica", "Practice quiz")}</a><a href="#faq">${L("Preguntas", "FAQ")}</a>
  </div></nav>

  ${S("quien", L("Paso 0", "Step 0"), L("¿Quién necesita el BASSET?", "Who needs BASSET?"), "", `
    <div class="grid2">
      <div class="card yes"><h3>✅ ${L("Obligatorio (consumo en el local)", "Required (on-premise)")}</h3><ul>
        <li>${L("Meseros y meseras que sirven alcohol", "Servers who serve alcohol")}</li>
        <li>${L("Bartenders", "Bartenders")}</li>
        <li>${L("Gerentes y supervisores de quienes sirven alcohol", "Managers and supervisors of people who serve alcohol")}</li>
        <li>${L("En restaurantes, bares, salones y cualquier negocio con licencia para consumo en el local", "At restaurants, bars, banquet halls and any business licensed for on-premise consumption")}</li>
      </ul></div>
      <div class="card warn"><h3>⚠️ ${L("Recomendado o exigido localmente (para llevar)", "Recommended or locally required (off-premise)")}</h3><ul>
        <li>${L("Cajeros y empleados de tiendas de licores, supermercados y gasolineras que venden alcohol cerrado", "Cashiers and staff at liquor stores, grocery stores and gas stations that sell packaged alcohol")}</li>
        <li>${L("La ley estatal no lo exige en todos los casos, pero muchas ciudades y empleadores sí. Existe un curso BASSET específico para venta para llevar.", "State law doesn't require it in every case, but many cities and employers do. There is a specific off-premise BASSET course.")}</li>
        <li>${L("Dueños: en Chicago, la guía de licencias de licor de la ciudad incluye la capacitación BASSET o TIPS entre las responsabilidades del titular.", "Owners: in Chicago, the city's liquor licensing guide lists BASSET or TIPS training among the licensee's responsibilities.")}</li>
      </ul></div>
    </div>`)}

  ${S("obtener", L("Paso a paso", "Step by step"), L("Cómo obtener tu certificado", "How to get your certificate"), L("Todo el proceso se puede hacer en un día. Lo importante es elegir un proveedor con licencia de la ILCC: un curso de otro estado o sin licencia no cuenta.", "The whole process can be done in one day. What matters is choosing an ILCC-licensed provider: a course from another state or an unlicensed one does not count."), `
    <div class="steps">
      <div class="step"><div><h3>${L("Elige el tipo de curso", "Choose the course type")}</h3><p>${L("<b>On-premise</b> si trabajas donde el cliente toma en el lugar (restaurante, bar). <b>Off-premise</b> si vendes alcohol cerrado para llevar (tienda de licores).", "<b>On-premise</b> if customers drink where you work (restaurant, bar). <b>Off-premise</b> if you sell packaged alcohol to go (liquor store).")}</p></div></div>
      <div class="step"><div><h3>${L("Busca un proveedor con licencia", "Find a licensed provider")}</h3><p>${L("Usa el <a href=\"https://ilcc.illinois.gov/divisions/education/programs/basset/basset-trainer-directory.html\" target=\"_blank\" rel=\"noopener\">directorio oficial de entrenadores BASSET de la ILCC</a>. Hay cursos en línea y en persona; varios proveedores ofrecen el curso en español.", "Use the <a href=\"https://ilcc.illinois.gov/divisions/education/programs/basset/basset-trainer-directory.html\" target=\"_blank\" rel=\"noopener\">official ILCC BASSET trainer directory</a>. There are online and in-person courses; several providers offer the course in Spanish.")}</p></div></div>
      <div class="step"><div><h3>${L("Toma el curso", "Take the course")}</h3><p>${L("Dura unas pocas horas. Cubre la ley de Illinois, cómo revisar identificaciones, cómo afecta el alcohol al cuerpo, señales de intoxicación y cómo negar el servicio. El precio lo fija cada proveedor; los cursos en línea suelen ser económicos.", "It takes a few hours. It covers Illinois law, checking IDs, how alcohol affects the body, signs of intoxication and how to refuse service. Each provider sets its own price; online courses are usually inexpensive.")}</p></div></div>
      <div class="step"><div><h3>${L("Aprueba el examen", "Pass the exam")}</h3><p>${L("Al final hay un examen. La calificación mínima y el número de intentos dependen del proveedor (muchos piden 70%). Usa la <a href=\"#examen\">práctica de esta página</a> para prepararte.", "There is an exam at the end. The passing score and number of attempts depend on the provider (many require 70%). Use the <a href=\"#examen\">practice quiz on this page</a> to prepare.")}</p></div></div>
      <div class="step"><div><h3>${L("Guarda tu certificado y entrégalo", "Save your certificate and hand it in")}</h3><p>${L("Descarga tu certificado y da una copia a tu empleador. El proveedor reporta tu certificación a la ILCC.", "Download your certificate and give a copy to your employer. The provider reports your certification to the ILCC.")}</p></div></div>
      <div class="step"><div><h3>${L("Verifica tu tarjeta oficial", "Check your official card")}</h3><p>${L("Búscate en la <a href=\"https://ilcc.illinois.gov/divisions/education/programs/basset/basset-card-lookup.html\" target=\"_blank\" rel=\"noopener\">búsqueda de tarjetas BASSET de la ILCC</a>. Puede tardar hasta 30 días en aparecer; desde ahí también puedes reimprimirla.", "Look yourself up in the <a href=\"https://ilcc.illinois.gov/divisions/education/programs/basset/basset-card-lookup.html\" target=\"_blank\" rel=\"noopener\">ILCC BASSET card lookup</a>. It can take up to 30 days to appear; you can reprint it from there too.")}</p></div></div>
      <div class="step"><div><h3>${L("Renueva cada 3 años", "Renew every 3 years")}</h3><p>${L("El certificado vence a los 3 años. Para renovar, tomas y apruebas el curso de nuevo.", "The certificate expires after 3 years. To renew, you take and pass the course again.")}</p></div></div>
    </div>`)}

  ${S("lista", L("Para imprimir o marcar", "Print or check off"), L("Mi lista para certificarme", "My certification checklist"), L("Marca cada paso. Tu avance se guarda en este navegador.", "Check off each step. Your progress is saved in this browser."), `
    <div class="progress" aria-hidden="true"><i id="bar"></i></div>
    <ul class="check">${CHECK.map((c, i) => `<li><label><input type="checkbox" data-i="${i}"><span>${c}</span></label></li>`).join("")}</ul>`)}

  ${S("servicio", L("Servicio responsable", "Responsible service"), L("Lo esencial para servir alcohol", "The essentials of serving alcohol"), L("Tu trabajo es que el cliente disfrute y llegue bien a casa. Estas son las bases que enseña el curso.", "Your job is for guests to enjoy themselves and get home safely. These are the basics the course teaches."), `
    <div class="grid2">
      <div class="card"><h3>🥃 ${L("Una bebida estándar es…", "One standard drink is…")}</h3><ul>
        <li>${L("12 oz de cerveza (~5% de alcohol)", "12 oz of beer (~5% alcohol)")}</li>
        <li>${L("5 oz de vino (~12%)", "5 oz of wine (~12%)")}</li>
        <li>${L("1.5 oz de destilado (~40%: tequila, whisky, vodka)", "1.5 oz of spirits (~40%: tequila, whiskey, vodka)")}</li>
        <li>${L("Un cóctel puede tener 2 o más bebidas estándar.", "One cocktail can contain 2 or more standard drinks.")}</li>
      </ul></div>
      <div class="card"><h3>⚖️ ${L("Qué afecta cuánto se emborracha alguien", "What affects how drunk someone gets")}</h3><ul>
        <li>${L("Peso y tamaño del cuerpo", "Body weight and size")}</li>
        <li>${L("Si comió o tiene el estómago vacío", "Whether they ate or have an empty stomach")}</li>
        <li>${L("Qué tan rápido toma", "How fast they drink")}</li>
        <li>${L("Medicamentos, cansancio y otras sustancias", "Medications, fatigue and other substances")}</li>
        <li>${L("El cuerpo elimina más o menos 1 bebida estándar por hora. Café, agua o ducha no lo aceleran.", "The body clears about 1 standard drink per hour. Coffee, water or a shower don't speed it up.")}</li>
      </ul></div>
    </div>`)}

  ${S("id", L("Antes de servir", "Before you serve"), L("Cómo revisar identificaciones", "How to check IDs"), `${L("Hoy, para poder comprar alcohol, la persona debe haber nacido el", "Today, to buy alcohol, the person must have been born on or before")} <b>${born}</b> ${L("o antes.", "")}`, `
    <div class="grid2">
      <div class="card yes"><h3>🪪 ${L("Identificaciones válidas comunes", "Common valid IDs")}</h3><ul>
        <li>${L("Licencia de conducir o identificación estatal vigente con foto", "Current driver's license or state ID with photo")}</li>
        <li>${L("Pasaporte vigente", "Current passport")}</li>
        <li>${L("Identificación militar de EE. UU.", "U.S. military ID")}</li>
        <li>${L("Sigue siempre la política de tu negocio sobre qué identificaciones aceptar.", "Always follow your business's policy on which IDs to accept.")}</li>
      </ul></div>
      <div class="card"><h3>🔍 ${L("Revisa en este orden", "Check in this order")}</h3><ul>
        <li>${L("<b>Pide</b> la identificación a todo el que parezca menor de 30–35 años (según tu política).", "<b>Ask</b> for ID from anyone who looks under 30–35 (per your policy).")}</li>
        <li>${L("<b>Tócala</b>: sácala de la cartera; busca bordes levantados, laminado raro o grosor extraño.", "<b>Touch it</b>: take it out of the wallet; feel for raised edges, odd lamination or thickness.")}</li>
        <li>${L("<b>Mira</b> la foto, la estatura y el color de ojos; compáralos con la persona.", "<b>Look</b> at the photo, height and eye color; compare to the person.")}</li>
        <li>${L("<b>Calcula</b> la edad con la fecha de nacimiento y revisa que no esté vencida.", "<b>Calculate</b> age from the birth date and make sure it isn't expired.")}</li>
        <li>${L("<b>Pregunta</b> algo de la tarjeta (signo zodiacal, código postal) si dudas.", "<b>Ask</b> something on the card (zodiac sign, ZIP code) if in doubt.")}</li>
        <li>${L("En Illinois, las tarjetas <b>verticales</b> se emiten a menores de 21: revisa la fecha con más cuidado.", "In Illinois, <b>vertical</b> cards are issued to people under 21: check the date extra carefully.")}</li>
      </ul></div>
    </div>
    <p class="note">${L("Si tienes dudas, no sirvas. Negar una venta nunca es ilegal; servir a un menor sí.", "When in doubt, don't serve. Refusing a sale is never illegal; serving a minor is.")}</p>`)}

  ${S("senales", L("Observa", "Watch"), L("Señales de intoxicación: el semáforo", "Signs of intoxication: the traffic light"), L("Observa a tus clientes durante todo el servicio, no solo al pedir. Cuenta cuántas bebidas llevan.", "Watch guests throughout service, not just when they order. Keep count of their drinks."), `
    <div class="lights">
      <div class="light"><h3><span class="dot" style="background:#2f7d4f"></span>${L("Verde: normal", "Green: normal")}</h3><p>${L("Sirve con normalidad, ofrece comida.", "Serve normally, offer food.")}</p><ul><li>${L("Relajado, conversa con normalidad", "Relaxed, talking normally")}</li><li>${L("Toma a un ritmo tranquilo", "Drinking at a calm pace")}</li></ul></div>
      <div class="light"><h3><span class="dot" style="background:#c48a1c"></span>${L("Amarillo: cuidado", "Yellow: caution")}</h3><p>${L("Baja el ritmo: ofrece agua y comida, tarda más en volver.", "Slow down: offer water and food, take longer to return.")}</p><ul><li>${L("Habla más fuerte, pierde inhibiciones", "Louder, losing inhibitions")}</li><li>${L("Toma rápido o pide dobles", "Drinking fast or ordering doubles")}</li><li>${L("Discute o hace comentarios fuera de lugar", "Argues or makes inappropriate comments")}</li></ul></div>
      <div class="light"><h3><span class="dot" style="background:#a8323f"></span>${L("Rojo: no más alcohol", "Red: no more alcohol")}</h3><p>${L("Deja de servir y avisa al gerente.", "Stop serving and tell your manager.")}</p><ul><li>${L("Habla arrastrada, olvida lo que dijo", "Slurred speech, forgets what they said")}</li><li>${L("Tropieza, derrama, no puede tomar el cambio", "Stumbles, spills, can't handle change")}</li><li>${L("Ojos vidriosos, se queda dormido", "Glassy eyes, falling asleep")}</li></ul></div>
    </div>`)}

  ${S("negar", L("Con respeto", "With respect"), L("Cómo negar el servicio", "How to refuse service"), "", `
    <div class="grid2">
      <div class="card yes"><h3>✅ ${L("Haz esto", "Do this")}</h3><ul>
        <li>${L("Habla en privado, con calma y sin juzgar: “No puedo servirte más alcohol esta noche, pero te traigo agua o algo de comer”.", "Speak privately, calmly and without judgment: “I can't serve you more alcohol tonight, but I can bring you water or something to eat.”")}</li>
        <li>${L("Culpa a la regla, no a la persona: “Es la ley y la política de la casa”.", "Blame the rule, not the person: “It's the law and house policy.”")}</li>
        <li>${L("Avisa al gerente y a tus compañeros para que nadie más le sirva.", "Tell your manager and coworkers so nobody else serves them.")}</li>
        <li>${L("Ofrece llamar un taxi o un viaje; no dejes que maneje.", "Offer to call a taxi or rideshare; don't let them drive.")}</li>
        <li>${L("Anótalo en el registro de incidentes: hora, qué viste, qué hiciste y testigos.", "Record it in the incident log: time, what you saw, what you did and witnesses.")}</li>
      </ul></div>
      <div class="card no"><h3>❌ ${L("Evita esto", "Avoid this")}</h3><ul>
        <li>${L("Discutir, gritar o avergonzar al cliente frente a otros", "Arguing, yelling or embarrassing the guest in front of others")}</li>
        <li>${L("“Una última y ya”", "“Just one last one”")}</li>
        <li>${L("Servir a un amigo del cliente sabiendo que la bebida es para él", "Serving a friend when you know the drink is for them")}</li>
        <li>${L("Servir a un menor aunque venga con sus papás", "Serving a minor even if they are with their parents")}</li>
      </ul></div>
    </div>`)}

  ${S("ley", L("Responsabilidad", "Liability"), L("Lo que dice la ley de Illinois", "What Illinois law says"), "", `
    <div class="grid2">
      <div class="card"><h3>🚫 ${L("Prohibido", "Prohibited")}</h3><ul>
        <li>${L("Vender o servir alcohol a menores de 21 años. Es un delito menor (Class A misdemeanor) para quien lo vende y puede costarle al negocio multas, suspensión o la pérdida de la licencia.", "Selling or serving alcohol to anyone under 21. It is a Class A misdemeanor for the seller and can cost the business fines, suspension or loss of its license.")}</li>
        <li>${L("Vender o servir alcohol a una persona intoxicada.", "Selling or serving alcohol to an intoxicated person.")}</li>
      </ul></div>
      <div class="card"><h3>🏛️ ${L("Ley Dram Shop", "Dram Shop Act")}</h3><ul>
        <li>${L("Si un negocio sirve alcohol a alguien que, por estar intoxicado, causa lesiones o daños, el negocio puede ser demandado.", "If a business serves alcohol to someone who, while intoxicated, causes injury or damage, the business can be sued.")}</li>
        <li>${L("Por eso los dueños necesitan seguro de responsabilidad (dram shop) y personal bien capacitado.", "That's why owners need liability (dram shop) insurance and well-trained staff.")}</li>
      </ul></div>
    </div>
    <p class="note">${L("Información orientativa, no asesoría legal. Confirma siempre los requisitos vigentes con la ILCC y con el Departamento de Asuntos Comerciales y Protección al Consumidor (BACP) de Chicago.", "General guidance, not legal advice. Always confirm current requirements with the ILCC and Chicago's Department of Business Affairs and Consumer Protection (BACP).")}</p>`)}

  ${S("examen", L("Ponte a prueba", "Test yourself"), L("Práctica antes del examen", "Practice before the exam"), L("8 preguntas tipo examen. Toca una respuesta para ver si es correcta.", "8 exam-style questions. Tap an answer to see if it's right."), `
    <div class="quiz" id="quiz">${QUIZ.map((q, i) => `<div class="q" data-q="${i}"><h3>${i + 1}. ${q.q}</h3><div class="opts">${q.o.map((o, j) => `<button type="button" class="o" data-j="${j}">${o}</button>`).join("")}</div><p class="why" hidden>${q.w}</p></div>`).join("")}</div>
    <p class="score" id="score" aria-live="polite"></p>
    <button type="button" class="btn btn-ghost btn-sm" id="reset">${L("Reiniciar práctica", "Restart quiz")}</button>`)}

  ${S("faq", L("Dudas comunes", "Common questions"), L("Preguntas frecuentes", "Frequently asked questions"), "", [
    [L("¿Sirve un curso en línea?", "Is an online course valid?"), L("Sí, siempre que el proveedor tenga licencia BASSET de la ILCC. Revisa el directorio oficial antes de pagar.", "Yes, as long as the provider holds an ILCC BASSET license. Check the official directory before paying.")],
    [L("¿Vale mi certificado TIPS o ServSafe?", "Does my TIPS or ServSafe certificate count?"), L("Solo si tomaste la versión aprobada como BASSET de Illinois. Un certificado genérico o de otro estado no cuenta como BASSET.", "Only if you took the version approved as Illinois BASSET. A generic or out-of-state certificate doesn't count as BASSET.")],
    [L("Ya tengo BASSET de otro trabajo, ¿tengo que tomarlo otra vez?", "I already have BASSET from another job; do I need to take it again?"), L("No. El certificado es tuyo y vale en todo Illinois hasta que vence a los 3 años. Solo da una copia a tu nuevo empleador.", "No. The certificate is yours and is valid statewide until it expires after 3 years. Just give a copy to your new employer.")],
    [L("Perdí mi tarjeta, ¿qué hago?", "I lost my card, what do I do?"), L("Búscate en la búsqueda de tarjetas BASSET de la ILCC y reimprímela. Si te certificaste antes de mayo de 2015 puede que no aparezcas; contacta a la ILCC.", "Look yourself up in the ILCC BASSET card lookup and reprint it. If you certified before May 2015 you may not appear; contact the ILCC.")],
    [L("¿Lo necesito para trabajar en una tienda de licores?", "Do I need it to work at a liquor store?"), L("A nivel estatal es obligatorio para servir en el local; para venta para llevar depende de tu ciudad y de tu empleador. Aun así es muy recomendable: protege tu trabajo y la licencia del negocio.", "Statewide it is required for on-premise service; for off-premise sales it depends on your city and employer. It is still highly recommended: it protects your job and the business's license.")],
    [L("Soy dueño, ¿cómo capacito a todo mi equipo?", "I'm an owner; how do I train my whole team?"), L("Puedes contratar a un entrenador BASSET con licencia para dar el curso en tu local, en español o en inglés. En nuestro marketplace encuentras expertos en capacitación BASSET.", "You can hire a licensed BASSET trainer to teach the course at your location, in Spanish or English. Our marketplace lists BASSET training experts.")],
  ].map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join(""))}

  <section class="bs" style="border:0"><div class="container">
    <div class="cta"><div><h2>${L("¿Necesitas capacitar a tu equipo?", "Need to train your team?")}</h2><p>${L("Encuentra un experto en capacitación BASSET o habla con Alex para tu licencia de licor.", "Find a BASSET training expert or talk to Alex about your liquor license.")}</p></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="/expertos?category=${encodeURIComponent("Capacitación BASSET")}">${L("Ver expertos BASSET →", "See BASSET experts →")}</a><a class="btn btn-ghost" style="color:#fff;border-color:rgba(255,255,255,.4)" href="/contacto">${L("Hablar con Alex", "Talk to Alex")}</a></div></div>
    <p class="src" style="margin-top:28px">${L("Fuentes oficiales", "Official sources")}: <a href="https://ilcc.illinois.gov/divisions/education/programs/basset.html" target="_blank" rel="noopener">ILCC — BASSET</a> · <a href="https://ilcc.illinois.gov/divisions/education/programs/basset/basset-trainer-directory.html" target="_blank" rel="noopener">${L("Directorio de entrenadores", "Trainer directory")}</a> · <a href="https://ilcc.illinois.gov/divisions/education/programs/basset/basset-card-lookup.html" target="_blank" rel="noopener">${L("Búsqueda de tarjetas", "Card lookup")}</a> · <a href="https://www.law.cornell.edu/regulations/illinois/title-77/part-3500" target="_blank" rel="noopener">Ill. Admin. Code tit. 77, pt. 3500</a> · <a href="https://www.chicago.gov/content/dam/city/depts/bacp/Liquourlicense/20211013bacpliquorlicensingguide.pdf" target="_blank" rel="noopener">${L("Guía de licencias de licor de Chicago (BACP)", "Chicago liquor licensing guide (BACP)")}</a></p>
  </div></section>`;

  const root = document.getElementById("root");
  root.setAttribute("data-noi18n", "");
  root.innerHTML = html;

  // Lista con avance guardado
  const KEY = "basset_check";
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch {}
  const boxes = [...root.querySelectorAll(".check input")];
  const bar = document.getElementById("bar");
  const upd = () => { const n = boxes.filter((b) => b.checked).length; bar.style.width = (n / boxes.length) * 100 + "%"; };
  boxes.forEach((b) => { b.checked = saved.includes(+b.dataset.i); b.addEventListener("change", () => { try { localStorage.setItem(KEY, JSON.stringify(boxes.filter((x) => x.checked).map((x) => +x.dataset.i))); } catch {} upd(); }); });
  upd();

  // Práctica
  let right = 0, done = 0;
  const score = document.getElementById("score");
  root.querySelectorAll("#quiz .q").forEach((qel) => {
    const q = QUIZ[+qel.dataset.q];
    qel.querySelectorAll("button.o").forEach((b) => b.addEventListener("click", () => {
      const j = +b.dataset.j;
      qel.querySelectorAll("button.o").forEach((x) => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add("right"); });
      if (j === q.a) right++; else b.classList.add("wrong");
      qel.querySelector(".why").hidden = false;
      if (++done === QUIZ.length) score.textContent = L(`Resultado: ${right} de ${QUIZ.length} (${Math.round((right / QUIZ.length) * 100)}%)`, `Score: ${right} of ${QUIZ.length} (${Math.round((right / QUIZ.length) * 100)}%)`) + (right / QUIZ.length >= 0.7 ? " 🎉" : "");
    }));
  });
  document.getElementById("reset").addEventListener("click", () => {
    right = 0; done = 0; score.textContent = "";
    root.querySelectorAll("#quiz button.o").forEach((x) => { x.disabled = false; x.classList.remove("right", "wrong"); });
    root.querySelectorAll("#quiz .why").forEach((w) => (w.hidden = true));
  });
})();
