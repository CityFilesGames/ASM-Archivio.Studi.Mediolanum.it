document.addEventListener('DOMContentLoaded', () => {
  const q = document.querySelector('[data-search]');
  const filter = document.querySelector('[data-filter]');
  const cards = [...document.querySelectorAll('[data-doc]')];
  const run = () => {
    const term = (q?.value || '').toLowerCase().trim();
    const cat = filter?.value || 'all';
    cards.forEach(card => {
      const text = card.innerText.toLowerCase();
      const type = card.dataset.type || '';
      const okTerm = !term || text.includes(term);
      const okCat = cat === 'all' || type === cat;
      card.style.display = okTerm && okCat ? '' : 'none';
    });
  };
  q?.addEventListener('input', run);
  filter?.addEventListener('change', run);
});
