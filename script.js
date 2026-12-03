const addressForm = document.querySelector('#addressForm');
const address = document.querySelector('#address');
const content = document.querySelector('#content');
const notice = document.querySelector('#notice');
const openExternal = document.querySelector('#openExternal');
let currentUrl = '';

function normalizeUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/)/i.test(trimmed)) return trimmed;
  if (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed) && !trimmed.includes(' ')) return `https://${trimmed}`;
  return `https://www.google.com/search?q=${encodeURIComponent(trimmed)}`;
}

function openUrl(value) {
  const url = normalizeUrl(value);
  if (!url) return;

  currentUrl = url;
  address.value = url;
  document.querySelector('.tab-title').textContent = new URL(url).hostname.replace(/^www\./, '');

  // Arbitrary sites commonly block iframe embedding with CSP or X-Frame-Options.
  // Open the requested page directly from the user's click/submit gesture instead.
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  notice.hidden = false;
  notice.querySelector('strong').textContent = opened
    ? 'Die Website wurde in einem neuen Tab geöffnet.'
    : 'Der Browser hat das neue Fenster blockiert.';
  notice.querySelector('p').textContent = opened
    ? 'Viele Websites verbieten die Einbettung in andere Seiten. Deshalb wird die Website direkt in einem eigenen Tab angezeigt.'
    : 'Erlaube Pop-ups für diese Seite oder nutze die Schaltfläche, um die Website zu öffnen.';
  openExternal.textContent = 'Website öffnen';
}

addressForm.addEventListener('submit', event => {
  event.preventDefault();
  openUrl(address.value);
});

content.addEventListener('submit', event => {
  if (event.target.id !== 'searchForm') return;
  event.preventDefault();
  openUrl(event.target.querySelector('input').value);
});

content.addEventListener('click', event => {
  const link = event.target.closest('[data-url]');
  if (!link) return;
  event.preventDefault();
  openUrl(link.dataset.url);
});

openExternal.addEventListener('click', () => {
  if (currentUrl) window.open(currentUrl, '_blank', 'noopener,noreferrer');
});

document.querySelector('#reload').addEventListener('click', () => {
  if (currentUrl) window.open(currentUrl, '_blank', 'noopener,noreferrer');
});

document.querySelector('#newTab').addEventListener('click', () => {
  currentUrl = '';
  notice.hidden = true;
  address.value = '';
  document.querySelector('.tab-title').textContent = 'Neue Seite';
  content.innerHTML = `
    <div class="home">
      <div class="orb"><span>B</span></div>
      <h1>Wohin möchtest du gehen?</h1>
      <form id="searchForm" class="search-form">
        <span aria-hidden="true">⌕</span>
        <input type="search" placeholder="Adresse oder Suche eingeben" aria-label="Adresse oder Suche" />
      </form>
      <div class="shortcuts">
        <a href="#" data-url="https://www.google.com"><span class="shortcut google">G</span><small>Google</small></a>
        <a href="#" data-url="https://www.youtube.com"><span class="shortcut youtube">▶</span><small>YouTube</small></a>
        <a href="#" data-url="https://github.com"><span class="shortcut github">GH</span><small>GitHub</small></a>
        <a href="#" data-url="https://de.wikipedia.org"><span class="shortcut wiki">W</span><small>Wikipedia</small></a>
      </div>
    </div>`;
});
