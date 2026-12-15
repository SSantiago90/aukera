import { mkdirSync, writeFileSync } from 'node:fs'
import { empresa, muebles, productos } from './datos.mjs'
import { icono, dibujo } from './iconos.mjs'

const rutas = {
  '/': 'Inicio', '/catalogo/': 'Catálogo', '/a-medida/': 'A medida',
  '/nosotros/': 'Nosotros', '/contacto/': 'Contacto'
}
const logo = `<a href="/" class="marca"><img src="/assets/logo-perfil-facebook.jpg" width="200" height="200" alt="Aukera Amoblamientos · Inicio"></a>`
const flecha = icono('flecha')
const abrir = icono('abrir')
const url = producto => `/catalogo/${producto.id}/`
const link = (destino, texto) => `<a class="externo" href="${destino}" target="_blank" rel="noopener noreferrer">${texto} ${abrir}</a>`
const redes = `${link(empresa.instagram, 'Instagram')} ${link(empresa.facebook, 'Facebook')}`
const navegacion = actual => Object.entries(rutas).map(([ruta, nombre]) =>
  `<a href="${ruta}" ${actual === ruta ? 'aria-current="page"' : ''}>${nombre}</a>`).join('')

function cabecera(ruta) {
  return `<a href="#contenido" class="saltar">Saltar al contenido</a>
    <header>
      ${logo}
      <nav id="menu" aria-label="Principal">${navegacion(ruta)}</nav>
      <div class="acciones">
        <a class="icono buscar" href="/catalogo/#buscar" aria-label="Buscar productos">${icono('buscar')}</a>
        <a class="bolsa" href="/consulta/" aria-label="Mi consulta">${icono('bolsa')}<span>Mi consulta</span><b id="cuenta">0</b></a>
        <button aria-label="Menú principal" class="icono menu" aria-expanded="false" aria-controls="menu">${icono('menu')}${icono('cerrar')}</button>
      </div>
    </header>`
}

const pie = `<footer>
  <div class="columnas">
    <div>${logo}<p>Amoblamientos para el hogar y la oficina desde 2010.</p></div>
    <div><h2>Explorá</h2>${navegacion()}<a href="/consulta/">Mi consulta</a></div>
    <div><h2>Contacto</h2><span>WhatsApp ${empresa.whatsapp}</span><span>Teléfono ${empresa.telefono}</span>
    <span>${empresa.correo}</span><a href="/contacto/">San Luis 887, Concordia, Entre Ríos</a></div>
    <div><h2>Seguinos</h2>${redes}</div>
  </div>
  <div class="legal"><span>Aukera Amoblamientos</span><span>Propuesta privada no oficial · Consultas en modo demo</span></div>
</footer>`

function generar(ruta, titulo, descripcion, contenido) {
  const carpeta = 'public' + ruta
  mkdirSync(carpeta, { recursive: true })
  const negocio = { '@context': 'https://schema.org', '@type': 'FurnitureStore',
    name: 'Aukera Amoblamientos', telephone: '+543454230891', foundingDate: '2010-11-01',
    address: { '@type': 'PostalAddress', streetAddress: 'San Luis 887', addressLocality: 'Concordia', addressRegion: 'Entre Ríos', addressCountry: 'AR' },
    sameAs: [empresa.instagram, empresa.facebook], hasMap: empresa.mapa }
  writeFileSync(carpeta+'index.html', `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo} | Aukera Amoblamientos</title>
<meta name="description" content="${descripcion}">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/assets/logo-perfil-facebook.jpg">
<link rel="preload" href="/assets/serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/estilos.css">
<script type="application/ld+json">${JSON.stringify(negocio)}</script>
<script type="application/json" id="datos">${JSON.stringify({productos, muebles})}</script>
<script src="/sitio.js" defer></script>
</head>
<body>
${cabecera(ruta)}
<main id="contenido">${contenido}</main>
${pie}
</body>
</html>`)
}

function foto(p, i = 0, carga = 'lazy') {
  return `<img src="/assets/${p.fotos[i]}" alt="${p.alt[i]}" width="720" height="860" loading="${carga}">`
}

