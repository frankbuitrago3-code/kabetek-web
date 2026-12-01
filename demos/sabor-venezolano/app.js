/* Sabor Venezolano · carta digital (demo de Kabetek). */
{
  const TASA = 100; // Bs por $ (de ejemplo)
  const HORARIO = { dias: [1, 2, 3, 4, 5, 6], abre: 11, cierra: 16 };
  const MENU_DIA = { precio: 6, incluye: "Sopa + seco con contornos + jugo natural", hoy: ["Mondongo", "Pollo guisado", "Arroz, caraotas y tajadas", "Jugo de parchita"] };

  const SECCIONES = [
    { id: "criollos", titulo: "Platos criollos", foto: "pabellon", items: [
      { n: "Pabellón criollo", d: "Carne mechada, caraotas negras, arroz blanco, tajadas y queso rallado.", p: 7.5, foto: "pabellon" },
      { n: "Pabellón a caballo", d: "Nuestro pabellón con un huevo frito encima.", p: 8.5, foto: "pabellon" },
      { n: "Carne en vara", d: "Punta trasera a la brasa con yuca, queso de mano y guasacaca.", p: 9, foto: "carne-en-vara" },
      { n: "Asado negro", d: "Con arroz blanco, tajadas y ensalada.", p: 8.5 },
      { n: "Pollo guisado", d: "Con arroz, caraotas y ensalada rallada.", p: 6.5 },
    ] },
    { id: "arepas", titulo: "Arepas y cachapas", foto: "arepas", items: [
      { n: "Reina pepiada", d: "Pollo, aguacate y mayonesa.", p: 3.5, foto: "arepas" },
      { n: "Carne mechada", d: "Con queso amarillo rallado.", p: 3.5, foto: "arepas" },
      { n: "Dominó", d: "Caraotas negras y queso blanco rallado.", p: 3, foto: "arepas" },
      { n: "Pelúa", d: "Carne mechada con mucho queso amarillo.", p: 4, foto: "arepas" },
      { n: "Cachapa con queso de mano", d: "De maíz tierno, con mantequilla.", p: 4.5, foto: "cachapa" },
      { n: "Cachapa con cochino frito", d: "Con queso de mano y cochino crujiente.", p: 6.5, foto: "cachapa" },
    ] },
    { id: "sopas", titulo: "Sopas", foto: "hervido", items: [
      { n: "Hervido de gallina", d: "Con ocumo, auyama, jojoto y yuca.", p: 6.5, foto: "hervido" },
      { n: "Sancocho de res", d: "Costilla de res con verduras.", p: 6.5, foto: "hervido" },
      { n: "Mondongo", d: "Con garbanzos y un toque de culantro. Viernes y sábado.", p: 6 },
    ] },
    { id: "picar", titulo: "Para picar", foto: "tequenos", items: [
      { n: "Tequeños (6)", d: "Rellenos de queso blanco, con salsa de ajo.", p: 3, foto: "tequenos" },
      { n: "Empanadas", d: "Precio por unidad. Elige el relleno.", p: 1.5, foto: "empanadas", opciones: ["Carne mechada", "Pollo", "Queso", "Pabellón"] },
      { n: "Patacón", d: "Plátano verde frito relleno de carne mechada, queso, tomate y lechuga.", p: 6.5, foto: "patacon" },
    ] },
    { id: "postres", titulo: "Postres y bebidas", foto: "quesillo", items: [
      { n: "Quesillo", d: "El de toda la vida, con caramelo.", p: 2, foto: "quesillo" },
      { n: "Torta tres leches", p: 2.5 },
      { n: "Papelón con limón", d: "Natural, del día.", p: 1.5 },
      { n: "Jugo natural", d: "Elige la fruta.", p: 1.8, opciones: ["Parchita", "Guayaba", "Mango", "Tamarindo"] },
      { n: "Café guayoyo", p: 0.8 },
    ] },
  ];

  /* ---------- utilidades ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const num = (n) => new Intl.NumberFormat("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const usd = (n) => `$${num(n)}`;
  const bs = (n) => `Bs ${num(n * TASA)}`;
  let moneda = leer("sv-moneda", "usd");
  const precio = (n) => (moneda === "bs" ? bs(n) : usd(n));
  const otro = (n) => (moneda === "bs" ? usd(n) : bs(n));
  const todos = SECCIONES.flatMap((s) => s.items.map((it, i) => ({ ...it, key: `${s.id}-${i}`, sec: s })));
  const item = (key) => (key === "menu-dia" ? { n: "Menú del día", d: MENU_DIA.incluye, p: MENU_DIA.precio, key } : todos.find((x) => x.key === key));

  /* ---------- horario ---------- */
  const ahora = new Date(Date.now() - 4 * 3600e3);
  const hora = ahora.getUTCHours() + ahora.getUTCMinutes() / 60;
  const abierto = HORARIO.dias.includes(ahora.getUTCDay()) && hora >= HORARIO.abre && hora < HORARIO.cierra;
  $("#estado").className = abierto ? "estado-abierto" : "estado-cerrado";
  $("#estado").textContent = abierto ? "Abierto ahora" : "Cerrado ahora";

  /* ---------- pintar la carta ---------- */
  const fila = (it) => `<button class="fila" type="button" data-item="${it.key}">
      <span class="n">${esc(it.n)}</span><span class="puntos"></span><span class="p" data-p="${it.p}">${precio(it.p)}</span><span class="mas" aria-hidden="true">+</span>
      ${it.d ? `<span class="d">${esc(it.d)}</span>` : ""}</button>`;

  const garabatos = [
    '<svg class="garabato" style="right:8px;top:4px;width:46px" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="28" r="16"/><path d="M24 12c-2-6 4-8 8-6M24 12c-6-4-10 0-10 0"/></svg>',
    '<svg class="garabato" style="left:10px;top:10px;width:54px" viewBox="0 0 60 30" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 18c10-14 34-14 44 0-10 10-34 10-44 0Z"/><path d="M52 18c4-2 6-6 4-10"/></svg>',
  ];

  $("#carta").innerHTML = `
    <section class="menu-dia revela" id="menu-del-dia" data-seccion>
      <h2 class="guion">Menú del día</h2>
      <p class="precio-dia" data-p="${MENU_DIA.precio}">${precio(MENU_DIA.precio)}</p>
      <p>${esc(MENU_DIA.incluye)}</p>
      <div class="hoy">${MENU_DIA.hoy.map((h) => `<span>${esc(h)}</span>`).join("")}</div>
      <button class="boton" type="button" data-item="menu-dia">Pedir el menú del día</button>
    </section>
    ${SECCIONES.map((s, i) => `<section class="seccion revela" id="${s.id}" data-seccion>
      ${garabatos[i % 2]}
      <h2 class="guion">${esc(s.titulo)}</h2>
      <div class="bloque">
        <div class="marco"><div class="forma"><img src="fotos/${s.foto}.webp" alt="" width="672" height="564" loading="lazy"></div></div>
        <div class="lista">${todos.filter((t) => t.sec === s).map(fila).join("")}</div>
      </div>
    </section>`).join("")}`;

  $("#secciones").innerHTML = [`<a href="#menu-del-dia">Menú del día</a>`, ...SECCIONES.map((s) => `<a href="#${s.id}">${esc(s.titulo)}</a>`)].join("");

  /* ---------- animaciones de entrada ---------- */
  const portada = $("#portada");
  setTimeout(() => portada.classList.add("abierta"), 600);
  if ("IntersectionObserver" in window) {
    const rev = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); rev.unobserve(e.target); } }), { threshold: 0.15 });
    document.querySelectorAll(".revela").forEach((el) => rev.observe(el));
    const enlaces = [...document.querySelectorAll("#secciones a")];
    const activa = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (!e.isIntersecting) return;
      enlaces.forEach((a) => { const si = a.getAttribute("href") === "#" + e.target.id; a.classList.toggle("activa", si); if (si) a.scrollIntoView({ inline: "center", block: "nearest" }); });
    }), { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("[data-seccion]").forEach((s) => activa.observe(s));
    new IntersectionObserver(([e]) => $("#barra").classList.toggle("con-titulo", !e.isIntersecting), { threshold: 0.05 }).observe($(".titulo-menu"));
  } else {
    document.querySelectorAll(".revela").forEach((el) => el.classList.add("visible"));
  }

  /* ---------- moneda ---------- */
  const pintarMoneda = () => {
    document.querySelectorAll(".moneda button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.m === moneda)));
    document.querySelectorAll("[data-p]").forEach((el) => { el.textContent = precio(Number(el.dataset.p)); });
  };
  document.querySelectorAll(".moneda button").forEach((b) => b.addEventListener("click", () => { moneda = b.dataset.m; guardar("sv-moneda", moneda); pintarMoneda(); }));

  /* ---------- pedido ---------- */
  let pedido = leer("sv-pedido", []).filter((l) => item(l.key));
  const total = () => pedido.reduce((t, l) => t + item(l.key).p * l.c, 0);
  const boton = $("#pedido-btn");
  const pintarBoton = () => {
    const n = pedido.reduce((t, l) => t + l.c, 0);
    boton.hidden = n === 0;
    $("#pedido-num").textContent = n;
  };
  const agregar = (key, op, c) => {
    const l = pedido.find((x) => x.key === key && x.op === op);
    if (l) l.c += c; else pedido.push({ key, op, c });
    guardar("sv-pedido", pedido); pintarBoton();
  };
  // Una chispa de cobre vuela desde el plato hasta el botón del pedido
  const chispa = (desde) => {
    const o = desde.getBoundingClientRect();
    boton.hidden = false;
    const d = boton.getBoundingClientRect();
    const c = document.createElement("span");
    c.className = "chispa";
    Object.assign(c.style, { left: o.left + o.width / 2 + "px", top: o.top + o.height / 2 + "px" });
    document.body.appendChild(c);
    const dx = d.left + d.width / 2 - (o.left + o.width / 2), dy = d.top + d.height / 2 - (o.top + o.height / 2);
    const a = c.animate([{ transform: "translate(0,0) scale(1.4)" }, { transform: `translate(${dx * 0.4}px, ${dy * 0.4 - 140}px) scale(1)`, offset: 0.45 }, { transform: `translate(${dx}px, ${dy}px) scale(.5)`, opacity: 0.6 }], { duration: 750, easing: "cubic-bezier(.45,.05,.35,1)" });
    const fin = () => { c.remove(); boton.animate([{ transform: "scale(1)" }, { transform: "scale(1.18) rotate(-4deg)" }, { transform: "scale(1)" }], { duration: 450, easing: "cubic-bezier(.3,1.6,.5,1)" }); };
    a.finished.then(fin, fin);
    setTimeout(() => { if (c.isConnected) fin(); }, 900);
  };

  /* ---------- diálogos ---------- */
  const velo = $("#velo");
  const abrir = (html) => {
    velo.innerHTML = `<div class="dialogo" role="dialog" aria-modal="true"><button class="cerrar" type="button" aria-label="Cerrar">×</button>${html}</div>`;
    velo.hidden = false; document.body.style.overflow = "hidden"; $(".cerrar", velo).focus();
  };
  const cerrar = () => { velo.hidden = true; velo.innerHTML = ""; document.body.style.overflow = ""; };
  velo.addEventListener("click", (e) => { if (e.target === velo || e.target.closest(".cerrar")) cerrar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !velo.hidden) cerrar(); });

  const dialogoPlato = (key, origen) => {
    const it = item(key);
    let cant = 1;
    abrir(`${it.foto ? `<img class="foto" src="fotos/${it.foto}.webp" alt="${esc(it.n)}" width="672" height="564">` : ""}
      <h3>${esc(it.n)}</h3>${it.d ? `<p class="desc">${esc(it.d)}</p>` : ""}
      <p class="precios">${precio(it.p)}<small>${otro(it.p)}</small></p>
      ${it.opciones ? `<div class="campos"><label>Elige<select name="op">${it.opciones.map((o) => `<option>${esc(o)}</option>`).join("")}</select></label></div>` : ""}
      <div class="fila-agregar"><div class="cantidad"><button type="button" data-c="-1" aria-label="Uno menos">−</button><b>1</b><button type="button" data-c="1" aria-label="Uno más">+</button></div>
      <button class="boton" type="button" data-agregar>Agregar · <span>${precio(it.p)}</span></button></div>`);
    const dlg = $(".dialogo", velo);
    dlg.addEventListener("click", (e) => {
      const b = e.target.closest("[data-c]");
      if (b) { cant = Math.max(1, cant + Number(b.dataset.c)); $(".cantidad b", dlg).textContent = cant; $("[data-agregar] span", dlg).textContent = precio(it.p * cant); }
      if (e.target.closest("[data-agregar]")) {
        const op = $("select[name=op]", dlg)?.value || (key === "menu-dia" ? MENU_DIA.hoy.join(", ") : "");
        agregar(key, op, cant);
        cerrar();
        if (origen) { origen.classList.remove("ok"); void origen.offsetWidth; origen.classList.add("ok"); chispa(origen); }
      }
    });
  };

  const dialogoPedido = () => {
    abrir(`<h3>Tu pedido</h3>
      ${pedido.map((l, i) => { const it = item(l.key); return `<div class="linea"><div>${esc(it.n)}${l.op ? `<small>${esc(l.op)}</small>` : ""}<small>${usd(it.p)} c/u</small></div>
        <div class="cantidad"><button type="button" data-i="${i}" data-d="-1" aria-label="Quitar uno">−</button><b>${l.c}</b><button type="button" data-i="${i}" data-d="1" aria-label="Agregar uno">+</button></div></div>`; }).join("")}
      <div class="total"><span>Total</span><span>${usd(total())}</span></div><p class="total-bs">${bs(total())}</p>
      <form class="campos" id="datos">
        <label>Tu nombre<input name="nombre" required autocomplete="name"></label>
        <label>¿Cómo lo quieres?<select name="entrega"><option>Comer aquí</option><option>Para llevar</option><option>Delivery</option></select></label>
        <label class="dir" hidden>Dirección<input name="direccion" autocomplete="street-address"></label>
        <label>Pago<select name="pago"><option>Pago Móvil</option><option>Efectivo en $</option><option>Zelle</option><option>Punto de venta</option></select></label>
        <button class="boton wa" type="submit">Enviar pedido por WhatsApp</button>
      </form>`);
    const dlg = $(".dialogo", velo);
    dlg.addEventListener("click", (e) => {
      const b = e.target.closest("[data-d]");
      if (!b) return;
      const l = pedido[b.dataset.i]; l.c += Number(b.dataset.d);
      if (l.c <= 0) pedido.splice(b.dataset.i, 1);
      guardar("sv-pedido", pedido); pintarBoton();
      if (pedido.length) dialogoPedido(); else cerrar();
    });
    const f = $("#datos", dlg);
    f.entrega.addEventListener("change", () => { $(".dir", dlg).hidden = f.entrega.value !== "Delivery"; });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const lineas = pedido.map((l) => `• ${l.c} x ${item(l.key).n}${l.op ? ` (${l.op})` : ""} — ${usd(item(l.key).p * l.c)}`).join("\n");
      const msg = `¡Hola Sabor Venezolano! Quiero pedir:\n\n${lineas}\n\nTotal: ${usd(total())} (${bs(total())})\nNombre: ${f.nombre.value}\nEntrega: ${f.entrega.value}${f.entrega.value === "Delivery" && f.direccion.value ? `\nDirección: ${f.direccion.value}` : ""}\nPago: ${f.pago.value}`;
      abrir(`<h3>Así le llega al restaurante</h3><p class="desc">Es una carta de ejemplo, así que no se envía nada. En la carta real, este mensaje llega directo al WhatsApp del negocio:</p>
        <div class="burbuja">${esc(msg)}</div>
        <a class="boton" href="../../contacto.html" style="width:100%">Quiero una carta así para mi restaurante</a>
        <button class="boton claro" type="button" data-vaciar>Vaciar el pedido y seguir probando</button>`);
      $("[data-vaciar]", velo).addEventListener("click", () => { pedido = []; guardar("sv-pedido", pedido); pintarBoton(); cerrar(); });
    });
  };

  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-item]");
    if (f && !e.target.closest(".dialogo")) dialogoPlato(f.dataset.item, f);
  });
  boton.addEventListener("click", dialogoPedido);
  pintarMoneda();
  pintarBoton();
}
