// Demo Catire Hot Dogs: carta por sucursal, moneda según el país y pedido por WhatsApp.
// En la demo todos los pedidos van al WhatsApp principal (bien escrito, con el 58).
const WHATSAPP_PRINCIPAL = "584247038001";
const TASAS = { usd: 1, bs: 100, cop: 4000 };

const SUCURSALES = [
  { id: "coloncito", nombre: "Coloncito", pais: "ve", donde: "Calles 9 y 10, parte alta de la Panamericana (antigua discoteca Biker)", nuevo: true },
  { id: "san-cristobal", nombre: "San Cristóbal", pais: "ve", donde: "Táchira" },
  { id: "las-vegas", nombre: "Las Vegas", pais: "ve", donde: "Táchira" },
  { id: "los-agustinos", nombre: "Los Agustinos", pais: "ve", donde: "Táchira" },
  { id: "malecon", nombre: "Malecón", pais: "co", donde: "Cúcuta, Colombia" },
  { id: "prados", nombre: "Prados", pais: "co", donde: "Cúcuta, Colombia" },
];
const PAISES = { ve: { nombre: "Venezuela", monedas: ["usd", "bs"] }, co: { nombre: "Colombia", monedas: ["cop"] } };

// Precios base en dólares (ejemplo)
const CATEGORIAS = [
  { id: "perros", nombre: "Perros", sub: "Todos con nuestra montaña de queso amarillo.", items: [
    { id: "catire", foto: "catire.webp", nombre: "El Catire", desc: "Salchicha, salsas de la casa y la montaña de queso amarillo que nos hizo famosos.", precio: 3.5, estrella: true, etiqueta: "El de siempre" },
    { id: "antioqueno", foto: "antioqueno.webp", nombre: "Perro antioqueño", desc: "La versión de la casa al estilo antioqueño, con su montaña de queso.", precio: 4.5 },
    { id: "doble", foto: "doble.webp", nombre: "Perro doble", desc: "Doble salchicha para los que llegan con hambre de verdad.", precio: 5 },
    { id: "sencillo", foto: "sencillo.webp", nombre: "Perro sencillo", desc: "El clásico con queso, para los peques o para acompañar.", precio: 2.5 },
  ]},
  { id: "combos", nombre: "Combos", sub: "Perro, acompañante y bebida en un solo precio.", items: [
    { id: "combo-catire", foto: "combo-catire.webp", nombre: "Combo Catire", desc: "El Catire, papitas fritas y refresco.", precio: 5.5, etiqueta: "Ahorras" },
    { id: "combo-pareja", nombre: "Combo para dos", desc: "Dos Catire, papitas grandes y dos refrescos.", precio: 10 },
    { id: "combo-familiar", foto: "combo-familiar.webp", nombre: "Combo familiar", desc: "Cuatro perros a elegir, dos papitas y un refresco de 2 litros.", precio: 18 },
  ]},
  { id: "acompanantes", nombre: "Para acompañar", sub: "", items: [
    { id: "papitas", foto: "papitas.webp", nombre: "Papitas fritas", desc: "Porción crujiente.", precio: 2 },
    { id: "salchipapa", foto: "salchipapa.webp", nombre: "Salchipapa", desc: "Papitas, salchicha, salsas y queso amarillo.", precio: 4 },
  ]},
  { id: "bebidas", nombre: "Bebidas", sub: "", items: [
    { id: "refresco", foto: "refresco.webp", nombre: "Refresco", desc: "Lata o botella pequeña.", precio: 1.25 },
    { id: "refresco-2l", nombre: "Refresco 2 litros", desc: "Para compartir.", precio: 3 },
    { id: "agua", nombre: "Agua", desc: "Botella pequeña.", precio: 1 },
  ]},
];
const ITEMS = Object.fromEntries(CATEGORIAS.flatMap(c => c.items.map(i => [i.id, { ...i, cat: c.id }])));
const EXTRA_QUESO = 1; // "Montaña doble" en los perros

const $ = s => document.querySelector(s);
let sucursal = null, moneda = "usd", pedido = [];
try { pedido = JSON.parse(localStorage.getItem("ct-pedido")) || []; } catch { pedido = []; }

