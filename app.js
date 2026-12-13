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
