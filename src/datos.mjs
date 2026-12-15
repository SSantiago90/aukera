export const empresa = {
  instagram: 'https://www.instagram.com/aukera_amoblamientos/',
  facebook: 'https://www.facebook.com/534330030349595/',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Aukera%20Amoblamientos&query_place_id=ChIJnamM8q3prZUR6qLikdBnaak',
  llegar: 'https://www.google.com/maps/dir/?api=1&destination=-31.392350%2C-58.018660&destination_place_id=ChIJnamM8q3prZUR6qLikdBnaak',
  direccion: 'San Luis 887, Concordia, Entre Ríos',
  telefono: '0345 423-0891',
  whatsapp: '+54 9 345 410-0722',
  correo: 'info@aukeramuebles.com.ar'
}

export const productos = [
  {
    id: 'silla-milan', nombre: 'Silla Milán', tipo: 'Sillas', ambiente: 'Hogar',
    fotos: ['sillas-milan.webp', 'comedor-sillas-milan.jpg'],
    alt: ['Sillas Milán apiladas en blanco y negro con patas de madera', 'Comedor con seis sillas Milán alrededor de una mesa'],
    texto: 'El respaldo curvo y las líneas simples de la Milán acompañan la mesa del comedor. Cuando necesitás liberar espacio, podés apilar las sillas.',
    atributos: { Diseño: 'Apilable', Colores: 'Blanco y negro' }
  },
  {
    id: 'silla-tokio', nombre: 'Silla Tokio', tipo: 'Sillas', ambiente: 'Oficina',
    fotos: ['silla-tokio.webp', 'silla-tokio-detalle.jpg'],
    alt: ['Silla Tokio negra frente al escritorio', 'Detalle de la malla y del respaldo de la Tokio'],
    texto: 'Una silla de oficina de respaldo alto para armar tu puesto de trabajo. El modelo de la foto combina malla negra, apoyabrazos y apoyacabeza.',
    atributos: { Diseño: 'Ergonómico', Uso: 'Escritorio y oficina' }
  },
  {
    id: 'mesa-eames-circular', nombre: 'Mesa Eames circular', tipo: 'Mesas', ambiente: 'Hogar',
    fotos: ['mesa-eames-circular-portada.jpg'], alt: ['Mesa circular blanca con sillas en un comedor'],
    texto: 'La mesa circular deja libre el paso en las esquinas del comedor. Podés combinarla con sillas Eames o Milán.',
    atributos: { Forma: 'Circular', Diámetro: '90 o 110 cm' }
  },
  {
    id: 'silla-tolix', nombre: 'Silla Tólix 2.0', tipo: 'Sillas', ambiente: 'Hogar',
    fotos: ['silla-tolix.jpg'], alt: ['Sillas Tólix negras junto a una mesa rectangular de madera'],
    texto: 'Una silla de líneas industriales para reunir a todos alrededor de la mesa, desde el comedor hasta la galería.',
    atributos: { Estilo: 'Industrial', Uso: 'Quincho, galería y jardín' }
  },
  {
    id: 'silla-fresa', nombre: 'Silla Fresa', tipo: 'Sillas', ambiente: 'Oficina',
    fotos: ['silla-fresa.jpg'], alt: ['Sillas Fresa con apoyabrazos blancos en una mesa de trabajo'],
    texto: 'La Fresa combina respaldo de malla, asiento de espuma de alta densidad y apoyabrazos. La regulación neumática permite ajustar la altura a tu escritorio.',
    atributos: { Altura: 'Regulable', Personalización: 'Malla, base, plásticos y ruedas' }
  },
  {
    id: 'silla-eames', nombre: 'Silla Eames', tipo: 'Sillas', ambiente: 'Hogar',
    fotos: ['silla-eames-publicacion.webp'], alt: ['Silla Eames de asiento blanco con patas de madera'],
    texto: 'Una silla liviana y fácil de limpiar que podés mover del comedor al escritorio. Las patas de madera contrastan con el asiento de una sola pieza.',
    atributos: { Colores: 'Blanco y negro', Uso: 'Comedor, escritorio y local' }
  },
  {
    id: 'mesa-aura', nombre: 'Mesa Aura', tipo: 'Mesas', ambiente: 'Hogar',
    fotos: ['mesa-aura-sillas-tolix.jpg'], alt: ['Mesa Aura de vidrio templado combinada con sillas Tólix en el catálogo de Aukera'],
    texto: 'La cubierta transparente deja pasar la luz y permite ver la estructura de la mesa. En este comedor se combina con sillas Tólix.',
    atributos: { Tapa: 'Vidrio templado', Uso: 'Comedor' }
  },
  {
    id: 'mesa-eames', nombre: 'Mesa Eames', tipo: 'Mesas', ambiente: 'Hogar',
    fotos: ['mesa-eames-publicacion.webp'], alt: ['Mesa Eames de 120 por 80 centímetros en un comedor'],
    texto: 'Esta versión de la mesa Eames tiene una tapa de 120 por 80 centímetros. Tomá esas dos medidas en tu comedor y sumá espacio para retirar las sillas.',
    atributos: { Medidas: '120 × 80 cm', Uso: 'Comedor' }
  }
]

export const muebles = {
  Hogar: ['Cocina', 'Placard', 'Vestidor', 'Rack de TV'],
  Oficina: ['Escritorio', 'Biblioteca', 'Armario', 'Puesto de coworking']
}
