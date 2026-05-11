# Moodle PDFs Visualizer

Extensión de Chrome que abre PDFs de Moodle inline en el navegador en lugar de forzar su descarga.

## Qué hace

- Elimina el parámetro `forcedownload=1` de links de PDFs
- Funciona en cualquier sitio Moodle que el usuario configure
- Los PDFs se abren en una nueva pestaña en lugar de descargar

## Instalación local

1. Abre Chrome y ve a `chrome://extensions/`
2. Activa "Modo de desarrollador" (Developer mode)
3. Haz clic en "Cargar descomprimida" (Load unpacked)
4. Selecciona este directorio

## Configuración

Al hacer clic en el ícono de la extensión:

1. **Universidades** - Marca las universidades cuyo Moodle quieras usar
2. **Mis dominios** - Agrega cualquier otro dominio de Moodle (ej: `moodle.miuniversidad.edu.ec`)

> La extensión solo solicita permiso para los dominios que tú activas. No tiene acceso a todos los sitios web.

## Dominios predefinidos

- ESPAM Manta (`evirtual.espam.edu.ec`)
- UTM (`evirtual.utm.edu.ec`)
- ULEAM (`aulavirtual.uleam.edu.ec`)
- UASB (`campusvirtual.uasb.edu.ec`)
- UTPL (`eva.utpl.edu.ec`)
- UCuenca (`entornovirtual.ucuenca.edu.ec`)
- UChile (`aula.uchile.cl`)
- PUCV (`moodle.pucv.cl`)

## Archivos

- `manifest.json` - Configuración (Manifest V3)
- `content.js` - Script que procesa los links
- `popup.html/js` - Interfaz de configuración
- `background.js` - Service Worker para permisos dinámicos
