# Aukera Amoblamientos · Demo local

La carpeta `public/` contiene el sitio estático listo para abrir con un servidor local. Usa HTML, CSS y JavaScript. Node.js genera las páginas desde plantillas y datos compartidos. No requiere instalación de paquetes.

## Ejecución en Windows

Desde `clientes/aukera-amoblamientos/03-demo-web/`, con Python 3 disponible, ejecutá este comando en PowerShell.

```powershell
python -m http.server 8731 --bind 127.0.0.1 --directory public
```

Abrí [la demo local](http://127.0.0.1:8731/). Si ya está ejecutándose, usá ese enlace directamente. Las rutas parten de la raíz del servidor. Para detenerlo en la terminal, usá Ctrl+C.

## Edición

- `src/datos.mjs` contiene productos, fotos, atributos, opciones de muebles, canales y enlaces.
- `src/generar.mjs` contiene las plantillas, los horarios, la valoración fechada y el texto institucional.
- `src/iconos.mjs` contiene los iconos de navegación y los dibujos de ambientes.
- `public/estilos.css` y `public/sitio.js` controlan la presentación y las interacciones.
- `public/assets/` contiene fotografías, fuentes locales y licencias tipográficas. La procedencia de las fotos figura en `../02-recursos-visuales/RECURSOS.md`.

Después de editar los archivos de `src/`, regenerá el HTML desde esta carpeta con Node.js. Se probó con Node 24.

```powershell
node src/generar.mjs
```

El generador escribe las páginas de las rutas vigentes. Si retirás un producto, revisá también su carpeta anterior en `public/catalogo/`. Los cambios en CSS y JS se ven al recargar.

## Alcance

La selección y el borrador se guardan en `sessionStorage` por pestaña. La vista previa termina en pantalla. El mapa integrado requiere Internet. El sitio se sirve en la interfaz local y las páginas declaran `noindex,nofollow,noarchive`.

Antes de un eventual lanzamiento autorizado corresponde confirmar contenido y permisos, definir el dominio y las URLs canónicas, preparar sitemap y reglas de rastreo, configurar Search Console y revisar indexación y canales reales.