function lista(items) {
  return `<div class="piezas">${items.map(p => `
    <article data-id="${p.id}">
      <a class="pieza" href="${url(p)}">
        <div class="marco">${foto(p)}</div>
        <h3>${p.nombre} ${abrir}</h3>
        <span>${p.ambiente} · ${p.tipo}</span>
      </a>
      <button class="sumar icono" data-sumar="${p.id}" aria-label="Sumar ${p.nombre} a mi consulta">${icono('mas')}</button>
    </article>`).join('')}</div>`
}

const ambientes = [
  ['hogar', 'Hogar', 'Mesas y sillas', '/catalogo/?ambiente=Hogar'],
  ['oficina', 'Oficina', 'Sillas de trabajo', '/catalogo/?ambiente=Oficina'],
  ['medida', 'A medida', 'Muebles personalizados', '/a-medida/']
]
const tarjetas = ambientes.map(([id, titulo, bajada, destino]) =>
  `<a href="${destino}">${dibujo(id)}<div><h2>${titulo}</h2><span>${bajada}</span></div>${abrir}</a>`).join('')

const portada = `<section class="portada">
  <div class="introduccion">
    <div class="ubicacion">Concordia, Entre Ríos</div>
    <h1>Muebles para<br>cada espacio.</h1>
    <p>Sillas, mesas y muebles a medida para tu hogar y tu oficina desde 2010.</p>
    <a class="boton claro" href="/catalogo/">Explorar catálogo ${flecha}</a>
  </div>
  <div class="escena" aria-live="polite">
    <img src="/assets/${productos[0].fotos[0]}" width="720" height="829" alt="${productos[0].alt[0]}" fetchpriority="high">
    <a href="${url(productos[0])}" class="etiqueta"><span>Silla Milán</span>${abrir}</a>
  </div>
  <div class="controles">
    <button class="icono" id="anterior" aria-label="Producto anterior">${icono('volver')}</button>
    <button class="icono" id="siguiente" aria-label="Producto siguiente">${flecha}</button>
    <div class="indice"><span>01</span><div><i></i></div>03</div>
  </div>
</section>
<nav class="ambientes" aria-label="Elegí tu espacio">${tarjetas}</nav>
<section class="bloque">
  <div class="titulo"><h2>Piezas destacadas</h2><a class="texto" href="/catalogo/">Ver catálogo completo ${flecha}</a></div>
  ${lista([productos[3], productos[1], productos[2]])}
</section>
<section class="franja"><h2>¿Tenés un espacio en mente?</h2><a href="/a-medida/" class="boton claro">Planificar un mueble ${flecha}</a></section>`
generar('/', 'Muebles en Concordia', 'Descubrí mesas, sillas y amoblamientos a medida para el hogar y la oficina en Concordia, Entre Ríos.', portada)

generar('/catalogo/', 'Catálogo', 'Explorá sillas y mesas por ambiente y prepará tu consulta.', `
<section class="bloque catalogo">
  <div class="titulo"><h1>Catálogo</h1><label class="campo-buscar">${icono('buscar')}<input type="search" name="q" id="buscar" autocomplete="off" aria-label="Buscar por producto" placeholder="Buscar una silla o mesa…" maxlength="90"></label></div>
  <div class="filtros">
    <div class="opciones" role="group" aria-label="Ambiente">${['Todos','Hogar','Oficina'].map(a=>`<button data-ambiente="${a}">${a}</button>`).join('')}</div>
    <select id="tipo" name="tipo" aria-label="Tipo de producto"><option value="">Todos los tipos</option><option>Sillas</option><option>Mesas</option></select>
    <span id="resultado" role="status"></span>
  </div>
  <h2 class="oculto">Productos</h2>
  ${lista(productos)}
  <div class="vacio" hidden><h2>Sin coincidencias</h2><p>Probá con otro nombre o cambiá de ambiente.</p><button class="texto" id="limpiar">Limpiar filtros ${flecha}</button></div>
</section>
<div class="franja"><h2>¿Necesitás otras medidas?</h2><a class="boton claro" href="/a-medida/">Contanos tu proyecto ${flecha}</a></div>`)

