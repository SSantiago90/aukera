const uno = selector => document.querySelector(selector)
const todos = selector => [...document.querySelectorAll(selector)]
const { productos, muebles } = JSON.parse(uno('#datos').textContent)
const clave = 'aukera.consulta.v1'
const leer = () => JSON.parse(sessionStorage.getItem(clave)) || { cantidades: {} }
let pedido = leer()

function actualizarCuenta() {
  const unidades = Object.values(pedido.cantidades).reduce((total, n) => total + n, 0)
  uno('#cuenta').textContent = unidades + Number(Boolean(pedido.proyecto))
}

function guardar() {
  sessionStorage.setItem(clave, JSON.stringify(pedido))
  actualizarCuenta()
}

function verConsulta() {
  guardar()
  location.assign('/consulta/')
}

const menu = uno('.menu')
function alternarMenu(abierto) {
  menu.setAttribute('aria-expanded', abierto)
  uno('#menu').classList.toggle('abierto', abierto)
  if (abierto) uno('#menu a').focus()
}
menu.onclick = () => alternarMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    alternarMenu(false)
    menu.focus()
  }
})
document.addEventListener('click', event => {
  if (!event.target.closest('header')) alternarMenu(false)
})
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    pedido = leer()
    if (uno('#pedido')) mostrarConsulta()
    alternarMenu(false)
  }
  actualizarCuenta()
})

if (uno('.portada')) {
  const escenas = ['silla-milan', 'silla-tokio', 'silla-tolix'].map(id => productos.find(p => p.id === id))
  let actual = 0
  function avanzar(paso) {
    actual = (actual + paso + escenas.length) % escenas.length
    const p = escenas[actual]
    const imagen = uno('.escena img')
    imagen.src = '/assets/' + p.fotos[0]
    imagen.alt = p.alt[0]
    uno('.etiqueta span').textContent = p.nombre
    uno('.etiqueta').href = '/catalogo/' + p.id + '/'
    uno('.indice span').textContent = String(actual + 1).padStart(2, '0')
    uno('.indice i').style.transform = `translateX(${actual * 100}%)`
  }
  uno('#anterior').onclick = () => avanzar(-1)
  uno('#siguiente').onclick = () => avanzar(1)
}

if (uno('.catalogo')) {
  const buscar = uno('#buscar')
  const tipo = uno('#tipo')
  const opciones = todos('[data-ambiente]')
  const params = new URLSearchParams(location.search)
  let ambiente = opciones.find(b => b.dataset.ambiente === params.get('ambiente'))?.dataset.ambiente || 'Todos'
  buscar.value = (params.get('q') || '').slice(0,90)
  tipo.value = ['Sillas','Mesas'].includes(params.get('tipo')) ? params.get('tipo') : ''
  const normalizar = valor => valor.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

  function filtrar() {
    const consulta = normalizar(buscar.value.trim()).split(/\s+/)
    let cantidad = 0
    for (const tarjeta of todos('article')) {
      const p = productos.find(item => item.id === tarjeta.dataset.id)
      const texto = normalizar([p.nombre,p.tipo,p.ambiente].join(' '))
      tarjeta.hidden = (ambiente !== 'Todos' && ambiente !== p.ambiente)
        || (tipo.value && tipo.value !== p.tipo) || !consulta.every(palabra => texto.includes(palabra))
      if (!tarjeta.hidden) cantidad++
    }
    for (const b of opciones) b.setAttribute('aria-pressed', b.dataset.ambiente === ambiente)
    uno('#resultado').textContent = cantidad + (cantidad === 1 ? ' producto' : ' productos')
    uno('.vacio').hidden = cantidad > 0
    const filtros = new URLSearchParams()
    if (ambiente !== 'Todos') filtros.set('ambiente', ambiente)
    if (tipo.value) filtros.set('tipo', tipo.value)
    if (buscar.value) filtros.set('q', buscar.value)
    history.replaceState(null,'',location.pathname + (filtros.size ? '?' + filtros : ''))
  }
  for (const b of opciones) b.onclick = () => {
    ambiente = b.dataset.ambiente
    filtrar()
  }
  buscar.oninput = tipo.onchange = filtrar
  uno('#limpiar').onclick = () => {
    ambiente = 'Todos'
    tipo.value = buscar.value = ''
    filtrar()
    buscar.focus()
  }
  if (location.hash === '#buscar') buscar.focus()
  window.addEventListener('hashchange', () => {
    if (location.hash === '#buscar') buscar.focus()
  })
  filtrar()
}

function prepararCantidad(control, valor, cambiar) {
  const [menos, mas] = control.querySelectorAll('button')
  function mostrar(numero) {
    valor = numero
    control.querySelector('output').textContent = valor
    menos.disabled = valor === 1
  }
  for (const boton of [menos, mas]) boton.onclick = () => {
    mostrar(valor + (boton === menos ? -1 : 1))
    cambiar(valor)
  }
  mostrar(valor)
}

