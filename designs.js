(() => {
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.design-card')];
  const status = document.querySelector('#filter-status');
  filters.forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    cards.forEach(card => { card.hidden = key !== 'all' && card.dataset.category !== key; });
    status.textContent = `Показано макетов: ${cards.filter(card => !card.hidden).length}`;
  }));
})();