for (const p of productos) {
  const otras = productos.filter(x=>x!==p).sort((a,b)=>Number(b.ambiente===p.ambiente)-Number(a.ambiente===p.ambiente)).slice(0,3)
  const miniaturas = p.fotos.length > 1 ? `<div class="miniaturas">${p.fotos.map((_,i)=>`<button aria-label="Ver imagen ${i+1}" aria-pressed="${i===0}">${foto(p,i)}</button>`).join('')}</div>` : ''
  generar(url(p), p.nombre, p.texto, `<section class="bloque producto">
    <a class="texto" id="regresar" href="/catalogo/">${icono('volver')} Catálogo</a>
    <div class="detalle">
      <div class="galeria">${foto(p,0,'eager')}${miniaturas}</div>
      <div class="ficha">
        <span>${p.ambiente} / ${p.tipo}</span>
        <h1>${p.nombre}</h1><p>${p.texto}</p>
        <dl>${Object.entries(p.atributos).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
        <div class="compra">
          <div class="cantidad"><button aria-label="Restar una unidad">−</button><output>1</output><button aria-label="Sumar una unidad">+</button></div>
          <button class="boton" data-sumar="${p.id}">Sumar a mi consulta ${icono('bolsa')}</button>
        </div>
        <p class="nota">Consultá precio, variantes y disponibilidad.</p>
      </div>
    </div></section>
    <section class="bloque relacionadas"><h2>También te puede interesar</h2>${lista(otras)}</section>`)
}

generar('/a-medida/', 'Muebles a medida', 'Planificá tu proyecto de hogar u oficina con medidas orientativas y una consulta personalizada.', `
<section class="bloque pareja proyecto">
  <div>
    <h1>Muebles a medida</h1>
    <p class="bajada">Contanos qué querés guardar, dónde vas a trabajar o cómo querés aprovechar ese rincón.</p>
    <div class="proceso">
      <h2>En tu hogar</h2><p>Cocinas, placares, vestidores y racks para el televisor.</p>
      <h2>En tu oficina</h2><p>Escritorios, bibliotecas, armarios y puestos de coworking.</p>
    </div>
    <p>Para definir el diseño, conversamos sobre el uso del mueble y tomamos las medidas en tu domicilio.</p>
  </div>
  <form id="proyecto" autocomplete="off">
    <h2>Tu proyecto</h2>
    <label>Ambiente<select name="ambiente"><option>Hogar</option><option>Oficina</option></select></label>
    <label>Mueble<select name="mueble">${muebles.Hogar.map(x=>`<option>${x}</option>`).join('')}</select></label>
    <label>Medidas aproximadas (opcional)<input name="medidas" maxlength="90" placeholder="Ej. 180 cm de ancho por 60 cm de fondo…"></label>
    <label>Detalles (opcional)<textarea name="detalles" maxlength="600" rows="3" placeholder="Contanos qué necesitás…"></textarea></label>
    <button class="boton">Sumar proyecto a mi consulta ${flecha}</button>
    <small>Demo privada. La información queda en este navegador.</small>
  </form>
</section>`)

generar('/nosotros/', 'Nosotros', 'Conocé los orígenes de Aukera y nuestra forma de trabajar en Concordia desde 2010.', `
<section class="bloque historia"><h1>Aukera, desde 2010</h1>
  <figure><img src="/assets/fachada-entrevista.png" width="1366" height="768" alt="Juan Manuel Bordagaray frente al local de Aukera">
  <figcaption>Juan Manuel Bordagaray en San Luis 887, Concordia. Foto de Despertar Entrerriano.</figcaption></figure>
  <div class="pareja relato"><h2>Una oportunidad en Concordia</h2>
  <div><p>En euskera, Aukera significa “oportunidad”. Juan Manuel Bordagaray eligió el nombre por sus raíces vascas. Ya llevaba nueve años en el rubro cuando abrió las puertas del local el 1 de noviembre de 2010.</p>
  <p>Empezamos con cocinas, placares y muebles a medida. Los pedidos de quienes nos visitaban nos llevaron a sumar sillas y equipamiento de oficina.</p>
  <p>Seguimos trabajando cerca de cada cliente. Visitamos el lugar, tomamos las medidas y definimos juntos el diseño. Después de la compra, también atendemos consultas y pedidos de ajustes.</p>
  <a class="texto" href="/contacto/">Visitá el local ${flecha}</a></div></div></section>`)