let unidades = 1
if (uno('.detalle')) {
  prepararCantidad(uno('.cantidad'), 1, valor => unidades = valor)
  if (document.referrer) {
    const anterior = new URL(document.referrer)
    if (anterior.origin === location.origin && anterior.pathname === '/catalogo/') uno('#regresar').href = anterior.href
  }
  const principal = uno('.galeria > img')
  const botones = todos('.miniaturas button')
  for (const boton of botones) boton.onclick = () => {
    for (const otro of botones) otro.setAttribute('aria-pressed', otro === boton)
    principal.src = boton.firstElementChild.src
    principal.alt = boton.firstElementChild.alt
  }
}

for (const boton of todos('[data-sumar]')) {
  boton.onclick = () => {
    const id = boton.dataset.sumar
    const numero = boton.closest('.compra') ? unidades : 1
    pedido.cantidades[id] = (pedido.cantidades[id] || 0) + numero
    verConsulta()
  }
}

const proyecto = uno('#proyecto')
if (proyecto) {
  const campos = proyecto.elements
  const previo = pedido.borrador || pedido.proyecto
  function actualizarMuebles() {
    campos.mueble.replaceChildren(...muebles[campos.ambiente.value].map(m => new Option(m,m)))
  }
  if (previo) {
    campos.ambiente.value = previo.ambiente
    actualizarMuebles()
    campos.mueble.value = previo.mueble
    campos.detalles.value = previo.detalles
    campos.medidas.value = previo.medidas
  }
  if (pedido.proyecto) proyecto.querySelector('button').firstChild.textContent = 'Actualizar proyecto '
  campos.ambiente.oninput = actualizarMuebles
  proyecto.oninput = () => {
    pedido.borrador = Object.fromEntries(new FormData(proyecto))
    guardar()
  }
  proyecto.onsubmit = event => {
    event.preventDefault()
    pedido.proyecto = Object.fromEntries(new FormData(proyecto))
    delete pedido.borrador
    verConsulta()
  }
}

function descripcionProyecto(p) {
  return [p.mueble + ' a medida para ' + p.ambiente.toLowerCase(), p.medidas.trim(), p.detalles.trim()].filter(Boolean).join(' · ')
}

const seleccionados = () => productos.filter(p => pedido.cantidades[p.id])
function quitar(id) {
  if (!confirm('¿Querés quitar este elemento de la consulta?')) return
  if (id) delete pedido.cantidades[id]
  else {
    delete pedido.proyecto
    delete pedido.borrador
  }
  guardar()
  mostrarConsulta()
}

function mostrarConsulta() {
  const seleccion = uno('#seleccion')
  seleccion.replaceChildren()
  for (const p of seleccionados()) {
    const fila = document.createElement('div')
    fila.className = 'linea'
    fila.innerHTML = `<img src="/assets/${p.fotos[0]}" width="94" height="114" alt="${p.alt[0]}">
      <div><a href="/catalogo/${p.id}/">${p.nombre}</a>
      <div class="cantidad"><button aria-label="Restar una unidad de ${p.nombre}">−</button><output></output><button aria-label="Sumar una unidad de ${p.nombre}">+</button></div></div>
      <button class="quitar" aria-label="Quitar ${p.nombre}">Quitar</button>`
    prepararCantidad(fila.querySelector('.cantidad'), pedido.cantidades[p.id], valor => {
      pedido.cantidades[p.id] = valor
      guardar()
    })
    fila.querySelector('.quitar').onclick = () => quitar(p.id)
    seleccion.append(fila)
  }
  if (pedido.proyecto) {
    const fila = document.createElement('div')
    fila.className = 'linea'
    fila.innerHTML = '<div><a href="/a-medida/">Editar proyecto</a><p></p></div><button class="quitar" aria-label="Quitar proyecto">Quitar</button>'
    fila.querySelector('p').textContent = descripcionProyecto(pedido.proyecto)
    fila.querySelector('.quitar').onclick = () => quitar()
    seleccion.append(fila)
  }
  uno('#agregar-proyecto').hidden = Boolean(pedido.proyecto)
  uno('.vacio').hidden = seleccion.childElementCount > 0
  uno('.consulta .pareja').hidden = !seleccion.childElementCount
}

const formulario = uno('#pedido')
if (formulario) {
  mostrarConsulta()
  const campos = formulario.elements
  if (pedido.preferencias) {
    campos.entrega.value = pedido.preferencias.entrega
    campos.comentarios.value = pedido.preferencias.comentarios
  }
  formulario.oninput = () => {
    pedido.preferencias = Object.fromEntries(new FormData(formulario))
    guardar()
  }
  formulario.onsubmit = event => {
    event.preventDefault()
    const lineas = seleccionados().map(p => `• ${pedido.cantidades[p.id]} × ${p.nombre}`)
    if (pedido.proyecto) lineas.push('• ' + descripcionProyecto(pedido.proyecto))
    uno('#mensaje').textContent = [
      'Hola, Aukera. Quisiera solicitar un presupuesto.',
      lineas.join('\n'), campos.entrega.value + '.', campos.comentarios.value.trim(), '¡Gracias!'
    ].filter(Boolean).join('\n\n')
    uno('dialog').showModal()
  }
}
