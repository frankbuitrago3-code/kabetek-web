// Demo Honey'Tortas: encargo de tortas y carta con pedido por WhatsApp.
// Precios de ejemplo en pesos colombianos (el combo de ½ kg es el que publican: 75.000).
const WHATSAPP = "584247508717";
const CADUCA = new Date("2026-12-08T03:59:00Z"); // lunes 7 de diciembre, 23:59 hora de Venezuela

// ---------- Encargo de tortas ----------
const TIPOS = [
  { id: "personalizada", nombre: "Personalizada", desc: "Con la temática que quieras" },
  { id: "fria", nombre: "Torta fría", desc: "Con frutas, maní o galleta" },
  { id: "sencilla", nombre: "Sencilla", desc: "Crema y un mensaje" },
];
const TAMANOS = [
  { id: "medio", nombre: "½ kg", porciones: "8 a 10 porciones", base: { personalizada: 70000, fria: 45000, sencilla: 40000 } },
  { id: "kilo", nombre: "1 kg", porciones: "15 a 20 porciones", base: { personalizada: 120000, fria: 80000, sencilla: 70000 } },
  { id: "dos", nombre: "2 kg", porciones: "30 a 35 porciones", base: { personalizada: 220000, fria: 150000, sencilla: 130000 } },
  { id: "pisos", nombre: "De pisos", porciones: "Para fiestas grandes", base: null },
];
const BIZCOCHOS = ["Vainilla", "Chocolate", "Marmoleado", "Red velvet"];
const RELLENOS = ["Arequipe", "Crema pastelera", "Nutella", "Fresas con crema", "Sin relleno"];
const DIAS_ANTICIPACION = { personalizada: 3, fria: 1, sencilla: 1 };

// ---------- Carta ----------
const CATEGORIAS = [
  { id: "desayunos", nombre: "Desayunos", items: [
    { id: "criollo", foto: "desayuno.webp", nombre: "Desayuno criollo", desc: "Dos arepas, perico, carne mechada o pollo, jamón y queso.", precio: 18000, opciones: ["Carne mechada", "Pollo desmechado"] },
    { id: "empanadas", foto: "empanadas.webp", nombre: "Empanada", desc: "Crujiente, recién hecha, con salsa de la casa.", precio: 3500 },
    { id: "cachito", foto: "cachito.webp", nombre: "Cachito de jamón y queso", desc: "Horneado aquí todas las mañanas.", precio: 4000 },
    { id: "tequenos", foto: "tequenos.webp", nombre: "Tequeños (5)", desc: "Elige el relleno.", precio: 9000, opciones: ["Queso", "Jamón y queso", "Queso con orégano", "Bocadillo con queso"] },
    { id: "mixto", foto: "mixto.webp", nombre: "Sándwich mixto", desc: "Pan tostado a la plancha con jamón y queso.", precio: 9000 },
    { id: "combo-cafe", foto: "cafe-cachito.webp", nombre: "Café con dos cachitos", desc: "Para arrancar el día.", precio: 10000 },
  ]},
  { id: "meriendas", nombre: "Meriendas", items: [
    { id: "cheesecake", foto: "cheesecake.webp", nombre: "Cheesecake de Nutella", desc: "Base de galleta y chocolate por encima.", precio: 10000 },
    { id: "chocolate", foto: "torta-chocolate.webp", nombre: "Torta de chocolate", desc: "Porción de tres capas con arequipe.", precio: 8000 },
    { id: "milhojas", foto: "milhojas.webp", nombre: "Milhojas", desc: "Hojaldre, crema pastelera y arequipe.", precio: 9000 },
    { id: "brownie", foto: "brownie-helado.webp", nombre: "Brownie con helado", desc: "Brownie tibio, helado y chocolate.", precio: 12000 },
    { id: "bombas", foto: "bombas.webp", nombre: "Bomba de chocolate", desc: "Rellena y cubierta, con lluvia o caramelos de colores.", precio: 6000, opciones: ["Con caramelos de colores", "Con lluvia de chocolate"] },
    { id: "cookie", foto: "cookie-pistacho.webp", nombre: "Galleta gigante", desc: "Chispas de chocolate o pistacho.", precio: 6000, opciones: ["Chispas de chocolate", "Pistacho"] },
    { id: "fresas", foto: "fresas-crema.webp", nombre: "Fresas con crema", desc: "En vaso, con chocolate.", precio: 12000 },
  ]},
  { id: "bebidas", nombre: "Bebidas", items: [
    { id: "malteada", foto: "malteada-oreo.webp", nombre: "Malteada", desc: "Con bola de helado y chocolate.", precio: 14000, opciones: ["Oreo", "Fresa", "Café"] },
    { id: "merengada", foto: "merengada.webp", nombre: "Merengada de fresa sin azúcar", desc: "Con leche deslactosada.", precio: 10000 },
    { id: "guanabana", foto: "guanabana.webp", nombre: "Merengada de guanábana", desc: "El sabor nuevo de la casa.", precio: 10000 },
    { id: "jugo", foto: "jugo.webp", nombre: "Jugo natural", desc: "Pregunta por la fruta del día.", precio: 6000 },
    { id: "limonada", foto: "limonada.webp", nombre: "Limonada frappé", desc: "Bien fría.", precio: 6000 },
    { id: "capuccino", foto: "capuccino.webp", nombre: "Capuchino de pistacho", desc: "Con borde de pistacho.", precio: 9000 },
  ]},
  { id: "combos", nombre: "Combos de torta", items: [
    { id: "combo-medio", foto: "combo.webp", nombre: "Combo ½ kg", desc: "Torta fría de ½ kg, gelatina, quesillo y refresco de 2 litros.", precio: 75000, estrella: true },
    { id: "combo-kilo", foto: "combo-tortas.webp", nombre: "Combo 1 kg", desc: "Torta a tu elección de 1 kg, gelatina, quesillo y refresco de 2 litros.", precio: 115000 },
  ]},
];
const ITEMS = Object.fromEntries(CATEGORIAS.flatMap(c => c.items.map(i => [i.id, i])));

