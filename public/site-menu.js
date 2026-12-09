(() => {
  const nav = document.querySelector('.section-nav-inner');
  if (!nav) return;

  const journalLinks = Array.from({ length: 12 }, (_, index) => {
    const round = index + 1;
    return [`${round}회차`, `resources.html#journal-${String(round).padStart(2, '0')}`];
  });

  const menus = [
    {
      label: '컨설팅 회의',
      icon: 'meeting',
      description: '회차별 안건과 현장 진행 자료를 확인합니다.',
      groups: [
        ['1회차 · 착수 안내', [
          ['참석자 소개', './#kickoff'],
          ['기업소개', './#company'],
          ['스마트공장 컨설팅 신청 목적', './#purpose'],
          ['경남형 스마트공장 컨설팅 이해', './#program'],
          ['SG서보 컨설팅 수행계획', './#schedule'],
        ]],
        ['1회차 · 현장과 마무리', [
          ['현장순회', './#diagnosis'],
          ['토론 및 Q&A', './#decisions'],
          ['수행결과(1회차)', './#results'],
        ]],
        ['회의자료', [
          ['1회차 안건 전체', './#agenda'],
          ['1차 착수회의 진행 대본', 'kickoff-script.html'],
          ['2차 현장진단 초안', 'meeting-02.html#agenda'],
        ]],
      ],
    },
    {
      label: '스마트공장 자료실',
      icon: 'library',
      description: '지원사업 공고와 스마트제조 관련 자료를 모았습니다.',
      groups: [
        ['스마트공장', [
          ['스마트공장 자료실', 'resources.html#library'],
          ['스마트공장 사업관리시스템', 'https://www.smart-factory.kr/'],
          ['경남테크노파크 스마트공장 공고', 'https://www.gntp.or.kr/biz/smartFactory'],
        ]],
        ['AX·DX', [
          ['AX·DX 자료실', 'resources.html#ax-dx'],
          ['중소제조 피지컬 AI 확산 전략', 'https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1072107&cbIdx=86&parentSeq=1072107'],
        ]],
      ],
    },
    {
      label: '기업 요청사항',
      icon: 'requests',
      description: '신청서 검토 항목과 수요기업 준비자료를 확인합니다.',
      groups: [
        ['신청서 검토', [
          ['신청서 검토 항목', 'resources.html#requests'],
          ['스마트공장 컨설팅 신청 목적', './#purpose'],
        ]],
        ['자료 준비 및 제공', [
          ['1회차 수요기업 준비사항', './#prep'],
          ['자료 제공 범위·기한 협의', './#decisions'],
          ['2회차 수요기업 준비사항', 'meeting-02.html#prep'],
        ]],
      ],
    },
    {
      label: '구축 사례',
      icon: 'cases',
      description: '가공공정 관리와 LOT 추적 사례를 살펴봅니다.',
      groups: [
        ['공개 구축 사례', [
          ['구축 사례 전체', 'resources.html#cases'],
          ['DST · 가공공정과 생산관리', 'resources.html#case-dst'],
          ['바이오닷 · LOT 추적', 'resources.html#case-biodot'],
        ]],
      ],
    },
    {
      label: '수행일지',
      icon: 'journals',
      description: '1~12회차의 수행일지와 기록 기준을 확인합니다.',
      groups: [
        ['회차 바로가기', journalLinks, 'round-tiles'],
        ['일지와 증빙', [
          ['수행일지 전체', 'resources.html#journals'],
          ['수행일지 및 증빙 기준', './#records'],
        ]],
      ],
    },
  ];

  const base = new URL('.', document.currentScript.src);
  const initialPage = new URL(location.href);
  const pagePath = (url) => url.pathname.replace(/\/index(?:\.html)?$/, '/').replace(/\.html$/, '').replace(/\/$/, '');
  const secondMeetingPath = pagePath(new URL('meeting-02.html', base));
  const selectionKey = 'consulting-menu-selection';
  const locationKey = (url) => pagePath(url) + url.hash;

  function rememberMenu(link, menu) {
    const target = new URL(link.href);
    if (target.origin !== location.origin) return;

    const destination = locationKey(target);
    const key = menu.dataset.menu;
    if (destination === locationKey(new URL(location.href))) {
      history.replaceState({ ...history.state, consultingMenu: key }, '');
      return;
    }

    // A regular navigation can replace the document before the menu is updated.
    try {
      sessionStorage.setItem(selectionKey, JSON.stringify({ destination, key }));
    } catch {
      // The destination still determines the current menu when storage is restricted.
    }
  }

  function restoreMenu(current) {
    try {
      const pending = JSON.parse(sessionStorage.getItem(selectionKey));
      if (pending?.destination === locationKey(current)) {
        sessionStorage.removeItem(selectionKey);
        history.replaceState({ ...history.state, consultingMenu: pending.key }, '');
      }
    } catch {
      // The current history entry also works without session storage.
    }
    return history.state?.consultingMenu;
  }

  function updateCurrentMenu() {
    const current = new URL(location.href);
    const path = pagePath(current);
    const hash = current.hash || (path === secondMeetingPath ? '#agenda' : '');
    const currentParents = [];
    for (const link of nav.querySelectorAll('.site-menu-group a')) {
      const target = new URL(link.href);
      if (target.origin === current.origin && pagePath(target) === path && target.hash === hash) {
        link.setAttribute('aria-current', target.hash ? 'location' : 'page');
        currentParents.push(link.closest('.site-menu'));
      } else {
        link.removeAttribute('aria-current');
      }
    }
    const previous = restoreMenu(current);
    const activeParent = currentParents.find((menu) => menu.dataset.menu === previous) || currentParents[0];
    for (const menu of nav.querySelectorAll('.site-menu')) {
      const summary = menu.querySelector('summary');
      if (menu === activeParent) summary.setAttribute('aria-current', 'true');
      else summary.removeAttribute('aria-current');
    }
  }

  function renderGroup([title, links, layout]) {
    const group = document.createElement('div');
    group.className = 'site-menu-group';
    if (layout) group.classList.add(layout);
    const heading = document.createElement('h3');
    heading.textContent = title;
    const list = document.createElement('ul');
    for (const [label, path] of links) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const target = new URL(path, base);
      const samePage = target.origin === initialPage.origin && pagePath(target) === pagePath(initialPage);
      link.href = samePage && target.hash ? target.hash : target.href;
      link.textContent = label;
      item.append(link);
      list.append(item);
    }
    group.append(heading, list);
    return group;
  }

  function renderMenu({ label, icon, description, groups }) {
    const disclosure = document.createElement('details');
    disclosure.className = 'site-menu';
    disclosure.name = 'consulting-navigation';
    disclosure.dataset.menu = icon;

    const summary = document.createElement('summary');
    const symbol = document.createElement('span');
    symbol.className = 'site-menu-icon';
    symbol.dataset.icon = icon;
    symbol.setAttribute('aria-hidden', 'true');
    const caption = document.createElement('span');
    caption.textContent = label;
    summary.append(symbol, caption);

    const panel = document.createElement('div');
    panel.className = 'site-menu-panel';
    const intro = document.createElement('div');
    intro.className = 'site-menu-intro';
    const title = document.createElement('h2');
    title.textContent = label;
    const text = document.createElement('p');
    text.textContent = description;
    intro.append(title, text);
    const columns = document.createElement('div');
    columns.className = 'site-menu-columns';
    columns.append(...groups.map(renderGroup));
    panel.append(intro, columns);
    disclosure.append(summary, panel);
    disclosure.addEventListener('toggle', () => {
      if (disclosure.open) {
        updateCurrentMenu();
        panel.scrollIntoView({ block: 'nearest' });
      }
    });
    return disclosure;
  }

  nav.replaceChildren(...menus.map(renderMenu));
  updateCurrentMenu();
  window.addEventListener('hashchange', updateCurrentMenu);
  window.addEventListener('meeting-location-change', updateCurrentMenu);
  window.addEventListener('popstate', updateCurrentMenu);
  window.addEventListener('pageshow', updateCurrentMenu);

  document.addEventListener('click', (event) => {
    const openMenu = nav.querySelector('.site-menu[open]');
    const link = event.target.closest('.site-menu-group a');
    if (link && openMenu?.contains(link) && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      rememberMenu(link, openMenu);
    }
    if (openMenu && (!openMenu.contains(event.target) || link)) {
      openMenu.open = false;
      updateCurrentMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    const openMenu = nav.querySelector('.site-menu[open]');
    if (event.key !== 'Escape' || !openMenu) return;
    event.preventDefault();
    openMenu.open = false;
    openMenu.querySelector('summary').focus();
  });
})();