function precio(usd) {
  const v = usd * TASAS[moneda];
  if (moneda === "usd") return "$" + v.toFixed(2).replace(".", ",");
  if (moneda === "bs") return "Bs " + v.toLocaleString("es-VE", { maximumFractionDigits: 0 });
  return "$" + v.toLocaleString("es-CO", { maximumFractionDigits: 0 }) + " COP";
}
const guardar = () => localStorage.setItem("ct-pedido", JSON.stringify(pedido));

// ---- Sucursal y moneda ----
function elegirSucursal(id, abrir = false) {
  sucursal = SUCURSALES.find(s => s.id === id) || null;
  if (sucursal) {
    localStorage.setItem("ct-sucursal", sucursal.id);
    const monedas = PAISES[sucursal.pais].monedas;
    const guardada = localStorage.getItem("ct-moneda");
    moneda = monedas.includes(guardada) ? guardada : monedas[0];
    $("#sucursal-nombre").textContent = sucursal.nombre;
  }
  pintarMoneda(); pintarCarta(); pintarPedidoBtn();
  if (abrir) $("#d-sucursal").close();
}
function pintarMoneda() {
  const caja = $("#moneda");
  const monedas = sucursal ? PAISES[sucursal.pais].monedas : ["usd", "bs", "cop"];
  caja.hidden = monedas.length < 2;
  const txt = { usd: "$", bs: "Bs", cop: "Pesos" };
  caja.innerHTML = monedas.map(m => `<button type="button" data-m="${m}" aria-pressed="${m === moneda}">${txt[m]}</button>`).join("");
  caja.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    moneda = b.dataset.m; localStorage.setItem("ct-moneda", moneda); pintarMoneda(); pintarCarta(); pintarPedidoBtn();
  }));
}
function pintarSucursales() {
  const grupos = Object.entries(PAISES).map(([p, info]) => {
    const lista = SUCURSALES.filter(s => s.pais === p).map(s => `
      <button type="button" class="op-suc" data-id="${s.id}" aria-current="${sucursal?.id === s.id}">
        <span><b>${s.nombre}</b><br><span>${s.donde}</span></span>${s.nuevo ? '<span class="nuevo">Nuevo</span>' : ""}
      </button>`).join("");
    return `<div class="grupo-suc"><h3>${info.nombre}</h3>${lista}</div>`;
  }).join("");
  $("#lista-sucursales").innerHTML = grupos;
  $("#lista-sucursales").querySelectorAll(".op-suc").forEach(b => b.addEventListener("click", ev => { ev.preventDefault(); elegirSucursal(b.dataset.id, true); }));
  $("#paises").innerHTML = Object.entries(PAISES).map(([p, info]) => `
    <div class="pais"><h3>${info.nombre}</h3><ul>${SUCURSALES.filter(s => s.pais === p).map(s =>
      `<li><b>${s.nombre}${s.nuevo ? '<span class="nuevo">Nuevo</span>' : ""}</b><span>${s.donde}</span></li>`).join("")}
      ${p === "ve" ? '<li><b>Food truck</b><span>Síguelo en Instagram para saber dónde está hoy</span></li>' : ""}</ul></div>`).join("");
}
$("#sucursal-btn").addEventListener("click", () => { pintarSucursales(); $("#d-sucursal").showModal(); });