const $ = s => document.querySelector(s);
const FOTOS = document.body.dataset.fotos || "fotos/"; // la versión B vive en b/ y usa ../fotos/
const pesos = n => "$" + Math.round(n).toLocaleString("es-CO") ;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const enlaceWa = (texto, numero = WHATSAPP) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
const params = new URLSearchParams(location.search);
const mesa = /^\d{1,3}$/.test(params.get("mesa") || "") ? params.get("mesa") : null;

// ---------- Formulario de torta ----------
const torta = { tipo: "personalizada", tamano: "medio" };

function pintarChips() {
  const grupos = { tipo: TIPOS, tamano: TAMANOS };
  document.querySelectorAll(".chips").forEach(caja => {
    const campo = caja.dataset.campo;
    caja.setAttribute("role", "radiogroup");
    caja.innerHTML = grupos[campo].map(o => `
      <button type="button" class="chip" role="radio" aria-checked="${torta[campo] === o.id}" data-id="${o.id}">
        <b>${o.nombre}</b><small>${campo === "tipo" ? o.desc : o.porciones}</small>
      </button>`).join("");
    caja.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
      torta[campo] = b.dataset.id;
      pintarChips(); actualizarTorta();
    }));
  });
}

function fechaMinima() {
  const d = new Date();
  d.setDate(d.getDate() + DIAS_ANTICIPACION[torta.tipo]);
  return d.toISOString().slice(0, 10);
}

function precioTorta() {
  const t = TAMANOS.find(x => x.id === torta.tamano);
  return t.base ? t.base[torta.tipo] : null;
}

function actualizarTorta() {
  const fecha = $("#fecha");
  fecha.min = fechaMinima();
  if (!fecha.value || fecha.value < fecha.min) fecha.value = fecha.min;
  const p = precioTorta();
  $("#precio-torta").textContent = p ? "desde " + pesos(p) : "Te lo cotizamos";
  $(".nota-fecha").textContent = torta.tipo === "personalizada"
    ? "Las personalizadas se encargan con al menos 3 días de anticipación."
    : "Las tortas frías y sencillas, con un día de anticipación.";
}

function fechaBonita(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d).toLocaleDateString("es-VE", { weekday: "long", day: "numeric", month: "long" });
}

function enviarTorta(e) {
  e.preventDefault();
  const err = $("#error-torta");
  const cliente = $("#cliente").value.trim();
  const fecha = $("#fecha").value;
  const domicilio = $("#entrega").value === "domicilio";
  const direccion = $("#direccion").value.trim();
  if (!cliente) { err.textContent = "Escribe tu nombre para saber quién encarga."; $("#cliente").focus(); return; }
  if (!fecha || fecha < fechaMinima()) { err.textContent = "Elige una fecha con la anticipación indicada."; $("#fecha").focus(); return; }
  if (domicilio && !direccion) { err.textContent = "Escribe la dirección de entrega."; $("#direccion").focus(); return; }
  err.textContent = "";
  const tipo = TIPOS.find(t => t.id === torta.tipo), tam = TAMANOS.find(t => t.id === torta.tamano);
  const p = precioTorta();
  const lineas = [
    "¡Hola, Honey'Tortas! Quiero encargar una torta 🎂", "",
    `• Tipo: ${tipo.nombre}`,
    `• Tamaño: ${tam.nombre} (${tam.porciones.toLowerCase()})`,
    `• Bizcocho: ${$("#bizcocho").value} · Relleno: ${$("#relleno").value}`,
  ];
  const tem = $("#tematica").value.trim(), nom = $("#nombre-torta").value.trim(), edad = $("#edad").value.trim();
  if (tem) lineas.push(`• Temática: ${tem}`);
  if (nom || edad) lineas.push(`• En la torta: ${[nom, edad && edad + " años"].filter(Boolean).join(", ")}`);
  lineas.push(`• Para el ${fechaBonita(fecha)}`);
  lineas.push(domicilio ? `• A domicilio: ${direccion}` : "• Retiro en el local");
  if (p) lineas.push("", `Precio aproximado: desde ${pesos(p)}`);
  lineas.push("", `Soy ${cliente}. Les envío la foto de referencia por aquí.`);
  window.open(enlaceWa(lineas.join("\n")), "_blank", "noopener");
}

