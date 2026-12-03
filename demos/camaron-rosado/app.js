/* Camarón Rosado · web con carta digital (propuesta de Kabetek). Precios, horario y tasas de ejemplo. */
{
  const WHATSAPP = "573106979023";            // número del restaurante
  const TASAS = { bs: 100, cop: 4000 };       // por cada $1 (de ejemplo)
  const HORARIO = { dias: [0, 2, 3, 4, 5, 6], abre: 12, cierra: 22 }; // martes a domingo (de ejemplo)

  // n nombre · d descripción · p precio en $ · foto (recorte sin fondo) · tag etiqueta · op opciones [nombre, +$]
  const CATEGORIAS = [
    { id: "mar", titulo: "Marisquería", items: [
      { n: "Pargo frito en salsa de camarones", d: "Pargo entero con salsa cremosa de camarones, arroz y tostones.", p: 14, foto: "pargo", tag: "La favorita" },
      { n: "Camarones al ajillo", d: "En sartén de hierro, con ajo, ají y perejil.", p: 11, foto: "ajillo" },
      { n: "Cazuela de mariscos", d: "Camarón, calamar, mejillones, almejas y pescado en caldo cremoso.", p: 13, foto: "cazuela" },
      { n: "Cóctel de camarones", d: "Camarones en salsa de la casa con aguacate y limón.", p: 8, foto: "coctel-camarones" },
      { n: "Pargo frito sencillo", d: "Con arroz, ensalada y tostones.", p: 11, op: [["Mediano", 0], ["Grande", 3]] },
      { n: "Arroz marinero", d: "Arroz con mariscos al estilo de la casa.", p: 12 },
      { n: "Ceviche de pescado", d: "Curado en limón, cebolla morada y cilantro.", p: 9 },
    ] },
    { id: "pizzas", titulo: "Pizzas", items: [
      { n: "Pizza Marea Rosada", d: "La reina: mejillones, calamar, almejas y camarón.", p: 13, foto: "marea", tag: "La reina", op: [["Mediana", 0], ["Familiar", 5]] },
      { n: "Pizza de camarones", d: "Camarones al ajillo, mozzarella y perejil.", p: 12, foto: "pizza-camaron", op: [["Mediana", 0], ["Familiar", 5]] },
      { n: "Margarita", d: "Tomate, mozzarella y albahaca.", p: 7, op: [["Mediana", 0], ["Familiar", 4]] },
      { n: "Hawaiana", d: "Jamón y piña.", p: 8, op: [["Mediana", 0], ["Familiar", 4]] },
      { n: "Pepperoni", p: 8, op: [["Mediana", 0], ["Familiar", 4]] },
    ] },
    { id: "carta", titulo: "A la carta", items: [
      { n: "Solomo en salsa", d: "Medallones de solomo en salsa oscura, puré y espárragos.", p: 12, foto: "solomo" },
      { n: "Churrasco", d: "Con papas fritas y ensalada.", p: 13 },
      { n: "Pechuga a la plancha", d: "Con arroz y ensalada.", p: 9 },
      { n: "Parrilla mixta para 2", d: "Res, cerdo, pollo, chorizo, yuca y guasacaca.", p: 22 },
    ] },
    { id: "bebidas", titulo: "Cócteles", items: [
      { n: "Mojito de frutos rojos", d: "Mora, frambuesa, hierbabuena y limón. Viral en TikTok.", p: 5, foto: "mojito", tag: "Viral" },
      { n: "Michelada", d: "Escarchada con sal y limón, bien fría.", p: 4, foto: "michelada" },
      { n: "Cerveza", p: 2, op: [["Polar", 0], ["Zulia", 0], ["Solera", 0.3]] },
      { n: "Soda saborizada", p: 3, op: [["Frutos rojos", 0], ["Maracuyá", 0], ["Limón", 0]] },
      { n: "Limonada de coco", p: 3.5 },
      { n: "Jugo natural", p: 2.5, op: [["Mora", 0], ["Lulo", 0], ["Parchita", 0], ["Guanábana", 0]] },
    ] },
  ];

  /* ---------- utilidades ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const fmt = (n, dec = 2) => new Intl.NumberFormat("es-VE", { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);
  const EN = {
    usd: (n) => `$${fmt(n)}`,
    bs: (n) => `Bs ${fmt(n * TASAS.bs)}`,
    cop: (n) => `$${fmt(Math.round(n * TASAS.cop / 100) * 100, 0)} COP`,
  };
  let moneda = leer("cr-moneda", "usd");
  const precio = (n) => EN[moneda](n);
  const todos = CATEGORIAS.flatMap((c) => c.items.map((it, i) => ({ ...it, key: `${c.id}-${i}`, cat: c })));
  const item = (key) => todos.find((x) => x.key === key);
  const mesa = (new URLSearchParams(location.search).get("mesa") || "").replace(/\D/g, "").slice(0, 3);

  /* ---------- horario y mesa ---------- */
  const ahora = new Date(Date.now() - 4 * 3600e3); // hora de Venezuela
  const hora = ahora.getUTCHours() + ahora.getUTCMinutes() / 60;
  const abierto = HORARIO.dias.includes(ahora.getUTCDay()) && hora >= HORARIO.abre && hora < HORARIO.cierra;
  $("#estado").className = "estado " + (abierto ? "estado-abierto" : "estado-cerrado");
  $("#estado").textContent = abierto ? "Abierto ahora" : "Cerrado ahora";
  if (mesa) { $("#mesa").hidden = false; $("#mesa").textContent = `Estás en la mesa ${mesa} · pide desde aquí`; }

  /* ---------- carta con pestañas ---------- */
  let pestana = "todo";
  const pestanas = [["todo", "Todo"], ...CATEGORIAS.map((c) => [c.id, c.titulo])];
  $("#pestanas").innerHTML = pestanas.map(([id, t]) => `<button type="button" role="tab" data-tab="${id}">${esc(t)}</button>`).join("");

  const pintarCarta = () => {
    document.querySelectorAll("#pestanas button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === pestana)));
    const lista = todos.filter((it) => pestana === "todo" || it.cat.id === pestana);
    $("#rejilla").innerHTML = lista.filter((it) => it.foto).map((it, i) => `
      <button class="plato" type="button" data-item="${it.key}" style="animation-delay:${i * 50}ms">
        ${it.tag ? `<span class="reina-tag">${esc(it.tag)}</span>` : ""}
        <span class="foto"><img src="fotos/${it.foto}.webp" alt="${esc(it.n)}" loading="lazy"></span>
        <h3>${esc(it.n)}</h3><p>${esc(it.d || "")}</p>
        <span class="abajo"><span class="precio" data-p="${it.p}">${precio(it.p)}</span><span class="mas" aria-hidden="true">+</span></span>
      </button>`).join("");
    const sinFoto = lista.filter((it) => !it.foto);
    $("#tambien").innerHTML = sinFoto.length ? `<h3>${pestana === "todo" ? "También en la carta" : "Más " + esc(CATEGORIAS.find((c) => c.id === pestana).titulo.toLowerCase())}</h3>` +
      sinFoto.map((it) => `<button class="linea-carta" type="button" data-item="${it.key}">
        <span class="n">${esc(it.n)}${it.d ? `<small>${esc(it.d)}</small>` : it.op ? `<small>${esc(it.op.map((o) => o[0]).join(" · "))}</small>` : ""}</span>
        <span class="relleno"></span><span class="precio" data-p="${it.p}">${precio(it.p)}</span></button>`).join("") : "";
  };
  $("#pestanas").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { pestana = b.dataset.tab; pintarCarta(); } });

  /* ---------- moneda ---------- */
  const pintarMoneda = () => {
    document.querySelectorAll(".moneda button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.m === moneda)));
    document.querySelectorAll("[data-p]").forEach((el) => { el.textContent = precio(Number(el.dataset.p)); });
    pintarBoton();
  };
  document.querySelectorAll(".moneda button").forEach((b) => b.addEventListener("click", () => { moneda = b.dataset.m; guardar("cr-moneda", moneda); pintarMoneda(); }));

  /* ---------- pedido ---------- */
  let pedido = leer("cr-pedido", []).filter((l) => item(l.key));
  const precioLinea = (l) => item(l.key).p + (l.extra || 0);
  const total = () => pedido.reduce((t, l) => t + precioLinea(l) * l.c, 0);
  const boton = $("#pedido-btn");
  function pintarBoton() {
    const n = pedido.reduce((t, l) => t + l.c, 0);
    boton.hidden = n === 0;
    $("#pedido-num").textContent = n;
    $("#pedido-total").textContent = n ? precio(total()) : "";
  }
  const agregar = (key, op, extra, c) => {
    const l = pedido.find((x) => x.key === key && x.op === op);
    if (l) l.c += c; else pedido.push({ key, op, extra, c });
    guardar("cr-pedido", pedido); pintarBoton();
  };

  // La foto del plato vuela hasta el botón del pedido
  const vuela = (desde, foto) => {
    const o = desde.getBoundingClientRect();
    boton.hidden = false;
    const d = boton.getBoundingClientRect();
    const c = document.createElement(foto ? "img" : "span");
    c.className = "vuela";
    if (foto) c.src = `fotos/${foto}.webp`; else { c.textContent = "🦐"; c.style.fontSize = "34px"; }
    const x0 = o.left + o.width / 2, y0 = o.top + Math.min(o.height / 2, 90);
    Object.assign(c.style, { left: x0 + "px", top: y0 + "px" });
    document.body.appendChild(c);
    const dx = d.left + d.width / 2 - x0, dy = d.top + d.height / 2 - y0;
    const a = c.animate([
      { transform: "translate(0,0) scale(1.4)" },
      { transform: `translate(${dx * 0.45}px, ${Math.min(dy * 0.45, 0) - 120}px) scale(1.1) rotate(-12deg)`, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.25)`, opacity: 0.6 },
    ], { duration: 750, easing: "cubic-bezier(.45,.05,.35,1)" });
    const fin = () => { c.remove(); boton.animate([{ transform: "translateX(-50%) scale(1)" }, { transform: "translateX(-50%) scale(1.12)" }, { transform: "translateX(-50%) scale(1)" }], { duration: 420, easing: "cubic-bezier(.3,1.6,.5,1)" }); };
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
    const extra = () => (it.op ? Number($("input[name=op]:checked", velo).dataset.extra) : 0);
    const pintarTotal = () => { $("[data-agregar] span", velo).textContent = precio((it.p + extra()) * cant); };
    abrir(`${it.foto ? `<img class="foto-dlg" src="fotos/${it.foto}.webp" alt="">` : ""}
      <h3>${esc(it.n)}</h3>${it.d ? `<p class="desc">${esc(it.d)}</p>` : ""}
      <div class="tres">${["usd", "bs", "cop"].map((m) => `<span class="${m === moneda ? "activa" : ""}">${EN[m](it.p)}</span>`).join("")}</div>
      ${it.op ? `<div class="opciones" role="radiogroup" aria-label="Elige">${it.op.map(([o, x], i) => `<label class="chip"><input type="radio" name="op" value="${esc(o)}" data-extra="${x}" ${i ? "" : "checked"}><span>${esc(o)}${x ? ` +${EN.usd(x)}` : ""}</span></label>`).join("")}</div>` : ""}
      <div class="fila-agregar"><div class="cantidad"><button type="button" data-c="-1" aria-label="Uno menos">−</button><b>1</b><button type="button" data-c="1" aria-label="Uno más">+</button></div>
      <button class="boton rojo" type="button" data-agregar>Agregar · <span>${precio(it.p)}</span></button></div>`);
    const dlg = $(".dialogo", velo);
    dlg.addEventListener("change", pintarTotal);
    dlg.addEventListener("click", (e) => {
      const b = e.target.closest("[data-c]");
      if (b) { cant = Math.max(1, cant + Number(b.dataset.c)); $(".cantidad b", dlg).textContent = cant; pintarTotal(); }
      if (e.target.closest("[data-agregar]")) {
        const op = $("input[name=op]:checked", dlg)?.value || "";
        agregar(key, op, extra(), cant);
        cerrar();
        if (origen) { origen.classList.remove("ok"); void origen.offsetWidth; origen.classList.add("ok"); vuela(origen, it.foto); }
      }
    });
  };

  const enviarPorWhatsApp = (titulo, msg) => {
    abrir(`<h3>${esc(titulo)}</h3>
      <p class="para">Así le llega al WhatsApp de Camarón Rosado:</p>
      <div class="burbuja">${esc(msg)}</div>
      <a class="boton verde" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Enviar por WhatsApp</a>
      <button class="boton borde" type="button" data-seguir style="width:100%">Seguir mirando</button>`);
    $("[data-seguir]", velo).addEventListener("click", cerrar);
  };

  const dialogoPedido = () => {
    abrir(`<h3>Tu pedido</h3>
      ${pedido.map((l, i) => { const it = item(l.key); return `<div class="linea">${it.foto ? `<img src="fotos/${it.foto}.webp" alt="">` : ""}<div class="que">${esc(it.n)}${l.op ? `<small>${esc(l.op)}</small>` : ""}<small>${precio(precioLinea(l))} c/u</small></div>
        <div class="cantidad"><button type="button" data-i="${i}" data-d="-1" aria-label="Quitar uno">−</button><b>${l.c}</b><button type="button" data-i="${i}" data-d="1" aria-label="Agregar uno">+</button></div></div>`; }).join("")}
      <div class="total"><span>Total</span><span>${precio(total())}</span></div>
      <p class="total-otras">${["usd", "bs", "cop"].filter((m) => m !== moneda).map((m) => EN[m](total())).join(" · ")}</p>
      <form class="campos" id="datos">
        <label for="p-nombre">Tu nombre</label><input id="p-nombre" name="nombre" required autocomplete="name">
        <label for="p-entrega">¿Cómo lo quieres?</label>
        <select id="p-entrega" name="entrega"><option ${mesa ? "selected" : ""}>En la mesa</option><option ${mesa ? "" : "selected"}>Para llevar</option><option>Delivery</option></select>
        <div class="campo-mesa campos"><label for="p-mesa">Número de mesa</label><input id="p-mesa" name="mesa" inputmode="numeric" value="${esc(mesa)}"></div>
        <div class="dir campos" hidden><label for="p-dir">Dirección</label><input id="p-dir" name="direccion" autocomplete="street-address" placeholder="Sector, calle y una referencia"></div>
        <label for="p-pago">¿Cómo pagas?</label>
        <select id="p-pago" name="pago"><option>Efectivo en pesos</option><option>Efectivo en $</option><option>Pago Móvil</option><option>Transferencia</option><option>Punto de venta</option></select>
        <button class="boton rojo" type="submit">Enviar pedido por WhatsApp</button>
      </form>`);
    const dlg = $(".dialogo", velo);
    const f = $("#datos", dlg);
    const ver = () => { $(".dir", dlg).hidden = f.entrega.value !== "Delivery"; $(".campo-mesa", dlg).hidden = f.entrega.value !== "En la mesa"; };
    ver();
    f.entrega.addEventListener("change", ver);
    dlg.addEventListener("click", (e) => {
      const b = e.target.closest("[data-d]");
      if (!b) return;
      const l = pedido[b.dataset.i]; l.c += Number(b.dataset.d);
      if (l.c <= 0) pedido.splice(b.dataset.i, 1);
      guardar("cr-pedido", pedido); pintarBoton();
      if (pedido.length) dialogoPedido(); else cerrar();
    });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const lineas = pedido.map((l) => `• ${l.c} x ${item(l.key).n}${l.op ? ` (${l.op})` : ""} — ${EN.usd(precioLinea(l) * l.c)}`).join("\n");
      const entrega = f.entrega.value === "En la mesa" ? `Mesa ${f.mesa.value || "?"}` : f.entrega.value;
      const msg = `🦐 ¡Hola Camarón Rosado! Quiero pedir:\n\n${lineas}\n\nTotal: ${EN.usd(total())} (${EN.bs(total())} · ${EN.cop(total())})\nNombre: ${f.nombre.value}\nEntrega: ${entrega}${f.entrega.value === "Delivery" && f.direccion.value ? `\nDirección: ${f.direccion.value}` : ""}\nPago: ${f.pago.value}`;
      enviarPorWhatsApp("¡Pedido listo!", msg);
    });
  };

  /* ---------- reserva de celebraciones ---------- */
  const reserva = $("#reserva");
  const manana = new Date(Date.now() + 864e5);
  reserva.fecha.min = `${manana.getFullYear()}-${String(manana.getMonth() + 1).padStart(2, "0")}-${String(manana.getDate()).padStart(2, "0")}`;
  reserva.fecha.value = reserva.fecha.min;
  reserva.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = reserva;
    const [a, m, d] = r.fecha.value.split("-");
    const extras = [r.deco.checked && "decoración con globos", r.torta.checked && "torta", r.mascota.checked && "visita del Camarón Rosado 🦐"].filter(Boolean);
    const msg = `🎉 ¡Hola Camarón Rosado! Quiero reservar para una celebración:\n\n• ${r.tipo.value}\n• Fecha: ${d}/${m}/${a} a las ${r.hora.value}\n• Personas: ${r.personas.value}\n• Extras: ${extras.length ? extras.join(", ") : "ninguno"}\n• A nombre de: ${r.nombre.value}\n\n¿Tienen disponibilidad?`;
    enviarPorWhatsApp("¡Reserva lista!", msg);
  });

  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-item]");
    if (f && !e.target.closest(".dialogo")) dialogoPlato(f.dataset.item, f);
  });
  boton.addEventListener("click", dialogoPedido);
  pintarCarta();
  pintarMoneda();
}
