"""Genera las páginas de la web de Kabetek a partir de fuente/*.html.

Cada página de fuente/ empieza con una línea de datos:
  <!-- titulo: ... | descripcion: ... | activo: servicios -->
y el resto es el contenido. Este script le añade la cabecera, el menú, el pie,
Kabi y el botón de WhatsApp, y escribe el resultado en la raíz del proyecto.

Marcas que se reemplazan dentro del contenido:
  {{WA:texto del mensaje}}  -> enlace a WhatsApp con ese mensaje ya escrito
  {{INSTAGRAM}} {{TIKTOK}}  -> enlaces a las redes
Uso:  python construir.py
"""
import html
import re
from pathlib import Path
from urllib.parse import quote

RAIZ = Path(__file__).parent
# El número de WhatsApp NO está aquí a propósito: vive en js/kabi.js, partido, para que
# no se pueda copiar fácilmente de la web. Para cambiarlo, edita PARTES_WA en ese archivo.
INSTAGRAM = "https://www.instagram.com/kabetek.ve/"
TIKTOK = "https://www.tiktok.com/@kabetek.ve"
URL_BASE = "https://kabetek.com/"

MENU = [("servicios", "Servicios", "servicios.html"), ("sectores", "Sectores", "sectores.html"),
        ("sistemas", "Sistemas", "sistemas.html"), ("precios", "Precios", "servicios.html#precios"),
        ("nosotros", "Nosotros", "nosotros.html")]

ICONO_WA = ('<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.66 15.01L2 22l5.1-1.32A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.25l-.3-.18-3.03.79.8-2.95-.2-.31A8.2 8.2 0 0 1 12 3.8Z"/>'
            '<path d="M8.9 7.4c-.2-.45-.42-.46-.61-.47h-.52a1 1 0 0 0-.73.34 3.05 3.05 0 0 0-.96 2.27c0 1.34.98 2.64 1.11 2.82.14.18 1.9 3.03 4.68 4.13 2.31.91 2.78.73 3.28.68.5-.04 1.62-.66 1.85-1.3.23-.64.23-1.19.16-1.3-.07-.12-.25-.18-.52-.32-.27-.13-1.62-.8-1.87-.89-.25-.09-.43-.14-.62.14-.18.27-.71.89-.87 1.07-.16.18-.32.2-.59.07-.27-.14-1.15-.43-2.19-1.36a8.2 8.2 0 0 1-1.51-1.88c-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.13-.16.18-.27.27-.46.09-.18.05-.34-.02-.48-.07-.13-.6-1.47-.84-2.01Z"/></svg>')
ICONO_IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>'
ICONO_TT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.3 5 4.5"/></svg>'
ICONO_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
TECLA = '<span class="tecla" aria-hidden="true"><span class="cara"></span><span class="letra">K</span></span>'


def wa(texto: str) -> str:
    """Enlace a WhatsApp SIN el número dentro: lleva a contacto.html y js/kabi.js lo convierte
    en el enlace real al cargar la página. Así el número no aparece en el código de la web."""
    return f"contacto.html#whatsapp\" data-wa=\"{html.escape(texto, quote=True)}"


def reemplazar(contenido: str) -> str:
    contenido = re.sub(r"\{\{WA:(.*?)\}\}", lambda m: wa(m.group(1)), contenido)
    return (contenido.replace("{{INSTAGRAM}}", INSTAGRAM)
            .replace("{{TIKTOK}}", TIKTOK).replace("{{ICONO_WA}}", ICONO_WA).replace("{{ICONO_IG}}", ICONO_IG)
            .replace("{{ICONO_TT}}", ICONO_TT).replace("{{TECLA}}", TECLA))


def pagina(nombre: str, titulo: str, descripcion: str, activo: str, contenido: str) -> str:
    enlaces = "".join(
        f'<a href="{href}"{" aria-current=\"page\"" if clave == activo else ""}>{texto}</a>' for clave, texto, href in MENU)
    url = URL_BASE + ("" if nombre == "index" else f"{nombre}.html")
    titulo_completo = titulo if nombre == "index" else f"{titulo} · Kabetek"
    return f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{html.escape(titulo_completo)}</title>
