# Política de Privacidad - Moodle PDFs Visualizer

**Última actualización:** 11 de mayo de 2026
**Versión:** 1.0

## Resumen

Moodle PDFs Visualizer **no recopila, transmite ni almacena ningún dato personal**. Esta extensión funciona completamente de forma local en tu navegador.

## Datos que NO recopilamos

- ✅ No recopilamos tu dirección IP
- ✅ No recopilamos tu historial de navegación
- ✅ No accedemos a tus cookies
- ✅ No accedemos a tus contraseñas
- ✅ No enviamos datos a ningún servidor
- ✅ No utilizamos analytics ni telemetría
- ✅ No compartimos datos con terceros

## Permisos solicitados y su uso

### storage
Guardamos únicamente la **lista de dominios de Moodle** que has activado (ej: `evirtual.espam.edu.ec`). Esto permite que tus preferencias se mantengan al cerrar el navegador.

### scripting
Permite inyectar el script en los dominios que has activado. Solo se inyecta `content.js`, que modifica URLs localmente.

### host_permissions
Necesario para acceder al DOM de las páginas de Moodle que has activado explícitamente. Sin este permiso, la extensión no podría modificar los links de PDF.

## ¿Qué hace esta extensión?

Esta extensión:
1. Lee el DOM de las páginas de Moodle que tú activas
2. Busca links que contengan `forcedownload=1`
3. Elimina ese parámetro de la URL
4. Los PDFs se abren inline en tu navegador en lugar de descargarse

Todo esto ocurre **localmente en tu navegador**. No hay comunicación con servidores externos.

## Contacto

Si tienes preguntas sobre esta política de privacidad:

- **GitHub:** [Crear issue en el repositorio]
- **Email:** [tu-email@example.com]

## Código fuente

El código completo de esta extensión es de código abierto y está disponible en:

**https://github.com/[tu-usuario]/moodlepdfs**

Puedes revisar el código para verificar que no recopilamos ningún dato.
