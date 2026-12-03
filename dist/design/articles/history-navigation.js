// Keep the linked sections readable when JavaScript is unavailable.
const list = document.querySelector('.history-sections > div');
const tabs = Array.from(list.querySelectorAll('a'));
const panels = Array.from(document.querySelectorAll('[data-history-panel]'));
const nav = list.closest('nav');
list.setAttribute('role', 'tablist');
list.setAttribute('aria-label', nav.getAttribute('aria-label'));
for (const tab of tabs) {
  const key = tab.hash.slice(1);
  const panel = document.getElementById('panel-' + key);
  tab.id = 'tab-' + key;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  tab.removeAttribute('aria-current');
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
}
function showCurrentPanel() {
  const anchor = document.getElementById(location.hash.slice(1));
  const target = anchor?.closest('[data-history-panel]')?.dataset.historyPanel;
  const selected = target || (new URLSearchParams(location.search).has('topic') ? 'timeline' : 'connections');
  for (const panel of panels) panel.hidden = panel.dataset.historyPanel !== selected;
  for (const tab of tabs) {
    const active = tab.hash === '#' + selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
}
function activate(tab) {
  const oldURL = location.href;
  const url = new URL(oldURL);
  url.hash = tab.hash;
  if (tab.hash !== '#timeline') url.searchParams.delete('topic');
  if (url.href !== oldURL) {
    history.pushState(null, '', url);
    // The original month/filter and language controls also track the fragment.
    dispatchEvent(new HashChangeEvent('hashchange', {oldURL, newURL: url.href}));
  } else showCurrentPanel();
}
list.addEventListener('click', event => {
  const tab = event.target.closest('[role="tab"]');
  if (!tab || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  activate(tab);
});
list.addEventListener('keydown', event => {
  const index = tabs.indexOf(event.target);
  if (index < 0) return;
  let next;
  switch (event.key) {
    case 'ArrowRight': next = (index + 1) % tabs.length; break;
    case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
    case 'Home': next = 0; break;
    case 'End': next = tabs.length - 1; break;
    case ' ': next = index; break;
    default: return;
  }
  event.preventDefault();
  tabs[next].focus({preventScroll: true});
  activate(tabs[next]);
  const tabBounds = tabs[next].getBoundingClientRect();
  const listBounds = list.getBoundingClientRect();
  if (tabBounds.left < listBounds.left || tabBounds.right > listBounds.right) {
    list.scrollLeft += tabBounds.left - listBounds.left;
  }
});
addEventListener('hashchange', showCurrentPanel);
addEventListener('popstate', showCurrentPanel);
addEventListener('pageshow', showCurrentPanel);
showCurrentPanel();
