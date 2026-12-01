/* Kabetek · Kabi, la mascota animada, la tecla del logo y el formulario a WhatsApp. */
{
  // Número de WhatsApp partido en trozos para que no aparezca entero en la web.
  const PARTES_WA = ["34", "691", "236", "561"];
  const WHATSAPP = PARTES_WA.join("");
  const enlaceWA = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  // Convierte los enlaces marcados con data-wa en enlaces reales a WhatsApp.
  document.querySelectorAll("a[data-wa]").forEach((a) => { a.href = enlaceWA(a.dataset.wa); });
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const guardar = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } };
  const leer = (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- Dibujo de Kabi ---------- */
  const malla = (xs, ys) => xs.flatMap((x) => ys.map((y) => [x, y]));
  const BOCA_FELIZ = [[168, 192], [223, 192], [179, 203], [190, 203], [201, 203], [212, 203]];
  const CARAS = {
    feliz: { ojos: [...malla([154, 165], [148, 159, 170]), ...malla([226, 237], [148, 159, 170])], boca: BOCA_FELIZ },
    piensa: { ojos: [...malla([160, 171], [142, 153, 164]), ...malla([232, 243], [142, 153, 164])], boca: [[205, 201], [216, 201]] },
    celebra: { ojos: [[160, 148], [149, 159], [171, 159], [149, 170], [171, 170], [232, 148], [221, 159], [243, 159], [221, 170], [243, 170]],
      boca: [[173, 190], [184, 190], [195, 190], [206, 190], [217, 190], [184, 201], [195, 201], [206, 201]] },
    sorprende: { ojos: [[149, 148], [171, 148], [160, 159], [149, 170], [171, 170], [221, 148], [243, 148], [232, 159], [221, 170], [243, 170]],
      boca: [[168, 201], [179, 195], [190, 201], [201, 195], [212, 201], [223, 195]] },
    duerme: { ojos: [[149, 170], [160, 170], [171, 170], [221, 170], [232, 170], [243, 170]], boca: [[190, 201], [201, 201]] },
    guino: { ojos: [...malla([154, 165], [148, 159, 170]), [221, 170], [232, 170], [243, 170]], boca: BOCA_FELIZ },
  };
  const CARA_DE_POSE = { saluda: "feliz", feliz: "feliz", senala: "feliz", piensa: "piensa", celebra: "celebra", sorprende: "sorprende", duerme: "duerme" };
  const pix = (lista) => lista.map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="9" rx="2"/>`).join("");
  const LETRA_K = '<path transform="translate(192.69 349) scale(0.011 -0.011)" d="M140 0V1440H412V776L960 1440H1292L690 730L1330 0H986L412 656V0Z" fill="#22D3EE"/>';

  // Degradados y filtros compartidos por todos los Kabi de la página (una sola vez).
  document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="kbW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DCE6EF"/></linearGradient>
    <linearGradient id="kbSk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C3D2DE"/><stop offset="1" stop-color="#9FB3C8"/></linearGradient>
    <linearGradient id="kbSc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14365A"/><stop offset="1" stop-color="#06121F"/></linearGradient>
    <filter id="kbGl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="kbBl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter></defs></svg>`);

  const dibujo = () => `<svg viewBox="0 0 400 500" role="img" aria-label="Kabi, la mascota de Kabetek">
    <ellipse cx="200" cy="476" rx="72" ry="8" fill="#102A43" opacity=".12"/>
    <g class="k-flota">
      <g class="k-brillo"><ellipse cx="200" cy="438" rx="48" ry="12" fill="#22D3EE" opacity=".55" filter="url(#kbBl)"/><ellipse cx="200" cy="428" rx="26" ry="6" fill="#22D3EE" filter="url(#kbGl)"/></g>
      <rect class="k-brazo k-brazo-i" x="96" y="302" width="30" height="76" rx="15" fill="url(#kbW)" stroke="#BCCCDC" stroke-width="1.5"/>
      <rect class="k-brazo k-brazo-d" x="274" y="302" width="30" height="76" rx="15" fill="url(#kbW)" stroke="#BCCCDC" stroke-width="1.5"/>
      <rect x="140" y="294" width="120" height="110" rx="42" fill="url(#kbW)" stroke="#BCCCDC" stroke-width="1.5"/>
      <rect x="181" y="322" width="38" height="38" rx="9" fill="#102A43"/><g filter="url(#kbGl)">${LETRA_K}</g>
      <g class="k-cabeza">
        <line x1="200" y1="62" x2="200" y2="96" stroke="#9FB3C8" stroke-width="6" stroke-linecap="round"/>
        <circle class="k-antena" cx="200" cy="52" r="12" filter="url(#kbGl)"/>
        <rect x="76" y="150" width="22" height="58" rx="11" fill="#0E7490"/><rect x="302" y="150" width="22" height="58" rx="11" fill="#0E7490"/>
        <rect x="90" y="96" width="220" height="190" rx="48" fill="url(#kbSk)"/>
        <rect x="100" y="92" width="200" height="170" rx="42" fill="url(#kbW)" stroke="#BCCCDC" stroke-width="1.5"/>
        <rect x="122" y="116" width="156" height="114" rx="26" fill="url(#kbSc)"/>
        <rect x="134" y="123" width="132" height="12" rx="6" fill="#fff" opacity=".08"/>
        <g class="k-pix" filter="url(#kbGl)"><g class="k-ojos"></g><g class="k-boca"></g></g>
      </g>
      <g class="k-extra k-burbujas"><circle cx="318" cy="96" r="6" fill="#BCCCDC"/><circle cx="336" cy="74" r="9" fill="#9FB3C8"/><circle cx="360" cy="46" r="12" fill="#0E7490"/></g>
      <g class="k-extra k-confeti"><rect x="48" y="110" width="12" height="12" rx="3" fill="#22D3EE" transform="rotate(20 54 116)"/><rect x="340" y="96" width="12" height="12" rx="3" fill="#0E7490" transform="rotate(-15 346 102)"/><rect x="36" y="250" width="12" height="12" rx="3" fill="#9FB3C8"/><rect x="356" y="230" width="12" height="12" rx="3" fill="#22D3EE"/><rect x="70" y="40" width="12" height="12" rx="3" fill="#0E7490" transform="rotate(-25 76 46)"/><rect x="306" y="30" width="12" height="12" rx="3" fill="#9FB3C8" transform="rotate(30 312 36)"/></g>
      <g class="k-extra k-zzz" fill="#9FB3C8" font-family="Manrope, sans-serif" font-weight="800"><text x="318" y="96" font-size="26">z</text><text x="344" y="64" font-size="20">z</text></g>
    </g></svg>`;

  class Kabi {
    constructor(contenedor) {
      this.el = contenedor;
      this.el.classList.add("kabi");
      this.el.innerHTML = dibujo();
      this.ojos = this.el.querySelector(".k-ojos");
      this.boca = this.el.querySelector(".k-boca");
      this.pose(this.el.dataset.pose || "feliz");
      if (!reducido) this.parpadear();
    }
    cara(nombre) {
      const c = CARAS[nombre] || CARAS.feliz;
      this.ojos.innerHTML = pix(c.ojos);
      this.boca.innerHTML = pix(c.boca);
    }
    pose(nombre) {
      this.actual = nombre;
      this.el.dataset.pose = nombre;
      this.cara(CARA_DE_POSE[nombre] || "feliz");
    }
    guino() {
      this.cara("guino");
      setTimeout(() => this.cara(CARA_DE_POSE[this.actual] || "feliz"), 700);
    }
    parpadear() {
      setTimeout(() => {
        if (this.actual !== "duerme") {
          this.el.classList.add("parpadea");
          setTimeout(() => this.el.classList.remove("parpadea"), 140);
        }
        this.parpadear();
      }, 2400 + Math.random() * 3200);
    }
  }

  /* ---------- Tecla del logo: se pulsa al entrar ---------- */
  const pulsar = async (tecla) => {
    if (!tecla) return;
    tecla.classList.add("pulsada");
    await esperar(140);
    tecla.classList.remove("pulsada");
  };
  const teclaLogo = document.querySelector(".cabecera .logo .tecla");

  /* ---------- Kabi acompañante (esquina inferior izquierda) ---------- */
  const dock = document.createElement("div");
  dock.className = "kabi-dock oculto";
  dock.innerHTML = `<button class="kabi-boton" type="button" aria-label="Kabi: mostrar mensaje"><span class="kabi" data-pose="feliz"></span></button>
    <div class="globo escondido" role="status" aria-live="polite"><p></p><button class="globo-cerrar" type="button" aria-label="Ocultar mensajes de Kabi">×</button></div>`;
  document.body.appendChild(dock);
  const kabiDock = new Kabi(dock.querySelector(".kabi"));
  const globo = dock.querySelector(".globo");
  const textoGlobo = globo.querySelector("p");
  let callado = leer("kabi-callado") === "1";
  let ultimoTexto = "";
  const decir = (texto, forzar) => {
    if (!texto) return;
    ultimoTexto = texto;
    textoGlobo.textContent = texto;
    if (!callado || forzar) globo.classList.remove("escondido");
  };
  globo.querySelector(".globo-cerrar").addEventListener("click", () => {
    callado = true; guardar("kabi-callado", "1"); globo.classList.add("escondido");
  });
  const CONSEJOS = [
    "El diagnóstico es gratis: 30 minutos y te decimos qué te conviene.",
    "¿Sabías que puedes probar el sistema en tu negocio antes de pagar?",
    "Aceptamos dólares y bolívares a la tasa BCV del día.",
    "Toca el botón verde y nos escribes por WhatsApp.",
  ];
  let consejo = 0;
  dock.querySelector(".kabi-boton").addEventListener("click", () => {
    kabiDock.guino();
    if (globo.classList.contains("escondido")) {
      callado = false; guardar("kabi-callado", "0"); decir(ultimoTexto || CONSEJOS[0], true);
    } else {
      decir(CONSEJOS[consejo++ % CONSEJOS.length], true);
    }
  });

  // Cada sección con data-kabi="pose|frase" cambia el gesto y lo que dice Kabi.
  const secciones = [...document.querySelectorAll("[data-kabi]")];
  let seccionActual = null;
  const aplicarSeccion = (s) => {
    if (!s || s === seccionActual) return;
    seccionActual = s;
    const [pose, frase] = s.dataset.kabi.split("|");
    kabiDock.pose(pose);
    decir(frase);
  };
  if ("IntersectionObserver" in window && secciones.length) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting) aplicarSeccion(e.target); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    secciones.forEach((s) => observador.observe(s));
  }

  /* ---------- Portada: la tecla grande se pulsa y sale Kabi ---------- */
  const escena = document.querySelector(".escena");
  const mostrarDock = () => dock.classList.remove("oculto");
  if (escena) {
    const tecla = escena.querySelector(".tecla-grande");
    const onda = escena.querySelector(".onda");
    const kabiPortada = new Kabi(escena.querySelector(".kabi-portada"));
    const globoPortada = escena.querySelector(".globo");
    const intro = async () => {
      // Se ve la tecla sola un momento, se pulsa (¡pam!) y sale Kabi.
      await esperar(900);
      pulsar(teclaLogo);
      tecla.classList.add("presiona");
      await esperar(480);
      onda.classList.add("sale");
      escena.querySelector(".kabi-portada").classList.add("aparece");
      kabiPortada.pose("celebra");
      await esperar(900);
      kabiPortada.pose("saluda");
      globoPortada.classList.add("visible");
    };
    intro();
    tecla.addEventListener("click", async () => {
      tecla.classList.remove("presiona"); onda.classList.remove("sale"); void tecla.offsetWidth;
      tecla.classList.add("presiona"); await esperar(480); onda.classList.add("sale");
      kabiPortada.pose("celebra"); await esperar(1200); kabiPortada.pose("saluda");
    });
    // El Kabi de la esquina aparece cuando el de la portada deja de verse.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => dock.classList.toggle("oculto", e.isIntersecting), { threshold: 0.15 }).observe(escena);
    } else { mostrarDock(); }
  } else {
    // Páginas internas: se pulsa la tecla del logo y Kabi sale en la esquina.
    (async () => { await esperar(350); await pulsar(teclaLogo); await esperar(120); mostrarDock(); if (!seccionActual) aplicarSeccion(secciones[0]); })();
  }

  /* ---------- Horario de atención (hora de Venezuela, UTC-4) ---------- */
  const horario = document.querySelector("[data-horario]");
  if (horario) {
    const ahora = new Date(Date.now() - 4 * 3600 * 1000);
    const dia = ahora.getUTCDay();
    const hora = ahora.getUTCHours() + ahora.getUTCMinutes() / 60;
    const abierto = dia >= 1 && dia <= 6 && hora >= 8 && hora < 18;
    const estado = horario.querySelector(".estado");
    estado.textContent = abierto ? "Ahora mismo estamos atendiendo." : "Ahora estamos fuera de horario: escríbenos y te respondemos al empezar el día.";
    estado.classList.add(abierto ? "abierto" : "cerrado");
    const seccion = horario.closest("[data-kabi]");
    if (seccion && !abierto) seccion.dataset.kabi = "duerme|Zzz… Kabi está descansando. Déjanos tu mensaje y te respondemos temprano.";
  }

  /* ---------- Códigos QR (solo con la web publicada) ---------- */
  const cajasQR = document.querySelectorAll("[data-qr]");
  if (cajasQR.length && location.protocol.startsWith("http")) {
    const lib = document.createElement("script");
    lib.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
    lib.onload = () => cajasQR.forEach((caja) => {
      const qr = window.qrcode(0, "M");
      qr.addData(new URL(caja.dataset.qr, location.href).href);
      qr.make();
      caja.querySelector(".qr").innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      caja.hidden = false;
    });
    document.head.appendChild(lib);
  }

  /* ---------- Menú en móvil ---------- */
  const botonMenu = document.querySelector(".boton-menu");
  const menu = document.getElementById("menu");
  if (botonMenu && menu) {
    botonMenu.addEventListener("click", () => {
      const abierto = menu.classList.toggle("abierto");
      botonMenu.setAttribute("aria-expanded", String(abierto));
    });
  }

  /* ---------- Formulario de diagnóstico: se envía por WhatsApp ---------- */
  document.querySelectorAll("form[data-whatsapp]").forEach((form) => {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const d = new FormData(form);
      const linea = (etiqueta, campo) => (d.get(campo) || "").toString().trim() ? `${etiqueta}: ${d.get(campo).toString().trim()}\n` : "";
      const texto = "Hola Kabetek, quiero mi diagnóstico gratis.\n\n" +
        linea("Nombre", "nombre") + linea("Negocio", "negocio") + linea("Sector", "sector") +
        linea("Necesito", "necesito") + linea("Ciudad", "ciudad") + linea("Mi negocio hoy", "mensaje");
      kabiDock.pose("celebra"); decir("¡Listo! Te llevo a WhatsApp para enviar tu mensaje.", true);
      window.location.href = enlaceWA(texto);
    });
  });
}
