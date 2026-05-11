/**
 * Popup simplificado para Moodle PDFs Inline
 * - Detecta el sitio actual y ofrece activarlo con un clic
 * - Lista de sitios activos con opción de quitar
 * - Botones para agregar sitios predefinidos
 */

// Universidades predefinidas
const PRESETS = [
  { domain: 'evirtual.espam.edu.ec', name: 'ESPM' },
  { domain: 'evirtual.utm.edu.ec', name: 'UTM' },
  { domain: 'aulavirtual.uleam.edu.ec', name: 'ULEAM' },
  { domain: 'campusvirtual.uasb.edu.ec', name: 'UASB' },
  { domain: 'eva.utpl.edu.ec', name: 'UTPL' },
  { domain: 'entornovirtual.ucuenca.edu.ec', name: 'UCuenca' },
  { domain: 'aula.uchile.cl', name: 'UChile' },
  { domain: 'moodle.pucv.cl', name: 'PUCV' },
];

const STORAGE_KEY = 'active_domains';
const PRESET_PREFIX = 'preset_';
const CUSTOM_PREFIX = 'custom_';

/**
 * Obtiene dominios activos desde storage
 */
async function getActiveDomains() {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  return data[STORAGE_KEY] || [];
}

/**
 * Guarda dominios activos
 */
async function saveActiveDomains(domains) {
  await chrome.storage.local.set({ [STORAGE_KEY]: domains });
}

/**
 * Verifica si tenemos permiso para un dominio
 */
async function hasPermission(domain) {
  return await chrome.permissions.contains({
    origins: [`*://${domain}/*`]
  });
}

/**
 * Solicita permiso y agrega dominio
 */
async function addDomain(domain) {
  const granted = await chrome.permissions.request({
    origins: [`*://${domain}/*`]
  });
  if (!granted) return false;

  const active = await getActiveDomains();
  if (!active.includes(domain)) {
    await saveActiveDomains([...active, domain]);
  }
  return true;
}

/**
 * Remueve dominio
 */
async function removeDomain(domain) {
  await chrome.permissions.remove({
    origins: [`*://${domain}/*`]
  });

  const active = await getActiveDomains();
  await saveActiveDomains(active.filter(d => d !== domain));
}

/**
 * Obtiene el dominio del tab actual
 */
async function getCurrentDomain() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.url) return null;

    const url = new URL(tab.url);
    return url.hostname;
  } catch {
    return null;
  }
}

/**
 * Renderiza sitio actual
 */
async function renderCurrentSite() {
  const domainEl = document.getElementById('currentDomain');
  const btnEl = document.getElementById('activateBtn');

  const domain = await getCurrentDomain();

  if (!domain) {
    domainEl.textContent = 'Navega a un sitio web';
    btnEl.disabled = true;
    btnEl.textContent = 'No disponible';
    return;
  }

  domainEl.textContent = domain;
  const isActive = await hasPermission(domain);

  if (isActive) {
    btnEl.textContent = '✓ Activado';
    btnEl.classList.add('active');
    btnEl.disabled = true;
  } else {
    btnEl.textContent = 'Activar para este Moodle';
    btnEl.classList.remove('active');
    btnEl.disabled = false;

    btnEl.onclick = async () => {
      const added = await addDomain(domain);
      if (added) {
        await render();
      }
    };
  }
}

/**
 * Renderiza predefinidos
 */
async function renderPresets() {
  const container = document.getElementById('presets');
  container.innerHTML = '';

  const active = await getActiveDomains();

  for (const { domain, name } of PRESETS) {
    const btn = document.createElement('button');
    btn.className = 'preset-btn';
    btn.textContent = name;

    const isActive = active.includes(domain);
    if (isActive) {
      btn.classList.add('added');
      btn.textContent = `${name} ✓`;
    }

    btn.onclick = async () => {
      if (isActive) {
        await removeDomain(domain);
      } else {
        await addDomain(domain);
      }
      await render();
    };

    container.appendChild(btn);
  }
}

/**
 * Renderiza lista de sitios activos
 */
async function renderActiveList() {
  const container = document.getElementById('activeList');
  const active = await getActiveDomains();

  if (active.length === 0) {
    container.innerHTML = '<div class="no-sites">Ningún sitio activado</div>';
    return;
  }

  container.innerHTML = '';
  for (const domain of active) {
    const div = document.createElement('div');
    div.className = 'site-item';

    const span = document.createElement('span');
    span.textContent = domain;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.innerHTML = '×';
    removeBtn.onclick = async () => {
      await removeDomain(domain);
      await render();
    };

    div.appendChild(span);
    div.appendChild(removeBtn);
    container.appendChild(div);
  }
}

/**
 * Renderiza todo
 */
async function render() {
  await Promise.all([
    renderCurrentSite(),
    renderPresets(),
    renderActiveList()
  ]);
}

// Inicializar
document.addEventListener('DOMContentLoaded', render);
