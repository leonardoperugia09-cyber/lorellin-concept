// Lorellin concept: style finder, style sheet, price search.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Filter chips on the Styles page.
$$('[data-filter]').forEach((chip) => chip.addEventListener('click', () => {
  const f = chip.dataset.filter;
  $$('[data-filter]').forEach((c) => c.setAttribute('aria-pressed', c === chip));
  $$('[data-grid] .card').forEach((card) => { card.hidden = f !== 'all' && card.dataset.family !== f; });
}));

// Tapping a style opens its sheet: photos, every size with time and price, and the booking button.
const dataEl = $('#styles-data');
const sheet = $('[data-sheet]');
if (dataEl && sheet) {
  const styles = JSON.parse(dataEl.textContent);
  const book = JSON.parse($('#book-url').textContent);
  const open = (id, opener) => {
    const s = styles.find((x) => x.id === id); if (!s) return;
    $('[data-sheet-body]', sheet).innerHTML = `
      <div class="sheet-photos" tabindex="0" aria-label="Photos of ${esc(s.name)}">${s.photos.map(([n, alt]) => `<img src="img/${n}.webp" alt="${esc(alt)}">`).join('')}</div>
      <div class="sheet-info">
        <h2 id="sheet-title">${esc(s.name)}</h2>
        <p>${esc(s.blurb)}</p>
        <ul class="opts">${s.options.map(([o, t, p]) => `<li><span>${esc(o)}</span><span class="t">${esc(t)}</span><span class="p">£${p}</span></li>`).join('')}</ul>
        <a class="btn btn-block" href="${book}" target="_blank" rel="noopener">Book ${esc(s.name.toLowerCase())}</a>
        <p class="sheet-hint">Choose your size, stylist and time on the next page. Swipe the photos to see more.</p>
      </div>`;
    sheet.showModal();
    sheet.addEventListener('close', () => opener?.focus(), { once: true });
  };
  $$('[data-style]').forEach((card) => card.addEventListener('click', () => open(card.dataset.style, card)));
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
  const fromHash = location.hash.slice(1); if (fromHash) open(fromHash);
}
// Cards on the home page open the Styles page at that style.
if (!dataEl) $$('[data-style]').forEach((card) => card.addEventListener('click', () => { location.href = `styles.html#${card.dataset.style}`; }));

// Price search.
const q = $('[data-price-search]');
if (q) q.addEventListener('input', () => {
  const term = q.value.trim().toLowerCase(); let any = false;
  $$('[data-group]').forEach((g) => {
    const head = g.querySelector('h3').textContent.toLowerCase();
    let shown = 0;
    $$('[data-row]', g).forEach((r) => { const hit = !term || head.includes(term) || r.textContent.toLowerCase().includes(term); r.hidden = !hit; if (hit) shown++; });
    g.hidden = shown === 0; if (shown) any = true;
  });
  $$('[data-cat]').forEach((c) => { c.hidden = !$$('[data-group]', c).some((g) => !g.hidden); });
  $('[data-empty]').hidden = any;
});

// Price categories: one at a time (all show without script). Groups fold on phones.
const catBtns = $$('[data-cat-filter]');
const showCat = (i) => { catBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.catFilter === i)); $$('[data-cat]').forEach((c) => { c.hidden = c.dataset.cat !== i; }); };
if (catBtns.length) {
  catBtns.forEach((b) => b.addEventListener('click', () => { if (q) { q.value = ''; q.dispatchEvent(new Event('input')); } showCat(b.dataset.catFilter); }));
  showCat('0');
  if (matchMedia('(max-width:760px)').matches) $$('[data-group]').forEach((g, i) => { if (i) g.open = false; });
}
// While searching, look across every category and open the matches.
if (q && catBtns.length) q.addEventListener('input', () => {
  if (!q.value.trim()) { showCat(catBtns.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.catFilter || '0'); return; }
  $$('[data-group]').forEach((g) => { if (!g.hidden) g.open = true; });
});

// Home style rail arrows.
const rail = $('[data-rail]');
$$('[data-rail-btn]').forEach((b) => b.addEventListener('click', () => rail.scrollBy({ left: Number(b.dataset.railBtn) * rail.clientWidth * 0.8, behavior: 'smooth' })));

// Section parts rise in as they arrive, staggered.
const rv = $$('.rv');
if ('IntersectionObserver' in window && rv.length) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  rv.forEach((el) => { const sib = [...el.parentElement.children].filter((c) => c.classList.contains('rv')); el.style.setProperty('--d', `${sib.indexOf(el) * 0.08}s`); io.observe(el); });
} else rv.forEach((el) => el.classList.add('in'));