// ---------- Carta y pedido ----------
let pedido = [];
try { pedido = JSON.parse(sessionStorage.getItem("ht-pedido")) || []; } catch { pedido = []; }
const guardar = () => sessionStorage.setItem("ht-pedido", JSON.stringify(pedido));
let categoria = CATEGORIAS[0].id;

function pintarPestanas() {
  $("#pestanas").innerHTML = CATEGORIAS.map(c =>
    `<button type="button" data-id="${c.id}" aria-pressed="${c.id === categoria}">${c.nombre}</button>`).join("");
  $("#pestanas").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    categoria = b.dataset.id; pintarPestanas(); pintarCarta();
  }));
}

function pintarCarta() {
  const cat = CATEGORIAS.find(c => c.id === categoria);
  $("#lista").innerHTML = cat.items.map(i => `
    <article class="plato${i.estrella ? " estrella" : ""}">
      <img src="${FOTOS}${i.foto}" alt="${esc(i.nombre)}" loading="lazy">
      <div class="plato-txt">
        <h3>${esc(i.nombre)}</h3>
        <p>${esc(i.desc)}</p>
        <div class="plato-pie">
          <b>${pesos(i.precio)}</b>
          <button type="button" class="mas" data-id="${i.id}" aria-label="Añadir ${esc(i.nombre)}">Añadir</button>
        </div>
      </div>
    </article>`).join("");
  $("#lista").querySelectorAll(".mas").forEach(b => b.addEventListener("click", () => abrirPlato(b.dataset.id)));
}

function abrirPlato(id) {
  const i = ITEMS[id];
  let cantidad = 1;
  const f = $("#f-plato");
  f.innerHTML = `
    <img class="hoja-foto" src="${FOTOS}${i.foto}" alt="">
    <h2>${esc(i.nombre)}</h2>
    <p class="hoja-sub">${esc(i.desc)}</p>
    ${i.opciones ? `<fieldset class="opciones"><legend>Elige</legend>${i.opciones.map((o, n) =>
      `<label><input type="radio" name="op" value="${esc(o)}" ${n ? "" : "checked"}> ${esc(o)}</label>`).join("")}</fieldset>` : ""}
    <label class="nota-plato">Nota (opcional)<input name="nota" maxlength="60" placeholder="Ej.: sin salsa"></label>
    <div class="cantidad">
      <button type="button" data-d="-1" aria-label="Menos">−</button><output id="cant">1</output><button type="button" data-d="1" aria-label="Más">+</button>
    </div>
    <div class="hoja-acciones">
      <button value="cancelar" class="boton boton-claro">Cancelar</button>
      <button value="ok" class="boton" id="btn-anadir">Añadir · ${pesos(i.precio)}</button>
    </div>`;
  f.querySelectorAll(".cantidad button").forEach(b => b.addEventListener("click", () => {
    cantidad = Math.max(1, Math.min(20, cantidad + Number(b.dataset.d)));
    $("#cant").textContent = cantidad;
    $("#btn-anadir").textContent = `Añadir · ${pesos(i.precio * cantidad)}`;
  }));
  const d = $("#d-plato");
  d.onclose = () => {
    if (d.returnValue !== "ok") return;
    const opcion = f.querySelector("input[name=op]:checked")?.value || "";
    const nota = f.querySelector("input[name=nota]").value.trim();
    const igual = pedido.find(p => p.id === id && p.opcion === opcion && p.nota === nota);
    if (igual) igual.cantidad += cantidad; else pedido.push({ id, opcion, nota, cantidad });
    guardar(); pintarPedidoBtn();
  };
  d.returnValue = "";
  d.showModal();
}

const totalPedido = () => pedido.reduce((s, p) => s + ITEMS[p.id].precio * p.cantidad, 0);