<meta name="description" content="{html.escape(descripcion)}">
<meta name="theme-color" content="#102A43">
<link rel="canonical" href="{url}">
<link rel="icon" href="img/kabetek-icono.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="img/kabetek-icono.png">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_VE">
<meta property="og:site_name" content="Kabetek">
<meta property="og:title" content="{html.escape(titulo_completo)}">
<meta property="og:description" content="{html.escape(descripcion)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{URL_BASE}img/compartir.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=JetBrains+Mono:wght@500&display=swap">
<link rel="stylesheet" href="css/estilos.css">
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera">
  <div class="envoltura">
    <a class="logo" href="index.html" aria-label="Kabetek, inicio">{TECLA}<span>kabetek</span></a>
    <button class="boton-menu" type="button" aria-controls="menu" aria-expanded="false" aria-label="Abrir menú">{ICONO_MENU}</button>
    <nav class="menu" id="menu" aria-label="Principal">{enlaces}<a class="boton boton-primario" href="contacto.html"{" aria-current=\"page\"" if activo == "contacto" else ""}>Contacto</a></nav>
  </div>
</header>
<main id="contenido">
{reemplazar(contenido).strip()}
</main>
<footer class="pie">
  <div class="envoltura">
    <div>
      <a class="logo" href="index.html">{TECLA}<span>kabetek</span></a>
      <p>Sistemas y páginas web para negocios en Venezuela. Ventas, facturación, clientes y citas, con soporte cercano.</p>
    </div>
    <div><h3>Empresa</h3><ul><li><a href="servicios.html">Servicios</a></li><li><a href="sistemas.html">Sistemas</a></li><li><a href="sectores.html">Sectores</a></li><li><a href="nosotros.html">Nosotros</a></li></ul></div>
    <div><h3>Ayuda</h3><ul><li><a href="servicios.html#precios">Precios</a></li><li><a href="contacto.html#preguntas">Preguntas frecuentes</a></li><li><a href="contacto.html">Diagnóstico gratis</a></li></ul></div>
    <div><h3>Síguenos</h3><ul><li><a href="{INSTAGRAM}" rel="noopener">Instagram</a></li><li><a href="{TIKTOK}" rel="noopener">TikTok</a></li><li><a href="{wa('Hola Kabetek, quiero información.')}" rel="noopener">WhatsApp</a></li><li><a href="mailto:hola@kabetek.com">hola@kabetek.com</a></li></ul></div>
    <p class="legal">© 2026 Kabetek. Precios orientativos en dólares; se pueden pagar en bolívares a la tasa oficial del BCV del día.</p>
  </div>
</footer>
<a class="wa-flotante" href="{wa('Hola Kabetek, vengo de la web y quiero información.')}" rel="noopener" aria-label="Escríbenos por WhatsApp">{ICONO_WA}<span>WhatsApp</span></a>
<script src="js/kabi.js" defer></script>
</body>
</html>
"""


def main() -> None:
    for fuente in sorted((RAIZ / "fuente").glob("*.html")):
        texto = fuente.read_text(encoding="utf-8")
        datos = re.match(r"\s*<!--(.*?)-->", texto, re.S)
        if not datos:
            raise SystemExit(f"{fuente.name}: falta la línea de datos al principio.")
        meta = dict(p.split(":", 1) for p in datos.group(1).split("|"))
        meta = {k.strip(): v.strip() for k, v in meta.items()}
        salida = pagina(fuente.stem, meta["titulo"], meta["descripcion"], meta.get("activo", ""), texto[datos.end():])
        (RAIZ / f"{fuente.stem}.html").write_text(salida, encoding="utf-8")
        print("ok", fuente.stem + ".html")


if __name__ == "__main__":
    main()