generar('/contacto/', 'Contacto', 'Ubicación, horarios publicados y canales de contacto de Aukera en San Luis 887, Concordia.', `
<section class="bloque contacto">
  <h1>Contacto</h1>
  <div class="pareja">
    <div>
      <h2>Visitá el local</h2>
      <p>${empresa.direccion}</p>
      <h3>Horarios según Google</h3>
      <p>Lunes a viernes de 8 a 20 h<br>Sábados de 8 h a medianoche<br>Domingos cerrado</p>
      <p class="nota">Facebook publica otros horarios. Confirmá antes de venir, especialmente los sábados.</p>
      <h3>Atención comercial</h3>
      <p>WhatsApp ${empresa.whatsapp}<br>Teléfono ${empresa.telefono}<br>${empresa.correo}</p>
      <div class="redes">${redes}</div>
      <a class="boton" href="/consulta/">Preparar consulta ${flecha}</a>
    </div>
    <div>
      <iframe title="Mapa de Aukera en San Luis 887, Concordia" src="https://www.google.com/maps?q=Aukera+Amoblamientos+San+Luis+887+Concordia+Entre+Rios+Argentina&amp;z=17&amp;output=embed" width="640" height="460" allowfullscreen></iframe>
      <div class="ubicacion-mapa">${link(empresa.llegar,'Cómo llegar')} ${link(empresa.mapa,'Ver en Google Maps')}</div>
      <p class="nota">Google · 3,0 de 5 en 3 valoraciones · Consulta del 15/12/2026</p>
    </div>
  </div>
</section>`)

generar('/consulta/', 'Mi consulta', 'Revisá las cantidades y los detalles de tu proyecto antes de preparar una solicitud de presupuesto.', `
<section class="bloque consulta">
  <h1>Mi consulta</h1>
  <div class="vacio" hidden><h2>¿Qué necesitás para tu espacio?</h2><p>Elegí piezas del catálogo o describí un mueble a medida.</p>
    <a href="/catalogo/" class="boton">Explorar catálogo ${flecha}</a> <a class="texto" href="/a-medida/">Crear proyecto ${abrir}</a></div>
  <div class="pareja" hidden>
    <div><div id="seleccion"></div><div class="redes"><a class="texto" href="/catalogo/">Volver al catálogo</a><a class="texto" id="agregar-proyecto" href="/a-medida/">Sumar proyecto</a></div></div>
    <form id="pedido" autocomplete="off">
      <h2>Solicitud de presupuesto</h2>
      <label>Entrega<select name="entrega"><option>Consultar opciones de entrega</option><option>Consultar retiro en el local</option><option>Consultar envío a domicilio</option></select></label>
      <label>Comentarios (opcional)<textarea name="comentarios" rows="3" maxlength="600" placeholder="Ej. Me interesa la versión en blanco…"></textarea></label>
      <button class="boton">Vista previa para WhatsApp ${flecha}</button>
      <small>Modo demo. El mensaje queda en pantalla, sin envío.</small>
    </form>
  </div>
  <dialog aria-labelledby="titulo-mensaje"><form method="dialog"><button class="icono" aria-label="Cerrar vista previa">${icono('cerrar')}</button></form>
    <h2 id="titulo-mensaje">Vista previa</h2>
    <span>WhatsApp · ${empresa.whatsapp}</span>
    <p id="mensaje"></p><small>Demo privada · Mensaje sin enviar</small>
    <form method="dialog"><button class="boton">Volver a mi consulta</button></form>
  </dialog>
</section>`)