function pintarPedidoBtn() {
  const n = pedido.reduce((s, p) => s + p.cantidad, 0);
  $("#pedido-btn").hidden = n === 0;
  $("#pedido-num").textContent = n;
  $("#pedido-total").textContent = pesos(totalPedido());
}

function textoPedido(modo, nombre) {
  const lineas = [`¡Hola, Honey'Tortas! Quiero hacer este pedido${modo === "mesa" ? ` desde la mesa ${mesa}` : ""}:`, ""];
  pedido.forEach(p => {
    const i = ITEMS[p.id];
    lineas.push(`• ${p.cantidad} × ${i.nombre}${p.opcion ? ` (${p.opcion})` : ""} — ${pesos(i.precio * p.cantidad)}`);
    if (p.nota) lineas.push(`   Nota: ${p.nota}`);
  });
  lineas.push("", `Total: ${pesos(totalPedido())}`);
  if (modo === "llevar") lineas.push("Para recoger en el local.");
  if (nombre) lineas.push(`A nombre de: ${nombre}`);
  return lineas.join("\n");
}

function abrirPedido() {
  const f = $("#f-pedido");
  const modos = mesa ? [["mesa", `En la mesa ${mesa}`], ["llevar", "Para llevar"]] : [["llevar", "Para recoger en el local"]];
  f.innerHTML = `
    <h2>Tu pedido</h2>
    <ul class="lineas">${pedido.map((p, n) => {
      const i = ITEMS[p.id];
      return `<li><span>${p.cantidad} × ${esc(i.nombre)}${p.opcion ? `<small>${esc(p.opcion)}</small>` : ""}${p.nota ? `<small>Nota: ${esc(p.nota)}</small>` : ""}</span>
        <b>${pesos(i.precio * p.cantidad)}</b><button type="button" class="quitar" data-n="${n}" aria-label="Quitar">✕</button></li>`;
    }).join("")}</ul>
    <p class="total"><span>Total</span><b>${pesos(totalPedido())}</b></p>
    <fieldset class="opciones"><legend>¿Dónde lo comes?</legend>${modos.map(([v, t], n) =>
      `<label><input type="radio" name="modo" value="${v}" ${n ? "" : "checked"}> ${t}</label>`).join("")}</fieldset>
    <label>Tu nombre (opcional)<input name="nombre" maxlength="40"></label>
    <div class="burbuja" id="burbuja"></div>
    <div class="hoja-acciones">
      <button value="cerrar" class="boton boton-claro">Seguir pidiendo</button>
      <a class="boton" id="enviar-pedido" target="_blank" rel="noopener">Enviar por WhatsApp</a>
    </div>`;
  const refrescar = () => {
    const modo = f.querySelector("input[name=modo]:checked").value;
    const texto = textoPedido(modo, f.querySelector("input[name=nombre]").value.trim());
    $("#burbuja").textContent = texto;
    $("#enviar-pedido").href = enlaceWa(texto);
  };
  f.querySelectorAll("input").forEach(x => x.addEventListener("input", refrescar));
  f.querySelectorAll(".quitar").forEach(b => b.addEventListener("click", () => {
    pedido.splice(Number(b.dataset.n), 1); guardar(); pintarPedidoBtn();
    if (pedido.length) abrirPedido(); else $("#d-pedido").close();
  }));
  refrescar();
  if (!$("#d-pedido").open) { $("#d-pedido").showModal(); document.activeElement?.blur(); }
}

// ---------- Arranque ----------
if (new Date() > CADUCA) {
  document.body.classList.add("cerrada");
  $("#caducada").hidden = false;
  $("#caducada-wa").href = enlaceWa("Hola, Kabetek. Vi la muestra de Honey'Tortas y me gustaría saber más.", ["34", "691", "236", "561"].join(""));
}
if (!document.body.classList.contains("cerrada")) {
  $("#bizcocho").innerHTML = BIZCOCHOS.map(b => `<option>${b}</option>`).join("");
  $("#relleno").innerHTML = RELLENOS.map(r => `<option>${r}</option>`).join("");
  $("#entrega").addEventListener("change", e => { $("#caja-direccion").hidden = e.target.value !== "domicilio"; });
  $("#f-torta").addEventListener("submit", enviarTorta);
  pintarChips(); actualizarTorta();
  pintarPestanas(); pintarCarta(); pintarPedidoBtn();
  $("#pedido-btn").addEventListener("click", abrirPedido);
  $("#wa-directo").href = enlaceWa("¡Hola, Honey'Tortas! Tengo una consulta.");
  if (mesa) {
    $("#mesa-aviso").hidden = false;
    $("#mesa-aviso").textContent = `Estás en la mesa ${mesa}: pide desde aquí y te lo llevamos.`;
  }
}
