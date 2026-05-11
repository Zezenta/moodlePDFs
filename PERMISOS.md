# Justificación de Permisos - Moodle PDFs Visualizer

## storage
**¿Qué hace?** Guarda la lista de dominios que el usuario ha activado.

**¿Por qué es necesario?**
- La extensión permite al usuario activar múltiples dominios de Moodle
- Esta lista debe persistir entre sesiones del navegador
- Sin este permiso, el usuario tendría que reactivar sus dominios cada vez que reinicia Chrome

**¿Qué datos se almacenan?**
- Solo URLs de dominios (ej: `evirtual.espam.edu.ec`)
- Ningún dato personal, cookies o información de navegación

---

## scripting
**¿Qué hace?** Registra content scripts dinámicamente para los dominios activados.

**¿Por qué es necesario?**
- La extensión permite agregar cualquier dominio de Moodle, no solo una lista predefinida
- Cuando el usuario activa un nuevo dominio, se debe inyectar el content script en ese sitio
- La API `chrome.scripting` es la forma correcta en Manifest V3 para registrar scripts en dominios agregados dinámicamente

**¿Qué scripts se inyectan?**
- Solo `content.js`: un script que modifica URLs locales para quitar el parámetro `forcedownload=1`
- El script es completamente local, no hace peticiones a ningún servidor externo

---

## host_permissions
**¿Qué hace?** Permite que la extensión funcione en los dominios de Moodle que el usuario activa explícitamente.

**¿Por qué es necesario?**
- El content script necesita ejecutarse en las páginas de Moodle para modificar los links de PDF
- Sin este permiso, la extensión no puede acceder al DOM de las páginas

**¿Qué dominios se incluyen?**
- Solo los que el usuario activa explícitamente desde el popup
- Inicialmente solo `evirtual.espam.edu.ec` como ejemplo
- El usuario tiene control total sobre qué dominios agregar

**NOTA IMPORTANTE**: La extensión NO utiliza `<all_urls>`. Solo solicita permiso para los dominios específicos que el usuario elige.

---

## Resumen de privacidad

| Permiso | Uso | ¿Recopila datos? |
|---------|-----|------------------|
| storage | Guardar lista de dominios activos | No |
| scripting | Inyectar content script | No |
| host_permissions | Ejecutar en páginas Moodle | No |

**La extensión no:**
- No rastrea la navegación del usuario
- No envía datos a ningún servidor
- No accede a cookies, contraseñas o información sensible
- No modifica ninguna página que no sea Moodle
- No tiene analytics ni telemetría
