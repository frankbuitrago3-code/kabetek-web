/* El Carrito · carta digital (demo de Kabetek). */
{
  const TASA = 100; // Bs por $ (de ejemplo; el negocio la cambia cada día)
  const HORARIO = { dias: [0, 1, 2, 3, 4, 5, 6], abre: 17, cierra: 24, texto: "Todos los días · 5 pm a 1 am" };

  const CATEGORIAS = [
    { id: "perros", nombre: "Perros calientes", foto: "perro-especial", nota: "Con repollo, papitas, salsas y queso rallado" },
    { id: "hamburguesas", nombre: "Hamburguesas", foto: "hamburguesa-doble", nota: "Carne de 150 g a la plancha, pan artesanal" },
    { id: "cachapas", nombre: "Cachapas", foto: "cachapa-queso", nota: "De maíz tierno, hechas en budare" },
    { id: "combos", nombre: "Combos", foto: "combo-burger", nota: "Comes más, pagas menos" },
    { id: "acompanantes", nombre: "Para acompañar", foto: "papas", nota: "Lo que nunca falta al lado" },
    { id: "bebidas", nombre: "Bebidas", foto: "malta-refresco", nota: "Bien frías" },
  ];
  const PRODUCTOS = [
    { id: "perro-sencillo", cat: "perros", n: "Perro sencillo", d: "Salchicha, repollo, cebolla, papitas trituradas y salsas rosada, mostaza y kétchup.", p: 1.5, foto: "perro-sencillo" },
    { id: "perro-especial", cat: "perros", n: "Perro especial", d: "Con tocineta crujiente, queso amarillo derretido y queso blanco rallado.", p: 2.5, foto: "perro-especial", tag: "Más pedido" },
    { id: "perro-polaco", cat: "perros", n: "Perro polaco", d: "Salchicha polaca, maíz dulce, queso de año y salsa de ajo.", p: 3.5, foto: "perro-polaco" },
    { id: "hamb-sencilla", cat: "hamburguesas", n: "Hamburguesa sencilla", d: "Carne, queso amarillo, lechuga, tomate y papitas trituradas.", p: 3.5, foto: "hamburguesa-sencilla" },
    { id: "hamb-doble", cat: "hamburguesas", n: "Doble carne", d: "Dos carnes, doble queso, tocineta y salsas de la casa.", p: 5.5, foto: "hamburguesa-doble" },
    { id: "la-bestia", cat: "hamburguesas", n: "La Bestia", d: "Doble carne, chuleta ahumada, jamón, huevo frito, queso amarillo, tocineta y papitas.", p: 7.5, foto: "la-bestia", tag: "La más grande" },
    { id: "cachapa-queso", cat: "cachapas", n: "Cachapa con queso de mano", d: "La clásica: mantequilla y una buena lonja de queso de mano.", p: 4, foto: "cachapa-queso", tag: "Favorita" },
    { id: "cachapa-cochino", cat: "cachapas", n: "Cachapa con cochino frito", d: "Con queso de mano y cochino frito crujiente.", p: 6, foto: "cachapa-cochino" },
    { id: "combo-burger", cat: "combos", n: "Combo burger", d: "Doble carne + papas fritas + refresco o malta.", p: 7.5, foto: "combo-burger", tag: "Ahorras $1,50", opciones: ["Refresco", "Malta"] },
    { id: "combo-perros", cat: "combos", n: "Combo perros", d: "Dos perros especiales + refresco o malta.", p: 5.5, foto: "perro-especial", opciones: ["Refresco", "Malta"] },
    { id: "combo-bestia", cat: "combos", n: "Combo Bestia", d: "La Bestia + papas fritas + papelón con limón.", p: 10, foto: "la-bestia" },
    { id: "papas", cat: "acompanantes", n: "Papas fritas", d: "Ración grande, crujientes, con salsa de la casa.", p: 2, foto: "papas" },
    { id: "tequenos", cat: "acompanantes", n: "Tequeños (6)", d: "Rellenos de queso blanco, con salsa de ajo.", p: 3, foto: "tequenos" },
    { id: "malta-refresco", cat: "bebidas", n: "Malta o refresco", d: "Bien frío. Tú eliges.", p: 1.2, foto: "malta-refresco", opciones: ["Malta", "Refresco de cola"] },
    { id: "papelon", cat: "bebidas", n: "Papelón con limón", d: "Natural, hecho cada día.", p: 1.5, foto: "papelon" },
  ];
  const MAS_PEDIDO = ["perro-especial", "la-bestia", "cachapa-queso", "tequenos", "combo-burger"];

  /* ---------- utilidades ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const foto = (n) => `fotos/${n}.webp`;
  const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const num = (n) => new Intl.NumberFormat("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  const usd = (n) => `$${num(n)}`;
  const bs = (n) => `Bs ${num(n * TASA)}`;
  let moneda = leer("carrito-moneda", "usd");
  const precio = (n) => (moneda === "bs" ? bs(n) : usd(n));
  const otro = (n) => (moneda === "bs" ? usd(n) : bs(n));
  const producto = (id) => PRODUCTOS.find((p) => p.id === id);

  /* ---------- pedido ---------- */
  let pedido = leer("carrito-pedido", []);
  const total = () => pedido.reduce((t, l) => t + producto(l.id).p * l.c, 0);
  const unidades = () => pedido.reduce((t, l) => t + l.c, 0);
  const guardarPedido = () => { guardar("carrito-pedido", pedido); pintarContadores(); };
  const agregar = (id, op = "", c = 1) => {
    const l = pedido.find((x) => x.id === id && x.op === op);
    if (l) l.c += c; else pedido.push({ id, op, c });
    guardarPedido();
  };

  /* ---------- tarjetas ---------- */
  const tarjetaProducto = (p, i = 0) => `<article class="producto" data-abrir="${p.id}" tabindex="0" role="button" aria-label="${esc(p.n)}, ${usd(p.p)}" style="--i:${i}">
      ${p.tag ? `<span class="etiqueta">${esc(p.tag)}</span>` : ""}
      <img src="${foto(p.foto)}" alt="" width="640" height="640" loading="lazy">
      <b>${esc(p.n)}</b><span class="desc">${esc(p.d)}</span>
      <div class="pie"><span class="precio" data-p="${p.p}">${precio(p.p)}</span><button class="mas" type="button" data-mas="${p.id}" aria-label="Agregar ${esc(p.n)}">+</button></div>
    </article>`;

  /* ---------- vistas ---------- */
  const ahora = new Date(Date.now() - 4 * 3600e3);
  const hora = ahora.getUTCHours() + ahora.getUTCMinutes() / 60;
  const abierto = HORARIO.dias.includes(ahora.getUTCDay()) && hora >= HORARIO.abre && hora < HORARIO.cierra;
  const app = $("#app");

  const vistaInicio = () => {
    const estrella = producto("la-bestia");
    app.innerHTML = `<div class="vista">
      <section class="portada">
        <div class="envoltura">
          <div>
            <h1>Perros, burgers <em>y cachapas.</em></h1>
            <p>Como los del carrito de la esquina, pero ahora te los llevamos a tu casa. Pide aquí en dos toques.</p>
            <div class="estado"><span class="${abierto ? "abierto" : "cerrado"}">${abierto ? "Abierto ahora" : "Cerrado ahora"}</span><span>${HORARIO.texto}</span><span>Delivery y para llevar</span></div>
          </div>
          <button class="plato-portada" type="button" data-abrir="la-bestia" aria-label="Ver La Bestia">
            <img src="${foto(estrella.foto)}" alt="Hamburguesa La Bestia" width="640" height="640">
            <span class="precio-pegatina"><span><small>La Bestia</small><span data-p="${estrella.p}">${precio(estrella.p)}</span></span></span>
          </button>
        </div>
        <svg class="ola" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 34c160-28 320-28 480 0s320 28 480 0 320-28 480 0v26H0Z"/></svg>
      </section>
      <section class="seccion fondo-ola"><div class="envoltura">
        <h2>¿Qué se te antoja?</h2>
        <div class="categorias escalonado">${CATEGORIAS.map((c, i) => `<button class="categoria" type="button" data-cat="${c.id}" style="--i:${i}">
          <img src="${foto(c.foto)}" alt="" width="640" height="640" loading="lazy"><b>${esc(c.nombre)}</b><small>${PRODUCTOS.filter((p) => p.cat === c.id).length} opciones</small></button>`).join("")}</div>
      </div></section>
      <section class="seccion"><div class="envoltura">
        <h2>Lo más pedido</h2>
        <div class="carrusel-caja">
          <button class="flecha izq" type="button" data-desliza="-1" aria-label="Anteriores" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
          <div class="carrusel">${MAS_PEDIDO.map((id) => tarjetaProducto(producto(id))).join("")}</div>
          <button class="flecha der" type="button" data-desliza="1" aria-label="Siguientes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>
        </div>
      </div></section>
    </div>`;
    prepararCarrusel();
  };

  /* ---------- carrusel: flechas y arrastre con el ratón ---------- */
  const prepararCarrusel = () => {
    const c = $(".carrusel");
    if (!c) return;
    const izq = $(".flecha.izq"), der = $(".flecha.der");
    const actualizar = () => {
      izq.disabled = c.scrollLeft < 8;
      const final = c.scrollLeft + c.clientWidth >= c.scrollWidth - 8;
      der.disabled = final;
      c.classList.toggle("al-final", final);
    };
    c.addEventListener("scroll", actualizar, { passive: true });
    actualizar();
    let x0 = 0, s0 = 0, movido = false, activo = false;
    c.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; activo = true; movido = false; x0 = e.clientX; s0 = c.scrollLeft; });
    window.addEventListener("pointermove", (e) => {
      if (!activo) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 5) { movido = true; c.classList.add("arrastrando"); }
      if (movido) c.scrollLeft = s0 - dx;
    });
    window.addEventListener("pointerup", () => { if (!activo) return; activo = false; c.classList.remove("arrastrando"); });
    // si se arrastró, el clic al soltar no abre el producto
    c.addEventListener("click", (e) => { if (movido) { e.stopPropagation(); e.preventDefault(); movido = false; } }, true);
  };

  /* ---------- animaciones: fotos que vuelan ---------- */
  const volar = (img, destino, { duracion = 650, arco = 0, final = 1, desvanecer = false } = {}) => {
    const o = img.getBoundingClientRect();
    const clon = document.createElement("img");
    clon.src = img.currentSrc || img.src;
    clon.className = "volando";
    Object.assign(clon.style, { left: o.left + "px", top: o.top + "px", width: o.width + "px", height: o.height + "px" });
    document.body.appendChild(clon);
    const dx = destino.left + destino.width / 2 - (o.left + o.width / 2);
    const dy = destino.top + destino.height / 2 - (o.top + o.height / 2);
    const escala = (destino.width / o.width) * final;
    const anim = clon.animate([
      { transform: "translate(0,0) scale(1) rotate(0)", opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - arco}px) scale(${((1 + escala) / 2) * 1.1}) rotate(${arco ? -12 : 0}deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(${escala}) rotate(0)`, opacity: desvanecer ? 0 : 1 },
    ], { duration: duracion, easing: "cubic-bezier(.45,.05,.35,1)", fill: "forwards" });
    // Termina cuando acaba la animación o, por seguridad, poco después aunque el navegador no avise.
    return new Promise((ok) => {
      let hecho = false;
      const fin = () => { if (!hecho) { hecho = true; ok(clon); } };
      anim.finished.then(fin, fin);
      setTimeout(fin, duracion + 120);
    });
  };
  const brincar = (el, fuerza = 1.25) => el?.animate([{ transform: "scale(1)" }, { transform: `scale(${fuerza}) rotate(-6deg)` }, { transform: "scale(.92)" }, { transform: "scale(1)" }], { duration: 520, easing: "cubic-bezier(.3,1.5,.5,1)" });
  const alaBolsa = (img) => {
    if (!img) return;
    const bolsa = $(".bolsa");
    volar(img, bolsa.getBoundingClientRect(), { duracion: 750, arco: 160, final: 0.5, desvanecer: true }).then((clon) => {
      clon.remove(); brincar(bolsa, 1.2); brincar($(".bolsa .num"), 1.6);
    });
  };

  const vistaCategoria = (id) => {
    const c = CATEGORIAS.find((x) => x.id === id) || CATEGORIAS[0];
    app.innerHTML = `<div class="vista"><section class="seccion"><div class="envoltura">
      <div class="cabeza-cat"><button class="volver" type="button" data-ir="" aria-label="Volver a las categorías"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div><h2>${esc(c.nombre)}</h2><p>${esc(c.nota)}</p></div></div>
      <nav class="pestanas" aria-label="Categorías">${CATEGORIAS.map((x) => `<button type="button" data-cat="${x.id}" aria-current="${x.id === c.id}">${esc(x.nombre)}</button>`).join("")}</nav>
      <div class="productos escalonado">${PRODUCTOS.filter((p) => p.cat === c.id).map((p, i) => tarjetaProducto(p, i)).join("")}</div>
    </div></section></div>`;
    $(".pestanas [aria-current=true]")?.scrollIntoView({ inline: "center", block: "nearest" });
  };

  const enrutar = () => {
    const ruta = location.hash.replace(/^#\/?/, "");
    if (ruta.startsWith("c/")) vistaCategoria(ruta.slice(2)); else vistaInicio();
    window.scrollTo({ top: 0 });
  };
  window.addEventListener("hashchange", enrutar);

  /* ---------- hojas inferiores ---------- */
  const velo = $("#velo");
  let antesDeAbrir = null;
  const abrirHoja = (html) => {
    antesDeAbrir = document.activeElement;
    velo.innerHTML = `<div class="hoja" role="dialog" aria-modal="true"><div class="asa"></div><button class="cerrar" type="button" aria-label="Cerrar">×</button>${html}</div>`;
    velo.hidden = false;
    document.body.style.overflow = "hidden";
    $(".cerrar", velo).focus();
  };
  const cerrarHoja = () => { velo.hidden = true; velo.innerHTML = ""; document.body.style.overflow = ""; antesDeAbrir?.focus?.(); };
  velo.addEventListener("click", (e) => { if (e.target === velo || e.target.closest(".cerrar")) cerrarHoja(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !velo.hidden) cerrarHoja(); });

  const hojaProducto = (id, origen) => {
    const p = producto(id);
    let cant = 1;
    abrirHoja(`<img class="foto-grande" src="${foto(p.foto)}" alt="${esc(p.n)}" width="640" height="640">
      <h3>${esc(p.n)}</h3><p class="desc">${esc(p.d)}</p>
      <div class="precios"><span class="precio">${precio(p.p)}</span><span class="otro">${otro(p.p)}</span></div>
      ${p.opciones ? `<div class="opciones" role="radiogroup" aria-label="Elige">${p.opciones.map((o, i) => `<label><input type="radio" name="op" value="${esc(o)}" ${i === 0 ? "checked" : ""}><span>${esc(o)}</span></label>`).join("")}</div>` : ""}
      <div class="fila-agregar"><div class="cantidad"><button type="button" data-cant="-1" aria-label="Uno menos">−</button><b>1</b><button type="button" data-cant="1" aria-label="Uno más">+</button></div>
      <button class="boton" type="button" data-agregar>Agregar · <span>${precio(p.p)}</span></button></div>`);
    const hoja = $(".hoja", velo);
    const grande = $(".foto-grande", hoja);
    if (origen) {
      grande.style.opacity = "0";
      requestAnimationFrame(() => volar(origen, grande.getBoundingClientRect(), { duracion: 520 }).then((clon) => {
        grande.style.opacity = "1"; clon.remove();
        grande.animate([{ transform: "scale(1)" }, { transform: "scale(1.06) rotate(-2deg)" }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
      }));
    }
    hoja.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cant]");
      if (b) { cant = Math.max(1, cant + Number(b.dataset.cant)); $(".cantidad b", hoja).textContent = cant; $("[data-agregar] span", hoja).textContent = precio(p.p * cant); brincar($(".cantidad b", hoja), 1.5); }
      if (e.target.closest("[data-agregar]")) {
        agregar(p.id, $("input[name=op]:checked", hoja)?.value || "", cant);
        alaBolsa(grande);
        cerrarHoja();
      }
    });
  };

  const hojaPedido = () => {
    if (!pedido.length) { abrirHoja(`<h3>Tu pedido</h3><p class="desc">Todavía no has agregado nada. ¡Échale un ojo a Lo más pedido!</p>`); return; }
    abrirHoja(`<h3>Tu pedido</h3>
      ${pedido.map((l, i) => { const p = producto(l.id); return `<div class="linea"><img src="${foto(p.foto)}" alt=""><div><b>${esc(p.n)}</b>${l.op ? `<small>${esc(l.op)}</small>` : ""}<small>${usd(p.p)} c/u</small></div>
        <div class="cantidad"><button type="button" data-i="${i}" data-d="-1" aria-label="Quitar uno">−</button><b>${l.c}</b><button type="button" data-i="${i}" data-d="1" aria-label="Agregar uno">+</button></div></div>`; }).join("")}
      <div class="total"><span>Total</span><span>${usd(total())}</span></div><div class="total"><small>Equivale a</small><small>${bs(total())}</small></div>
      <form class="campos" id="datos">
        <label>Tu nombre<input name="nombre" required autocomplete="name"></label>
        <label>Entrega<select name="entrega"><option>Delivery</option><option>Paso a buscarlo</option></select></label>
        <label class="dir">Dirección<input name="direccion" autocomplete="street-address" placeholder="Urbanización, calle, casa"></label>
        <label>Pago<select name="pago"><option>Pago Móvil</option><option>Efectivo en $</option><option>Zelle</option><option>Punto de venta</option></select></label>
        <button class="boton wa" type="submit">Enviar pedido por WhatsApp</button>
      </form>`);
    const hoja = $(".hoja", velo);
    hoja.addEventListener("click", (e) => {
      const b = e.target.closest("[data-d]");
      if (!b) return;
      const l = pedido[b.dataset.i];
      l.c += Number(b.dataset.d);
      if (l.c <= 0) pedido.splice(b.dataset.i, 1);
      guardarPedido(); hojaPedido();
    });
    const f = $("#datos", hoja);
    f.entrega.addEventListener("change", () => { $(".dir", hoja).hidden = f.entrega.value !== "Delivery"; });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const lineas = pedido.map((l) => `• ${l.c} x ${producto(l.id).n}${l.op ? ` (${l.op})` : ""} — ${usd(producto(l.id).p * l.c)}`).join("\n");
      const msg = `¡Hola El Carrito! Quiero pedir:\n\n${lineas}\n\nTotal: ${usd(total())} (${bs(total())})\nNombre: ${f.nombre.value}\nEntrega: ${f.entrega.value}${f.entrega.value === "Delivery" && f.direccion.value ? `\nDirección: ${f.direccion.value}` : ""}\nPago: ${f.pago.value}`;
      abrirHoja(`<h3>Así le llega al local</h3><p class="desc">Es una carta de ejemplo, así que no se envía nada. En la carta real, este mensaje llega directo al WhatsApp del negocio:</p>
        <div class="burbuja">${esc(msg)}</div>
        <a class="boton" href="../../contacto.html" style="width:100%">Quiero una carta así para mi negocio</a>
        <button class="boton claro" type="button" data-vaciar>Vaciar el pedido y seguir probando</button>`);
      $("[data-vaciar]", velo).addEventListener("click", () => { pedido = []; guardarPedido(); cerrarHoja(); });
    });
  };

  /* ---------- contadores y moneda ---------- */
  const barraPedido = $("#barra-pedido");
  const pintarContadores = () => {
    const n = unidades();
    $(".bolsa .num").textContent = n;
    $(".bolsa .num").hidden = n === 0;
    barraPedido.hidden = n === 0;
    barraPedido.querySelector(".resumen").textContent = `${n} ${n === 1 ? "producto" : "productos"} · ${precio(total())}`;
  };
  const pintarMoneda = () => {
    document.querySelectorAll(".moneda button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.m === moneda)));
    document.querySelectorAll("[data-p]").forEach((el) => { el.textContent = precio(Number(el.dataset.p)); });
    pintarContadores();
  };
  document.querySelectorAll(".moneda button").forEach((b) => b.addEventListener("click", () => { moneda = b.dataset.m; guardar("carrito-moneda", moneda); pintarMoneda(); }));

  /* ---------- clics generales ---------- */
  document.addEventListener("click", (e) => {
    const mas = e.target.closest("[data-mas]");
    if (mas) {
      e.stopPropagation();
      const p = producto(mas.dataset.mas);
      if (p.opciones) { hojaProducto(p.id); return; }
      agregar(p.id);
      alaBolsa(mas.closest(".producto")?.querySelector("img"));
      brincar(mas, 1.3);
      mas.classList.add("ok"); mas.textContent = "✓";
      setTimeout(() => { mas.classList.remove("ok"); mas.textContent = "+"; }, 900);
      return;
    }
    const cat = e.target.closest("[data-cat]");
    if (cat) {
      const img = cat.querySelector("img");
      if (img) {
        cat.animate([{ transform: "scale(1)" }, { transform: "scale(.93)" }, { transform: "scale(1.03)" }, { transform: "scale(1)" }], { duration: 380, easing: "ease-out" });
        const destino = { left: innerWidth / 2 - 90, top: 40, width: 180, height: 180 };
        volar(img, destino, { duracion: 480, arco: 60, desvanecer: true }).then((clon) => clon.remove());
        setTimeout(() => { location.hash = `#/c/${cat.dataset.cat}`; }, 300);
      } else location.hash = `#/c/${cat.dataset.cat}`;
      return;
    }
    const desliza = e.target.closest("[data-desliza]");
    if (desliza) { const c = $(".carrusel"); c.scrollBy({ left: Number(desliza.dataset.desliza) * c.clientWidth * 0.8 }); return; }
    const ir = e.target.closest("[data-ir]");
    if (ir) { location.hash = "#/"; return; }
    const abrir = e.target.closest("[data-abrir]");
    if (abrir && !e.target.closest(".hoja")) hojaProducto(abrir.dataset.abrir, abrir.querySelector("img"));
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target.closest?.("[data-abrir][role=button]");
    if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); hojaProducto(t.dataset.abrir); }
  });
  $(".bolsa").addEventListener("click", hojaPedido);
  barraPedido.addEventListener("click", hojaPedido);
  $(".marca").addEventListener("click", () => { location.hash = "#/"; });

  enrutar();
  pintarMoneda();
}
