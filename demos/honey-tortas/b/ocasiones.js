// Versión B: tortas por ocasión. "Encargar una así" rellena la temática y lleva al formulario.
(function () {
  const OCASIONES = [
    { id: "infantil", nombre: "Cumpleaños infantil", fotos: [
      { foto: "barbie.webp", titulo: "Barbie Malibú", texto: "Tres pisos con piscina, tablas de surf y muñeca, para los 9 años de Aranza.", tematica: "Barbie Malibú" },
      { foto: "spiderman.webp", titulo: "Spiderman", texto: "Degradado azul, telaraña y número, para los 3 años de Kendriel.", tematica: "Spiderman" },
    ]},
    { id: "quince", nombre: "Quince años", fotos: [
      { foto: "quince.webp", titulo: "Quince de cuento", texto: "Cuatro pisos, carroza dorada, reloj y rosas.", tematica: "Quince años, estilo Cenicienta" },
    ]},
    { id: "adultos", nombre: "Para adultos", fotos: [
      { foto: "rosas.webp", titulo: "Rosas y dorado", texto: "Sencilla y elegante, con rosas naturales.", tematica: "Rosas rojas y letras doradas" },
      { foto: "flores.webp", titulo: "Flores naturales", texto: "Chocolate, crema de colores y flores frescas.", tematica: "Flores naturales" },
    ]},
    { id: "frias", nombre: "Tortas frías", fotos: [
      { foto: "frutas.webp", titulo: "Torta de frutas", texto: "Fresas, kiwi, durazno y uvas, con extra de maní.", tematica: "Torta fría de frutas con maní", tipo: "fria" },
    ]},
  ];
  const filtros = document.getElementById("filtros"), caja = document.getElementById("ocasion");
  if (!filtros || document.body.classList.contains("cerrada")) return;
  let actual = OCASIONES[0].id;

  function pintar() {
    filtros.innerHTML = OCASIONES.map(o =>
      `<button type="button" role="tab" aria-selected="${o.id === actual}" data-id="${o.id}">${o.nombre}</button>`).join("");
    filtros.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { actual = b.dataset.id; pintar(); }));
    const o = OCASIONES.find(x => x.id === actual);
    caja.innerHTML = o.fotos.map((f, n) => `
      <figure class="torta-ej">
        <img src="../fotos/${f.foto}" alt="${f.titulo}" loading="lazy">
        <figcaption>
          <h3>${f.titulo}</h3>
          <p>${f.texto}</p>
          <button type="button" class="boton boton-borde" data-n="${n}">Encargar una así</button>
        </figcaption>
      </figure>`).join("");
    caja.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      const f = o.fotos[Number(b.dataset.n)];
      const chip = document.querySelector(`.chips[data-campo="tipo"] .chip[data-id="${f.tipo || "personalizada"}"]`);
      if (chip) chip.click();
      document.getElementById("tematica").value = f.tematica;
      document.getElementById("encargo").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      setTimeout(() => document.getElementById("nombre-torta").focus({ preventScroll: true }), 500);
    }));
  }
  pintar();
})();
