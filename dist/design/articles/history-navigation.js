const sectionLinks = [...document.querySelectorAll('.history-sections a')];
function markHistorySection() {
  const hash = location.hash || '#stories';
  const selected = sectionLinks.find(link => link.hash === hash)
    || sectionLinks.find(link => link.hash === (hash === '#design-notes' ? '#stories' : '#timeline'));
  for (const link of sectionLinks) {
    if (link === selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('hashchange', markHistorySection);
markHistorySection();
