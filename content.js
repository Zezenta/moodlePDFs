/**
 * Content script para Moodle PDFs Inline
 *
 * Elimina el parámetro forcedownload=1 de los links de PDFs
 * para que el navegador los abra inline en lugar de descargarlos.
 */

// Regex para detectar y remover forcedownload=1 con sus variantes
const FORCED_DOWNLOAD_REGEX = /[?&]forcedownload=1(&?)/g;

/**
 * Limpia una URL removiendo el parámetro forcedownload=1
 * @param {string} url - La URL original
 * @returns {string} - La URL sin forcedownload=1
 */
function cleanUrl(url) {
  if (!url || typeof url !== 'string') return url;

  // Remover forcedownload=1 manejando tanto ? como &
  let cleaned = url.replace(FORCED_DOWNLOAD_REGEX, (match, trailing) => {
    // Si queda un & al principio o un ? solos, los limpiamos
    return trailing === '&' ? '&' : '';
  });

  // Limpiar caracteres sobrantes (?, &)
  cleaned = cleaned.replace(/[?&]$/, '');

  return cleaned;
}

/**
 * Procesa un elemento <a> y remueve forcedownload de su href
 * @param {HTMLAnchorElement} link
 */
function processLink(link) {
  const originalHref = link.getAttribute('href');
  if (!originalHref || !originalHref.includes('forcedownload=1')) {
    return;
  }

  const cleanedHref = cleanUrl(originalHref);

  // Solo actualizar si realmente cambió
  if (cleanedHref !== originalHref) {
    link.setAttribute('href', cleanedHref);
  }
}

/**
 * Procesa todos los links en el documento actual
 */
function processAllLinks() {
  const links = document.querySelectorAll('a[href*="forcedownload=1"]');
  links.forEach(processLink);
}

/**
 * Intercepta clicks en links con forcedownload=1
 * y los abre en una nueva pestaña sin el parámetro
 */
function interceptClicks(e) {
  const link = e.target.closest('a');
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href || !href.includes('forcedownload=1')) return;

  // Prevenir el comportamiento por defecto
  e.preventDefault();
  e.stopPropagation();

  // Abrir en nueva pestaña con la URL limpia
  const cleanedUrl = cleanUrl(href);
  window.open(cleanedUrl, '_blank');
}

/**
 * Observa cambios en el DOM para procesar links dinámicos
 */
function setupMutationObserver() {
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'childList') {
        // Revisar nuevos nodos añadidos
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            // Si es un link, procesarlo
            if (node.tagName === 'A' && node.href?.includes('forcedownload=1')) {
              processLink(node);
            }
            // Si contiene links, procesarlos
            const nestedLinks = node.querySelectorAll?.('a[href*="forcedownload=1"]');
            nestedLinks?.forEach(processLink);
          }
        });
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// === Inicialización ===

// 1. Procesar links existentes al cargar
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    processAllLinks();
    setupMutationObserver();
  });
} else {
  processAllLinks();
  setupMutationObserver();
}

// 2. Interceptar clicks en el documento
document.addEventListener('click', interceptClicks, true);
