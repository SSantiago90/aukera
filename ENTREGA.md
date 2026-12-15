# Aukera Amoblamientos · Etapa 03

**Lista para audiovisual** · 15/12/2026

[Demo local](http://127.0.0.1:8731/) · [Ejecución y edición](README.md) · [Capturas](capturas/)

## Diseño y recorrido comercial

La portada toma el bordó de la marca y contrapone la tipografía de Instrument Serif con el detalle de la silla Milán. DM Sans se usa en textos y controles. Las flechas permiten comparar tres piezas y abrir la ficha de la que se ve en pantalla. Los accesos de hogar, oficina y muebles a medida llevan a recorridos distintos.

El catálogo reúne ocho piezas con búsquedas por nombre, tipo y ambiente. Las fichas incluyen atributos, piezas relacionadas y cantidades. Milán y Tokio tienen dos imágenes cada una. La consulta combina artículos de línea y un proyecto editable con ambiente, mueble, medidas y comentarios. Permite preguntar por opciones de entrega, retiro o envío, sujetas a confirmación. La vista previa para WhatsApp funciona localmente, sin abrir conversaciones ni calcular importes.

La demo está en `clientes/aukera-amoblamientos/03-demo-web/`. HTML estático generado con Node.js, CSS y JavaScript local. Las 14 rutas incluyen inicio, catálogo, ocho fichas, A medida, Nosotros, Contacto y Mi consulta.

## Material y límites

- [Ficha comercial](../01-investigacion/FICHA.md) e [inventario](../02-recursos-visuales/RECURSOS.md). Se usaron R01–R06, R08–R11, R14 y R15. Las piezas de catálogo conservan sus gráficos originales. Algunas son portadas de reels de resolución limitada. Se requieren autorizaciones antes de publicar las imágenes y el logo.
- El Instagram aportado coincide en marca, dirección y productos. Se tomó el número del enlace de catálogo de WhatsApp publicado en el perfil. [Instagram](https://www.instagram.com/aukera_amoblamientos/)
- Contacto muestra el horario de Google aportado por Santiago, incluida la medianoche del sábado. Facebook difiere. Confirmar la vigencia con el comercio, al igual que la disponibilidad del correo. El mapa identifica el local de San Luis 887 y muestra 3,0/5 en 3 valoraciones. El texto de reputación está fechado. [Google Maps](https://www.google.com/maps/search/?api=1&query=Aukera%20Amoblamientos&query_place_id=ChIJnamM8q3prZUR6qLikdBnaak)
- La sección A medida describe el proceso documentado. Quedan pendientes fotografías autorizadas de instalaciones terminadas. Precios, stock y condiciones de entrega se consultan. Las cantidades y dimensiones de las capturas son ejemplos ingresados durante las pruebas.
- Servidor limitado a la máquina local y páginas con directiva de exclusión de indexación. El mapa interactivo depende de Internet. Los datos del pedido se mantienen en la pestaña.

## Comprobaciones

Se recorrieron las 14 rutas en Chrome a 1440 × 900 y 390 × 844. Se comprobaron respuestas HTTP, enlaces internos, carga de imágenes, encabezado principal, exclusión de indexación y ancho del documento. Se revisaron visualmente inicio, catálogo, Tokio, Nosotros, A medida, Contacto, consulta y pie de página en ambas vistas. También se comprobó el ancho de las páginas principales a 320, 721, 768, 921 y 1024 píxeles.

Funcionaron el menú móvil, el cambio de producto en portada, la galería, los filtros combinados, la búsqueda sin tildes, la recuperación tras cero coincidencias, la suma directa, la edición de cantidades, la eliminación confirmada, el proyecto y la vista previa. Se verificó que la selección persiste tras recargar. La revisión se hizo con navegador de escritorio y emulación móvil. Quedan sin medir Lighthouse y conformidad WCAG.

## Capturas y recorrido sugerido

Los 16 PNG usan los sufijos `-mobile` y `-desktop`. Las vistas de página completa conservan el ancho de cada dispositivo.

1. Abrir `/` y pasar de Milán a Tokio con la flecha derecha. Ver `hero`.
2. Explorar Oficina en `/catalogo/` y abrir `/catalogo/silla-tokio/`. Ver `catalogo` y `tokio`.
3. Seleccionar dos unidades y sumar a la consulta. En `/a-medida/`, elegir Oficina, Escritorio e ingresar 140 × 65 cm. Ver `medida`.
4. En `/consulta/` elegir consultar retiro en el local y abrir la vista previa. Ver `consulta` y `presupuesto`.
5. Para ubicación e historia se incluyen `contacto` y `nosotros`.

Como oportunidad posterior, conviene fotografiar proyectos terminados y preparar versiones limpias de las fichas de redes. Tiempo humano, ejecución total de IA y costo sin medición consolidada.
