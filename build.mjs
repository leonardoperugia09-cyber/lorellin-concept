// Builds the Lorellin concept site: node build.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
import { salon, styles, families, priceList, reviews, prep, aftercare } from './data.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const gbp = (n) => `£${n}`;
const from = (s) => Math.min(...s.options.map((o) => o[2]));
const img = (name, alt, attrs = '') => `<img src="img/${name}.webp" alt="${esc(alt)}" loading="lazy" decoding="async"${attrs}>`;
const bookLink = (label = 'Book now', cls = 'btn') => `<a class="${cls}" href="${salon.book}" target="_blank" rel="noopener">${label}</a>`;

const NAV = [['index.html', 'Home'], ['styles.html', 'Styles'], ['prices.html', 'Prices'], ['before-you-come.html', 'Prep & care'], ['visit.html', 'Visit']];

function page({ file, title, description, body }) {
  const nav = NAV.map(([href, label]) => `<a href="${href}"${href === file ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  writeFileSync(file, `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(title)} · Lorellin Hair & Beauty (concept)</title>
<meta name="description" content="${esc(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Gloock&family=Figtree:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<p class="concept">Design concept by Crescendo. Booking links go to Lorellin’s real booking page.</p>
<header class="top">
  <a class="brand" href="index.html" aria-label="Lorellin, home">Lorellin</a>
  <nav class="nav" aria-label="Main">${nav}</nav>
  ${bookLink('Book now', 'btn btn-sm top-book')}
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="foot-top">
    <div><p class="foot-big">36-38 Berry Street</p><p>Wolverhampton WV1 1HA, close to the city centre and a short trip from ${esc(salon.areas)}.</p></div>
    <div class="row"><a class="btn btn-light" href="${salon.maps}" target="_blank" rel="noopener">Get directions</a>${bookLink('Book now', 'btn btn-honey')}</div>
  </div>
  <div class="foot-grid">
    <div><p class="foot-h">Opening hours</p><p>${esc(salon.hours)}</p></div>
    <div><p class="foot-h">Talk to us</p><p><a href="tel:${salon.phoneIntl}">${salon.phone}</a><br><a href="mailto:${salon.email}">${salon.email}</a></p></div>
    <div><p class="foot-h">Follow</p><p><a href="${salon.instagram}" target="_blank" rel="noopener">Instagram</a> · <a href="${salon.tiktok}" target="_blank" rel="noopener">TikTok</a> · <a href="${salon.facebook}" target="_blank" rel="noopener">Facebook</a></p></div>
  </div>
  <p class="foot-note">Concept by Crescendo. Photos, prices and wording are Lorellin’s own, taken from lorellin.uk.</p>
</footer>
<script src="app.js" defer></script>
</body>
</html>`);
}

// ---------- shared pieces ----------
const styleCard = (s) => `<button class="card rv" type="button" data-style="${s.id}" data-family="${s.family}" aria-haspopup="dialog">
  <span class="card-img">${img(s.photos[0][0], s.photos[0][1])}</span>
  <span class="card-txt"><span class="card-name">${esc(s.name)}</span><span class="card-meta">from ${gbp(from(s))} · ${esc(s.options[0][1])} to ${esc(s.options[s.options.length - 1][1])}</span></span>
</button>`;

const reviewList = `<ul class="reviews">${reviews.map(([q, who, when]) => `<li><blockquote>“${esc(q)}”</blockquote><p class="who">${esc(who)}, ${esc(when)}</p></li>`).join('')}</ul>`;

// ---------- HOME ----------
const mosaic = ['cornrows-star', 'knotless-medium', 'curly-golden-braids', 'starter-locs', 'cornrows-curved', 'kids-colourful-braids', 'braids-red-curls', 'natural-afro-curls', 'cornrows-v-shape'];
page({
  file: 'index.html', title: 'Afro hair, braids & locs in Wolverhampton',
  description: 'Braids, cornrows, locs and natural hair on Berry Street, Wolverhampton. See every style with its price and time, then book in two taps.',
  body: `
<section class="hero">
  <div class="hero-copy">
    <h1 class="rv">Braids and locs on Berry Street</h1>
    <p class="lead rv">Lorellin is an Afro hair salon in Wolverhampton. Pick a style from our work, see its price and time in the chair, then book it.</p>
    <div class="row rv"><a class="btn" href="styles.html">Find your style</a>${bookLink('Book now', 'btn btn-ghost')}</div>
    <p class="proof rv"><strong>5.0</strong> on Google · Open Tuesday to Saturday, 10am to 5pm</p>
  </div>
  <div class="mosaic" aria-hidden="true">${mosaic.map((m, i) => `<span class="m m${i + 1}">${img(m, '')}</span>`).join('')}</div>
</section>

<section class="sec looks">
  <div class="looks-head">
    <h2 class="rv">Choose by the look</h2>
    <ol class="flow">
      <li class="rv"><strong>See it.</strong> Real photos from the salon: braids, cornrows, locs, natural, kids.</li>
      <li class="rv"><strong>Know it.</strong> Every size shows its price and time in the chair.</li>
      <li class="rv"><strong>Book it.</strong> One tap to booking, where you pick stylist, date and time.</li>
    </ol>
  </div>
  <div class="rail" tabindex="0" aria-label="Styles, scroll sideways" data-rail>${styles.map(styleCard).join('')}</div>
  <div class="rail-foot"><a class="link" href="styles.html">All ${styles.length} styles with prices</a>
    <span class="rail-btns"><button type="button" class="arrow" data-rail-btn="-1" aria-label="Previous styles">←</button><button type="button" class="arrow" data-rail-btn="1" aria-label="Next styles">→</button></span></div>
</section>

<section class="sec duo">
  <div class="consult">
    <div class="consult-img">${img('braids-long-straight', 'Long straight braids finished at Lorellin')}</div>
    <div class="consult-copy">
      <h2 class="rv">Not sure what to book?</h2>
      <p class="rv">Start with a free 20-minute consultation with Rabi. Bring a picture of the look you want and leave knowing the right style, size and appointment length.</p>
      <div class="rv">${bookLink('Book a free consultation')}</div>
    </div>
  </div>
  <div class="said">
    <h2 class="rv">What clients say</h2>
    ${reviewList}
  </div>
</section>`
});

// ---------- STYLES (lookbook + finder) ----------
page({
  file: 'styles.html', title: 'Styles',
  description: 'Every Lorellin style with real photos, sizes, times and prices.',
  body: `
<section class="page-head"><h1 class="rv">Find your style</h1><p class="lead rv">Tap a style to see every size with its price and time in the chair.</p></section>
<section class="sec">
  <div class="filters" role="group" aria-label="Filter styles">${families.map(([id, label], i) => `<button type="button" class="chip" data-filter="${id}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>
  <div class="grid grid-all" data-grid>${styles.map(styleCard).join('')}</div>
</section>
<dialog class="sheet" data-sheet aria-labelledby="sheet-title">
  <form method="dialog"><button class="sheet-close" aria-label="Close">×</button></form>
  <div class="sheet-body" data-sheet-body></div>
</dialog>
<script type="application/json" id="styles-data">${JSON.stringify(styles).replace(/</g, '\\u003c')}</script>
<script type="application/json" id="book-url">${JSON.stringify(salon.book)}</script>`
});

// Group name -> the style photo it matches, shown beside its price
const groupPhoto = { 'Boho braids': 'boho', 'Box braids': 'box', 'Knotless braids': 'knotless', 'Feed-in cornrows': 'cornrows', 'Braided ponytail / pigtails': 'ponytails', 'Children’s styles': 'kids', 'Loc retwist': 'locs', 'Two-strand twists (natural hair)': 'natural', 'Cornrows on short hair': 'cornrows-short' };
const thumb = (g) => { const st = styles.find((x) => x.id === groupPhoto[g]); return st ? `<span class="thumb">${img(st.photos[0][0], '')}</span>` : ''; };
const headPics = (names) => `<div class="ph-pics" aria-hidden="true">${names.map((n) => `<span>${img(n, '')}</span>`).join('')}</div>`;

// ---------- PRICES ----------
page({
  file: 'prices.html', title: 'Prices',
  description: 'The full Lorellin price list, with the time each appointment takes.',
  body: `
<section class="page-head ph-row"><div><h1>Prices</h1><p class="lead rv">Every Lorellin service with its price and time in the chair. Some appointments need a £5 to £30 deposit.</p></div>${headPics(['knotless-red-highlight', 'cornrows-box-pattern', 'red-ombre-locs-ponytail', 'short-twists-orange'])}</section>
<section class="sec sec-tight">
  <div class="price-bar"><div class="filters" role="group" aria-label="Price categories">${priceList.map(([cat], i) => `<button type="button" class="chip" data-cat-filter="${i}" aria-pressed="${i === 0}">${esc(cat)}</button>`).join('')}</div>
  <label class="search"><span class="vh">Search the price list</span><input type="search" placeholder="Search, e.g. ‘knotless’ or ‘retwist’" aria-label="Search the price list" data-price-search></label></div>
  ${priceList.map(([cat, groups], i) => `<div class="price-cat" data-cat="${i}">
    <h2 class="vh">${esc(cat)}</h2>
    <div class="price-cols">${groups.map(([g, rows]) => `<details class="price-group rv" data-group open>
      <summary>${thumb(g)}<h3>${esc(g)}</h3><span class="from">from ${gbp(Math.min(...rows.map((r) => r[2])))}</span></summary>
      <table><thead><tr><th scope="col">Option</th><th scope="col">Time</th><th scope="col">Price</th></tr></thead>
      <tbody>${rows.map(([o, t, p]) => `<tr data-row><td>${esc(o)}</td><td>${esc(t)}</td><td>${gbp(p)}</td></tr>`).join('')}</tbody></table>
    </details>`).join('')}</div>
  </div>`).join('')}
  <p class="empty" data-empty hidden>Nothing matches that search. Try a shorter word, or <a href="tel:${salon.phoneIntl}">call the salon</a>.</p>
  <div class="price-foot"><p class="note">Prices from Lorellin’s booking page. Unsure? Start with the free 20-minute consultation.</p>${bookLink()}</div>
</section>`
});

// ---------- BEFORE YOU COME ----------
const qa = (list) => list.map(([q, a]) => `<details class="qa rv"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
page({
  file: 'before-you-come.html', title: 'Prep and aftercare',
  description: 'How to prepare for your braids or loc appointment at Lorellin, and how to look after them.',
  body: `
<section class="page-head ph-row"><div><h1 class="rv">Prep and aftercare</h1><p class="lead rv">How to get ready for braids or locs at Lorellin, and how to make your style last.</p></div>${headPics(['cornrows-low-bun', 'knotless-medium', 'starter-locs', 'curly-box-braids'])}</section>
<section class="sec two sec-tight">
  <div><h2>Getting ready</h2>${qa(prep)}</div>
  <div><h2>Looking after your hair</h2>${qa(aftercare)}</div>
</section>
<section class="sec strip">
  <h2>Still unsure?</h2><p>Call the team to choose the right appointment length, or book a free consultation with Rabi.</p>
  <div class="row"><a class="btn btn-ghost" href="tel:${salon.phoneIntl}">Call ${salon.phone}</a>${bookLink('Book a consultation')}</div>
</section>`
});

// ---------- VISIT ----------
page({
  file: 'visit.html', title: 'Visit',
  description: 'Find Lorellin Hair & Beauty at 36-38 Berry Street, Wolverhampton.',
  body: `
<section class="page-head ph-row"><div><h1 class="rv">Visit the salon</h1><p class="lead rv">Lorellin Hair &amp; Beauty, ${esc(salon.address)}</p></div>${headPics(['cornrows-star', 'kids-colourful-braids', 'natural-afro-volume'])}</section>
<section class="sec visit">
  <div class="visit-copy">
    <h2 class="rv">Opening hours</h2><p class="rv">${esc(salon.hours)}</p>
    <h2 class="rv">Getting here</h2><p class="rv">Close to Wolverhampton city centre, and easy to reach from ${esc(salon.areas)}.</p>
    <h2 class="rv">While you’re here</h2><p class="rv">Coffee, water and snacks are on the house. Children are welcome.</p>
    <div class="row rv"><a class="btn btn-ghost" href="${salon.maps}" target="_blank" rel="noopener">Open in Google Maps</a><a class="btn btn-ghost" href="tel:${salon.phoneIntl}">Call ${salon.phone}</a></div>
  </div>
  <div class="visit-img rv">${img('neat-cornrows', 'Neat cornrows in the salon')}</div>
</section>`
});
console.log('Built 5 pages.');
