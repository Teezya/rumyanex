(() => {
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const card = document.querySelector('.design-card');
  const empty = document.querySelector('.empty-filter');
  const count = document.querySelector('.designs-count');
  function setFilter(filter) {
    const show = filter === 'all' || card.dataset.category === filter;
    card.hidden = !show;
    empty.hidden = show;
    count.textContent = show ? '01 / 01 МАКЕТ' : '00 / 01 МАКЕТ';
    filterButtons.forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }
  filterButtons.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  document.querySelector('[data-reset-filters]')?.addEventListener('click', () => setFilter('all'));

  const modal = document.getElementById('preview-modal');
  const close = modal?.querySelector('.preview-close');
  const open = () => { modal.hidden = false; document.body.classList.add('modal-open'); close?.focus(); };
  const shut = () => { modal.hidden = true; document.body.classList.remove('modal-open'); document.querySelector('[data-open-preview]')?.focus(); };
  document.querySelector('[data-open-preview]')?.addEventListener('click', open);
  close?.addEventListener('click', shut);
  modal?.addEventListener('click', event => { if (event.target === modal) shut(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal && !modal.hidden) shut(); });
})();
