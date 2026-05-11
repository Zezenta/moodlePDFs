/**
 * Service Worker para Moodle PDFs Inline
 *
 * Registra content scripts dinámicamente cuando se agregan nuevos permisos
 */

// Content script a inyectar
const CONTENT_SCRIPT = {
  js: ['content.js'],
  runAt: 'document_end'
};

/**
 * Registra content scripts para los permisos actuales
 */
async function registerContentScripts() {
  const permissions = await chrome.permissions.getAll();

  // Filtrar solo origins que parezcan dominios web
  const origins = permissions.origins.filter(o => o.startsWith('*://') && o.includes('/*'));

  // Remover scripts registrados anteriormente
  const registered = await chrome.scripting.getRegisteredContentScripts();
  if (registered.length > 0) {
    const ids = registered.map(s => s.id);
    await chrome.scripting.unregisterContentScripts({ ids });
  }

  // Registrar nuevos scripts
  if (origins.length > 0) {
    await chrome.scripting.registerContentScripts(
      origins.map((origin, i) => ({
        ...CONTENT_SCRIPT,
        id: `moodlepdfs_${i}`,
        matches: [origin]
      }))
    );
  }
}

/**
 * Escucha cambios en permisos y actualiza content scripts
 */
chrome.permissions.onAdded.addListener(registerContentScripts);
chrome.permissions.onRemoved.addListener(registerContentScripts);

// Registrar al iniciar
registerContentScripts();
