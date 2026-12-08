'use strict';

// ===========================
// お品書き タブ切り替え
// ===========================
(() => {
  const tabs = document.querySelectorAll('.menu-tabs__tab');
  const panels = document.querySelectorAll('.menu-tabs__panel');
  if (!tabs.length) return;

  function activate(tab, {focus = false } = {}) {
    const targetId = tab.getAttribute('aria-controls');

    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', selected);
      t.tabIndex = selected ? 0 : -1;
    });

    panels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });
    
    if (focus) tab.focus();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      activate(tab);
      history.replaceState(null, '', '#' + tab.getAttribute('aria-controls'));
    });

    // キーボード操作（← → HOME End）
    tab.addEventListener('keydown', (e) => {
      const last = tabs.length -1;
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[i === last ? 0 : i +1];
      if (e.key === 'ArrowLeft') next = tabs[i === 0 ? last : i -1];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[last];
      if (next) {
        e.preventDefault();
        activate(next, {focus: true});
      }
    });
  });

  // URLのハッシュ（menu.html#maki など）で該当タブを開く
  const hash = location.hash.slice(1);
  const target = [...tabs].find((t) => t.getAttribute('aria-controls') === hash);
  if (target) {
    activate(target);
    requestAnimationFrame(() => {
      target.closest('.menu-tabs').scrollIntoView();
    });
  }
})();
