/* ============================================================
   SHEVA — menu-builder.js
   "Fais ton Sheva" — sandwich builder interactif
   ============================================================ */

(function () {
  const root = document.getElementById('builder');
  if (!root) return;

  // Données — TODO: ajuster prix définitifs avec l'équipe Sheva
  const CHALLAS = [
    { id: 'nature',   fr: 'Challa nature',   en: 'Plain challa',     price: 4.0 },
    { id: 'sesame',   fr: 'Challa sésame',   en: 'Sesame challa',    price: 4.2 },
    { id: 'zaatar',   fr: 'Challa zaatar',   en: 'Zaatar challa',    price: 4.2 },
    { id: 'chocolat', fr: 'Challa chocolat', en: 'Chocolate challa', price: 4.5 },
    { id: 'pistache', fr: 'Challa pistache', en: 'Pistachio challa', price: 4.5 }
  ];

  const GARNITURES = [
    { id: 'houmous',    fr: 'Houmous',         en: 'Hummus',          price: 1.5 },
    { id: 'babaganoush',fr: 'Babaganoush',     en: 'Baba ganoush',    price: 1.5 },
    { id: 'labneh',     fr: 'Labneh',          en: 'Labneh',          price: 1.5 },
    { id: 'tahini',     fr: 'Tahini',          en: 'Tahini',          price: 1.0 },
    { id: 'poulet',     fr: 'Poulet rôti',     en: 'Roast chicken',   price: 3.0 },
    { id: 'shawarma',   fr: 'Shawarma bœuf',   en: 'Beef shawarma',   price: 3.5 },
    { id: 'falafel',    fr: 'Falafel',         en: 'Falafel',         price: 2.5 },
    { id: 'thon',       fr: 'Thon',            en: 'Tuna',            price: 2.5 },
    { id: 'poivrons',   fr: 'Poivrons grillés',en: 'Grilled peppers', price: 1.5 },
    { id: 'aubergine',  fr: 'Aubergine confite',en:'Confit aubergine',price: 1.5 },
    { id: 'tomates',    fr: 'Tomates cerises', en: 'Cherry tomatoes', price: 1.0 },
    { id: 'citron',     fr: 'Citron confit',   en: 'Preserved lemon', price: 1.0 },
    { id: 'feta',       fr: 'Feta',            en: 'Feta',            price: 1.5 },
    { id: 'oeuf',       fr: 'Œuf mollet',      en: 'Soft egg',        price: 1.5 },
    { id: 'herbes',     fr: 'Herbes fraîches', en: 'Fresh herbs',     price: 0.5 }
  ];

  const MAX_GARN = 4;
  const state = { challa: null, garnitures: [] };

  const challaWrap = root.querySelector('#challa-chips');
  const garnWrap   = root.querySelector('#garniture-chips');
  const summary    = root.querySelector('#builder-resume');
  const totalEl    = root.querySelector('#builder-total');
  const maxNote    = root.querySelector('#builder-max-note');

  function lang() { return window.ShevaI18n ? window.ShevaI18n.currentLang() : 'fr'; }

  function buildChips() {
    challaWrap.innerHTML = '';
    CHALLAS.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.dataset.id = c.id;
      b.textContent = c[lang()];
      b.setAttribute('aria-pressed', state.challa === c.id);
      if (state.challa === c.id) b.classList.add('selected');
      b.addEventListener('click', () => { state.challa = c.id; buildChips(); render(); });
      challaWrap.appendChild(b);
    });

    garnWrap.innerHTML = '';
    GARNITURES.forEach(g => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.dataset.id = g.id;
      b.textContent = g[lang()];
      const on = state.garnitures.includes(g.id);
      if (on) b.classList.add('selected');
      b.setAttribute('aria-pressed', on);
      if (!on && state.garnitures.length >= MAX_GARN) b.disabled = true;
      b.addEventListener('click', () => {
        if (on) state.garnitures = state.garnitures.filter(x => x !== g.id);
        else if (state.garnitures.length < MAX_GARN) state.garnitures.push(g.id);
        buildChips(); render();
      });
      garnWrap.appendChild(b);
    });
  }

  function render() {
    const dict = window.ShevaI18n ? window.ShevaI18n.translations[lang()] : {};
    let total = 0;
    const parts = [];

    if (state.challa) {
      const c = CHALLAS.find(x => x.id === state.challa);
      total += c.price; parts.push(c[lang()]);
    }
    state.garnitures.forEach(id => {
      const g = GARNITURES.find(x => x.id === id);
      total += g.price; parts.push(g[lang()]);
    });

    summary.textContent = parts.length ? parts.join(' · ') : (dict.builder_empty || '…');
    totalEl.textContent = total.toFixed(2).replace('.', ',') + ' €';
    maxNote.style.visibility = state.garnitures.length >= MAX_GARN ? 'visible' : 'hidden';
    if (maxNote.style.visibility === 'visible') maxNote.textContent = dict.builder_max || '';
  }

  buildChips();
  render();
  document.addEventListener('sheva:lang', () => { buildChips(); render(); });

  const orderBtn = root.querySelector('#builder-order');
  if (orderBtn) orderBtn.addEventListener('click', () => {
    if (!state.challa) { alert('Choisis ta challa d\'abord 🥖'); return; }
    // TODO: brancher la commande à un vrai système (panier / paiement)
    alert('Ton Sheva est prêt à être commandé ! 🎉\n' + summary.textContent + '\n' + totalEl.textContent);
  });
})();
