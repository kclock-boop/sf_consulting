const items = [...document.querySelectorAll('.agenda-item')];
const search = document.querySelector('#agenda-search');
const jump = document.querySelector('#agenda-jump');
const count = document.querySelector('#agenda-count');
const noResults = document.querySelector('#no-results');
const searchIndex = items.map((item) => item.textContent.toLocaleLowerCase('ko-KR').normalize('NFC'));

function filterAgenda() {
  const terms = search.value.trim().toLocaleLowerCase('ko-KR').normalize('NFC').split(/\s+/).filter(Boolean);
  let visible = 0;
  items.forEach((item, index) => {
    const matches = terms.every((term) => searchIndex[index].includes(term));
    item.hidden = !matches;
    visible += Number(matches);
  });
  count.textContent = terms.length ? `검색 결과 ${visible}개` : `${items.length}개 안건`;
  noResults.hidden = visible > 0;
}

function openAgenda(id, focus = false) {
  const target = document.getElementById(id);
  const item = target?.closest('.agenda-item');
  if (!item) return;
  if (item.hidden) {
    search.value = '';
    filterAgenda();
  }
  item.open = true;
  if (focus) item.querySelector('summary').focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
}

items.forEach((item) => { item.open = false; });
document.querySelector('.toolbar').hidden = false;
search.addEventListener('input', filterAgenda);
jump.addEventListener('change', () => {
  const target = jump.value;
  jump.value = '';
  if (!target) return;
  if (location.hash !== `#${target}`) history.pushState(null, '', `#${target}`);
  openAgenda(target, true);
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  const target = link.hash.slice(1);
  if (!document.getElementById(target)?.closest('.agenda-item')) return;
  link.addEventListener('click', (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    openAgenda(target, true);
  });
});

let printState;
window.addEventListener('beforeprint', () => {
  if (printState) return;
  printState = items.map((item) => item.open);
  items.forEach((item) => { item.open = true; });
});
window.addEventListener('afterprint', () => {
  if (!printState) return;
  items.forEach((item, index) => { item.open = printState[index]; });
  printState = undefined;
});
document.querySelector('#print').addEventListener('click', () => window.print());
window.addEventListener('hashchange', () => openAgenda(location.hash.slice(1)));
filterAgenda();
openAgenda(location.hash.slice(1));

const carol = document.querySelector('#christmas-audio');
const carolPlay = document.querySelector('#carol-play');
const carolError = document.querySelector('#carol-error');

if (carol && carolPlay && carolError) {
  function updateCarolButton() {
    carolPlay.textContent = carol.paused ? '캐럴 재생' : '캐럴 일시정지';
  }

  for (const event of ['play', 'pause', 'ended']) {
    carol.addEventListener(event, updateCarolButton);
  }

  carolPlay.addEventListener('click', async () => {
    carolError.hidden = true;
    if (!carol.paused) {
      carol.pause();
      return;
    }
    try {
      await carol.play();
    } catch (error) {
      if (error.name !== 'AbortError') carolError.hidden = false;
    }
  });

  carol.hidden = true;
  carolPlay.hidden = false;
}

const christmasCard = document.querySelector('#christmas-card');
const fireplaceButton = document.querySelector('#fireplace-motion');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if (christmasCard && fireplaceButton) {
  function setFireplaceMotion(playing) {
    christmasCard.dataset.motion = playing ? 'playing' : 'paused';
    fireplaceButton.textContent = playing ? '화면 일시정지' : '화면 재생';
  }

  fireplaceButton.addEventListener('click', () => {
    setFireplaceMotion(christmasCard.dataset.motion !== 'playing');
  });
  motionPreference.addEventListener('change', (event) => setFireplaceMotion(!event.matches));
  setFireplaceMotion(!motionPreference.matches);
  fireplaceButton.hidden = false;
}

const winterHero = document.querySelector('.hero-winter');
const snowToggle = document.querySelector('#snow-toggle');

if (winterHero && snowToggle) {
  const status = snowToggle.querySelector('.snow-status');

  function setSnow(playing) {
    winterHero.dataset.snow = playing ? 'on' : 'off';
    snowToggle.setAttribute('aria-pressed', String(playing));
    status.textContent = playing ? '켜짐' : '꺼짐';
  }

  snowToggle.addEventListener('click', () => setSnow(winterHero.dataset.snow !== 'on'));
  motionPreference.addEventListener('change', (event) => setSnow(!event.matches));
  setSnow(!motionPreference.matches);
  snowToggle.hidden = false;
}
