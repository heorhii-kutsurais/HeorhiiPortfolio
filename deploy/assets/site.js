/* All texts, links and pictures are in index.html. This file only makes the page respond:
   the first screen, the filter and the video window. */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];


/* ============ FIRST SCREEN ============ */
/* A tile shows its game at the top of the page. Everything is taken from the game's card below. */
const art = $('#art');
const info = $('#info');
const rail = $('#rail');
const tiles = $$('.tile', rail);
const aboutMe = { art: art.innerHTML, info: info.innerHTML };

const cardOf = tile => document.getElementById(tile.dataset.game);

// name-1-s.webp is the small picture for the card, name-1.webp is the same picture for the first screen
const enlarge = html => html.replaceAll('-s.webp', '.webp').replaceAll(' loading="lazy"', '');

function artOf(card) {
  if (card.dataset.art) {
    return `<img class="tall" src="${card.dataset.art}" alt="">`;
  }
  const phones = $$('.phone', card).slice(0, 3).map(phone => enlarge(phone.outerHTML));
  return phones.length > 1 ? `<div class="fan">${phones.join('')}</div>` : phones[0];
}

function infoOf(card) {
  const label = $('.lab', card);
  const downloads = $('.meta b', card);
  const video = $('[data-video]', card);
  const stores = $$('.stores a', card).map(link => `<a class="btn on" href="${link.href}" target="_blank" rel="noopener">${link.innerHTML}</a>`);

  return `
    <p class="over">${label ? `${label.innerHTML} · ` : ''}${$('.meta span', card).innerHTML}</p>
    <h2>${$('h3', card).innerHTML}</h2>
    ${downloads ? `<p class="dl"><b>${downloads.textContent.split(' ')[0]}</b>downloads</p>` : ''}
    <p class="lead">${$('.txt', card).innerHTML}</p>
    <p class="cta">
      ${video ? `<button class="btn" data-video="${video.dataset.video}"><svg aria-hidden="true"><use href="#play"></use></svg>Watch gameplay</button>` : ''}
      ${stores.join('')}
    </p>`;
}

function pick(tile) {
  const card = cardOf(tile);

  for (const other of tiles) {
    other.setAttribute('aria-selected', other === tile);
    other.tabIndex = other === tile ? 0 : -1;
  }
  document.body.style.setProperty('--c', card ? card.dataset.color : '');
  art.innerHTML = card ? artOf(card) : aboutMe.art;
  art.classList.toggle('has-phone', Boolean($('.phone', art)));
  info.innerHTML = card ? infoOf(card) : aboutMe.info;
}

rail.addEventListener('click', event => {
  const tile = event.target.closest('.tile');
  if (tile) pick(tile);
});

rail.addEventListener('keydown', event => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  const next = tiles[(tiles.indexOf(document.activeElement) + step + tiles.length) % tiles.length];
  pick(next);
  next.focus();
});

// The pictures of a game start loading while the pointer is still over its tile
rail.addEventListener('pointerover', event => {
  const card = cardOf(event.target.closest('.tile') || rail);
  if (card) document.createElement('div').innerHTML = artOf(card);
});

// A game named in the experience opens on the first screen
$('#experience').addEventListener('click', event => {
  const link = event.target.closest('.lnk');
  const tile = link && tiles.find(item => `#${item.dataset.game}` === link.hash);
  if (!tile) return;
  event.preventDefault();
  pick(tile);
  scrollTo({ top: 0 });
  tile.focus({ preventScroll: true });
});


/* ============ FILTER ============ */
const chips = $$('#chips .chip');
const cards = $$('#grid .card');

$('#chips').addEventListener('click', event => {
  const chip = event.target.closest('.chip');
  if (!chip) return;
  const type = chip.dataset.type;

  chips.forEach(item => item.setAttribute('aria-pressed', item === chip));
  cards.forEach((card, i) => {
    card.hidden = Boolean(type) && card.dataset.type !== type;
    card.classList.toggle('big', !type && i < 2);
  });
});


/* ============ VIDEO ============ */
const dialog = $('#dialog');
const player = $('#player');

document.addEventListener('click', event => {
  const button = event.target.closest('[data-video]');
  if (!button) return;
  const id = button.dataset.video;

  // YouTube does not play inside a page that was opened as a file, so then the video opens in a tab
  if (location.protocol === 'file:') {
    window.open(`https://www.youtube.com/watch?v=${id}`, '_blank', 'noopener');
    return;
  }
  $('#dialog-title').textContent = $('h2, h3', button.closest('.card, .proto, .info')).textContent;
  player.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
  dialog.showModal();
});

$('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  player.src = 'about:blank';
});
