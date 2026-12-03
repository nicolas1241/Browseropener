const addressForm = document.querySelector('#addressForm');
const searchForm = document.querySelector('#searchForm');
const address = document.querySelector('#address');
const search = document.querySelector('#search');
const content = document.querySelector('#content');
const notice = document.querySelector('#notice');
const openExternal = document.querySelector('#openExternal');
let currentUrl = '';
let lastTabTitle = 'Neue Seite';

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
  search.value = '';
  notice.hidden = true;

  const wrap = document.createElement('div');
  wrap.className = 'preview-wrap';
  const frame = document.createElement('iframe');
  frame.className = 'preview';
  frame.title = 'Geöffnete Webseite';
  frame.referrerPolicy = 'no-referrer';
  frame.src = url;
  wrap.appendChild(frame);
  content.replaceChildren(wrap);

  try {
    lastTabTitle = new URL(url).hostname.replace(/^www\./, '');
  } catch {
    lastTabTitle = 'Neue Seite';
  }
  document.querySelector('.tab-title').textContent = lastTabTitle;

  window.setTimeout(() => {
    if (currentUrl === url) notice.hidden = false;
  }, 2500);
}

addressForm.addEventListener('submit', event => {
  event.preventEvent?.();
  event.preventDefault();
  openUrl(address.value);
});

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  openUrl(search.value);
});

document.querySelectorAll('[data-url]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    openUrl(link.dataset.url);
  });
});

openExternal.addEventListener('click', () => {
  if (currentUrl) window.open(currentUrl, '_blank', 'noopener,noreferrer');
});

document.querySelector('#reload').addEventListener('click', () => {
  if (currentUrl) openUrl(currentUrl);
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
        <input id="search" type="search" placeholder="Adresse oder Suche eingeben" aria-label="Adresse oder Suche" />
      </form>
      <div class="shortcuts">
        <a href="#" data-url="https://www.google.com"><span class="shortcut google">G</span><small>Google</small></a>
        <a href="#" data-url="https://www.youtube.com"><span class="shortcut youtube">▶</span><small>YouTube</small></a>
        <a href="#" data-url="https://github.com"><span class="shortcut github">GH</span><small>GitHub</small></a>
        <a href="#" data-url="https://de.wikipedia.org"><span class="shortcut wiki">W</span><small>Wikipedia</small></a>
      </div>
    </div>`;
  location.reload = location.reload;
  location.href = './';
});
