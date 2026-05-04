(function () {
  const config = window.PUBLISHING_VIEWER_CONFIG || {};
  const pages = Array.isArray(config.pages) ? config.pages : [];
  const modes = config.modes || {};

  const menu = document.getElementById('menu');
  const frame = document.getElementById('previewFrame');
  const device = document.getElementById('device');
  const titleEl = document.getElementById('currentTitle');
  const metaEl = document.getElementById('currentMeta');
  const openLink = document.getElementById('openLink');
  const search = document.getElementById('search');
  const modeButtons = document.getElementById('modeButtons');
  const brandTitle = document.getElementById('brandTitle');
  const brandSubtitle = document.getElementById('brandSubtitle');

  let currentIndex = 0;

  function safeText(value, fallback) {
    return typeof value === 'string' && value.trim() ? value : fallback;
  }

  function renderBrand() {
    brandTitle.textContent = safeText(config.projectTitle, '화면 퍼블리싱 뷰어');
    brandSubtitle.textContent = safeText(config.projectSubtitle, `${pages.length}개 화면`);
  }

  function renderModeButtons() {
    modeButtons.innerHTML = '';
    Object.keys(modes).forEach((mode) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.mode = mode;
      button.textContent = modes[mode].label || mode;
      button.addEventListener('click', () => setMode(mode));
      modeButtons.appendChild(button);
    });
  }

  function renderMenu(filter = '') {
    menu.innerHTML = '';
    const q = filter.trim().toLowerCase();
    let lastGroup = null;
    let visibleCount = 0;

    pages.forEach((page, idx) => {
      const haystack = `${page.title || ''} ${page.file || ''} ${page.group || ''}`.toLowerCase();
      if (q && !haystack.includes(q)) return;

      if ((page.group || '기타') !== lastGroup) {
        lastGroup = page.group || '기타';
        const group = document.createElement('div');
        group.className = 'group-title';
        group.textContent = lastGroup;
        menu.appendChild(group);
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.index = idx;
      btn.textContent = page.title || page.file || `page-${idx + 1}`;
      if (idx === currentIndex) btn.classList.add('active');
      btn.addEventListener('click', () => selectPage(idx));
      menu.appendChild(btn);
      visibleCount += 1;
    });

    if (!visibleCount) {
      const empty = document.createElement('div');
      empty.className = 'empty';
      empty.textContent = '검색 결과가 없습니다.';
      menu.appendChild(empty);
    }
  }

  function selectPage(idx) {
    if (!pages[idx]) return;
    currentIndex = idx;
    const page = pages[idx];
    frame.src = page.file;
    titleEl.textContent = page.title || page.file;
    const width = page.width || 1440;
    const height = page.height || 900;
    metaEl.textContent = `${width} × ${height} px · ${page.file}`;
    openLink.href = page.file;
    device.style.setProperty('--page-width', `${width}px`);
    device.style.setProperty('--page-height', `${height}px`);
    renderMenu(search.value);
  }

  function setMode(mode) {
    const spec = modes[mode] || {};
    device.className = `device ${mode}`;
    if (spec.width && spec.height) {
      device.style.width = `${spec.width}px`;
      device.style.height = `${spec.height}px`;
    } else {
      device.style.width = '';
      device.style.height = '';
    }
    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
  }

  search.addEventListener('input', () => renderMenu(search.value));
  renderBrand();
  renderModeButtons();
  renderMenu();
  if (pages.length) selectPage(0);
  setMode(config.defaultMode || 'desktop');
})();