// ---- Carta ----
function pintarCarta() {
  $("#pestanas").innerHTML = CATEGORIAS.map((c, i) => `<a href="#cat-${c.id}" class="${i === 0 ? "activa" : ""}">${c.nombre}</a>`).join("");
  $("#lista").innerHTML = CATEGORIAS.map(c => `
    <section class="categoria" id="cat-${c.id}">
      <h3>${c.nombre}</h3>${c.sub ? `<p>${c.sub}</p>` : ""}
      ${c.items.map(i => `
        <div class="fila${i.estrella ? " estrella" : ""}${i.foto ? " con-foto" : ""}">
          ${i.foto ? `<img class="foto" src="fotos/${i.foto}" alt="" width="480" height="380">` : ""}
          <span class="nombre">${i.nombre}${i.etiqueta ? `<span class="etiqueta">${i.etiqueta}</span>` : ""}</span>
          <span class="desc">${i.desc}</span>
          <span class="derecha"><span class="precio">${precio(i.precio)}</span>
            <button type="button" class="mas" data-id="${i.id}" aria-label="Agregar ${i.nombre}">+</button></span>
        </div>`).join("")}
    </section>`).join("");
  document.querySelectorAll(".mas").forEach(b => b.addEventListener("click", () => abrirPlato(b.dataset.id)));
  observarPestanas();
}
let observador;
function observarPestanas() {
  observador?.disconnect();
  observador = new IntersectionObserver(ent => ent.forEach(e => {
    if (e.isIntersecting) document.querySelectorAll(".pestanas a").forEach(a => a.classList.toggle("activa", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll(".categoria").forEach(s => observador.observe(s));
}

// ---- Agregar un producto ----
function abrirPlato(id) {
  if (!sucursal) { pintarSucursales(); $("#d-sucursal").showModal(); return; }
  const it = ITEMS[id]; let cant = 1;
  const esPerro = it.cat === "perros";
  $("#f-plato").innerHTML = `
    ${it.foto ? `<img class="hoja-foto" src="fotos/${it.foto}" alt="${it.nombre}">` : ""}
    <h2>${it.nombre}</h2><p class="hoja-sub">${it.desc}</p>
    ${esPerro ? `<label class="opcion"><span><b>Montaña doble de queso</b><br><small>+ ${precio(EXTRA_QUESO)}</small></span><input type="checkbox" id="extra"></label>` : ""}
    <label class="campo">¿Alguna indicación?<input id="nota" placeholder="Ej.: sin cebolla" maxlength="80"></label>
    <div class="cantidad"><button type="button" id="menos" aria-label="Quitar uno">−</button><output id="cant">1</output><button type="button" id="mas1" aria-label="Agregar uno">+</button></div>
    <div class="acciones-hoja"><button class="boton claro" value="cancel" formnovalidate>Cerrar</button><button class="boton rojo" type="button" id="agregar"></button></div>`;
  const total = () => (it.precio + ($("#extra")?.checked ? EXTRA_QUESO : 0)) * cant;
  const pintar = () => { $("#cant").value = cant; $("#agregar").textContent = "Agregar · " + precio(total()); };
  $("#menos").onclick = () => { cant = Math.max(1, cant - 1); pintar(); };
  $("#mas1").onclick = () => { cant = Math.min(20, cant + 1); pintar(); };
  $("#extra")?.addEventListener("change", pintar);
  $("#agregar").onclick = () => {
    pedido.push({ id, cant, extra: !!$("#extra")?.checked, nota: $("#nota").value.trim() });
    guardar(); pintarPedidoBtn(true); $("#d-plato").close();
  };
  pintar(); $("#d-plato").showModal();
}

// ---- Pedido ----
const lineaUsd = l => (ITEMS[l.id].precio + (l.extra ? EXTRA_QUESO : 0)) * l.cant;
const totalUsd = () => pedido.reduce((s, l) => s + lineaUsd(l), 0);
function pintarPedidoBtn(salta = false) {
  const n = pedido.reduce((s, l) => s + l.cant, 0);
  const b = $("#pedido-btn"); b.hidden = n === 0;
  $("#pedido-num").textContent = n; $("#pedido-total").textContent = precio(totalUsd());
  if (salta) { b.classList.remove("salta"); void b.offsetWidth; b.classList.add("salta"); }
}
$("#pedido-btn").addEventListener("click", abrirPedido);
function abrirPedido() {
  const f = $("#f-pedido");
  f.innerHTML = `
    <h2>Tu pedido</h2><p class="hoja-sub">Para el Catire de <b>${sucursal?.nombre || "?"}</b></p>
    <div>${pedido.map((l, i) => `<div class="linea-ped"><span><b>${l.cant} × ${ITEMS[l.id].nombre}</b>
      <small>${[l.extra ? "Montaña doble de queso" : "", l.nota].filter(Boolean).join(". ")}</small></span>
      <span>${precio(lineaUsd(l))}</span><button type="button" class="quitar" data-i="${i}">Quitar</button></div>`).join("")}</div>
    <div class="total"><span>Total</span><span>${precio(totalUsd())}</span></div>
    <div class="modos" role="radiogroup" aria-label="Cómo lo quieres">
      <label class="opcion"><span>Lo busco</span><input type="radio" name="modo" value="Para retirar en el local" checked></label>
      <label class="opcion"><span>Delivery</span><input type="radio" name="modo" value="Delivery"></label>
    </div>
    <label class="campo" id="campo-dir" hidden>Dirección de entrega<input id="dir" maxlength="140" placeholder="Calle, casa y punto de referencia"></label>
    <label class="campo">Tu nombre<input id="nombre" maxlength="50" autocomplete="name" required></label>
    <label class="campo">¿Cómo pagas?<select id="pago">${(sucursal?.pais === "co" ? ["Efectivo", "Nequi", "Transferencia"] : ["Pago Móvil", "Efectivo en $", "Efectivo en Bs", "Zelle", "Punto de venta"]).map(p => `<option>${p}</option>`).join("")}</select></label>
    <div class="acciones-hoja"><button class="boton claro" value="cancel" formnovalidate>Seguir pidiendo</button><button class="boton wa" type="button" id="enviar">Enviar por WhatsApp</button></div>`;
  f.querySelectorAll(".quitar").forEach(b => b.onclick = () => {
    pedido.splice(+b.dataset.i, 1); guardar(); pintarPedidoBtn();
    if (pedido.length) abrirPedido(); else $("#d-pedido").close();
  });
  f.querySelectorAll('input[name="modo"]').forEach(r => r.onchange = () => { $("#campo-dir").hidden = r.value !== "Delivery" || !r.checked; });
  $("#enviar").onclick = enviar;
  if (!$("#d-pedido").open) $("#d-pedido").showModal();
}
function enviar() {
  const nombre = $("#nombre").value.trim();
  if (!nombre) { $("#nombre").reportValidity(); return; }
  const modo = document.querySelector('input[name="modo"]:checked').value;
  const dir = $("#dir").value.trim();
  if (modo === "Delivery" && !dir) { $("#dir").setCustomValidity("Escribe la dirección"); $("#dir").reportValidity(); $("#dir").setCustomValidity(""); return; }
  const lineas = pedido.map(l => `• ${l.cant} × ${ITEMS[l.id].nombre}${l.extra ? " (montaña doble)" : ""}${l.nota ? ` – ${l.nota}` : ""}: ${precio(lineaUsd(l))}`);
  const msg = [`¡Hola, Catire ${sucursal.nombre}! Quiero pedir:`, "", ...lineas, "", `Total: ${precio(totalUsd())}`,
    `${modo}${modo === "Delivery" ? `: ${dir}` : ""}`, `Pago: ${$("#pago").value}`, `Nombre: ${nombre}`].join("\n");
  const f = $("#f-pedido");
  f.innerHTML = `<h2>Listo para enviar</h2><p class="hoja-sub">Así le llega a la sucursal de ${sucursal.nombre}:</p>
    <div class="burbuja"></div>
    <div class="acciones-hoja"><button class="boton claro" value="cancel" formnovalidate>Volver</button>
    <a class="boton wa" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP_PRINCIPAL}?text=${encodeURIComponent(msg)}">Abrir WhatsApp</a></div>`;
  f.querySelector(".burbuja").textContent = msg;
}

// ---- Muestra con fecha límite: domingo 6 de diciembre, 23:59 hora de Venezuela ----
const CADUCA = new Date("2026-12-07T03:59:00Z");
if (Date.now() > CADUCA.getTime()) {
  const kabetek = ["34", "691", "236", "561"].join("");
  $("#caducada-wa").href = "https://wa.me/" + kabetek + "?text=" + encodeURIComponent("Hola Kabetek, vi la muestra de la carta de El Catire Hot Dogs y quiero hablar de ella.");
  $("#caducada").hidden = false; document.body.classList.add("cerrada");
}

// ---- Inicio (solo si la muestra sigue activa) ----
if (!document.body.classList.contains("cerrada")) {
  const porQR = new URLSearchParams(location.search).get("sucursal");
  const guardada = localStorage.getItem("ct-sucursal");
  pintarSucursales();
  elegirSucursal(porQR || guardada);
  if (!sucursal) setTimeout(() => $("#d-sucursal").showModal(), 900);
}
