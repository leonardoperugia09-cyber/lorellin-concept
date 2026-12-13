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

const NAV = [['index.html', 'Home'], ['styles.html', 'Styles'], ['prices.html', 'Prices'], ['before-you-come.html', 'Before you come'], ['visit.html', 'Visit']];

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
</head>
<body>
<p class="concept">A design concept by Crescendo for ${esc(salon.name)}. Booking links go to Lorellin’s real booking page.</p>
<header class="top">
  <a class="brand" href="index.html" aria-label="Lorellin, home">Lorellin</a>
  <nav class="nav" aria-label="Main">${nav}</nav>
  ${bookLink('Book now', 'btn btn-sm top-book')}
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="foot-grid">
    <div><p class="foot-brand">Lorellin</p><p>Afro hair, braids, locs and beauty on Berry Street, Wolverhampton.</p></div>
    <div><p class="foot-h">Visit</p><p>${esc(salon.address)}</p><p>${esc(salon.hours)}</p></div>
    <div><p class="foot-h">Talk to us</p><p><a href="tel:${salon.phoneIntl}">${salon.phone}</a><br><a href="mailto:${salon.email}">${salon.email}</a></p>
      <p><a href="${salon.instagram}" target="_blank" rel="noopener">Instagram</a> · <a href="${salon.tiktok}" target="_blank" rel="noopener">TikTok</a> · <a href="${salon.facebook}" target="_blank" rel="noopener">Facebook</a></p></div>
  </div>
  <p class="foot-note">Concept by Crescendo. Photos, prices and wording are Lorellin’s own, taken from lorellin.uk.</p>
</footer>
<div class="dock">${bookLink('Book an appointment', 'btn btn-block')}</div>
<script src="app.js" defer></script>
</body>
</html>`);
}

// ---------- shared pieces ----------
const styleCard = (s) => `<button class="card" type="button" data-style="${s.id}" data-family="${s.family}" aria-haspopup="dialog">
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
  <div class="mosaic" aria-hidden="true">${mosaic.map((m, i) => `<span class="m m${i + 1}">${img(m, '')}</span>`).join('')}</div>
  <div class="hero-copy">
    <h1>Braids, locs and natural hair, done with care on Berry Street.</h1>
    <p class="lead">Pick a style from our work, see the price and how long it takes, and book it. No guessing, no messages back and forth.</p>
    <div class="row"><a class="btn" href="styles.html">Find your style</a>${bookLink('Book now', 'btn btn-ghost')}</div>
    <p class="proof"><strong>5.0</strong> on Google · Wolverhampton city centre · Open Tuesday to Saturday</p>
  </div>
</section>

<section class="sec">
  <div class="sec-head"><h2>Choose by the look, not the jargon</h2><p>Every style shows real photos from the salon, the sizes we do, the time in the chair and the price.</p></div>
  <div class="grid">${styles.slice(0, 6).map(styleCard).join('')}</div>
  <p class="more"><a class="link" href="styles.html">See all styles</a></p>
</section>

<section class="sec how">
  <h2>From Instagram to your chair</h2>
  <ol class="steps">
    <li><span class="step-n">1</span><h3>See it</h3><p>Browse styles by photo, or filter by braids, cornrows, locs, natural hair or kids.</p></li>
    <li><span class="step-n">2</span><h3>Know it</h3><p>Every size shows its price and time, so you can plan your day before you book.</p></li>
    <li><span class="step-n">3</span><h3>Book it</h3><p>One tap takes you to booking, where you choose your stylist, date and time.</p></li>
  </ol>
</section>

<section class="sec consult">
  <div class="consult-img">${img('braids-long-straight', 'Long straight braids finished at Lorellin')}</div>
  <div class="consult-copy">
    <h2>Not sure what to book?</h2>
    <p>Start with a free 20-minute hair consultation with Rabi. Bring a picture of the look you want and you’ll leave knowing the right style, size and appointment length.</p>
    ${bookLink('Book a free consultation')}
  </div>
</section>

<section class="sec">
  <div class="sec-head"><h2>What clients say</h2><p>From our Google reviews.</p></div>
  ${reviewList}
</section>

<section class="sec visit-strip">
  <div><h2>36-38 Berry Street</h2><p>Close to Wolverhampton city centre, a short trip from ${esc(salon.areas)}.</p></div>
  <div class="row"><a class="btn btn-ghost" href="${salon.maps}" target="_blank" rel="noopener">Get directions</a>${bookLink()}</div>
</section>`
});

// ---------- STYLES (lookbook + finder) ----------
page({
  file: 'styles.html', title: 'Styles',
  description: 'Every Lorellin style with real photos, sizes, times and prices.',
  body: `
<section class="page-head"><h1>Find your style</h1><p class="lead">Tap a style to see every size with its price and time in the chair.</p></section>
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

// ---------- PRICES ----------
page({
  file: 'prices.html', title: 'Prices',
  description: 'The full Lorellin price list, with the time each appointment takes.',
  body: `
<section class="page-head"><h1>Prices</h1><p class="lead">Every service, with its price and how long you’ll be in the chair. A deposit of £5 to £30 may be needed to secure some appointments.</p></section>
<section class="sec">
  <label class="search"><span>Search the price list</span><input type="search" placeholder="Try ‘knotless’ or ‘retwist’" data-price-search></label>
  ${priceList.map(([cat, groups]) => `<div class="price-cat" data-cat>
    <h2>${esc(cat)}</h2>
    ${groups.map(([g, rows]) => `<div class="price-group" data-group>
      <h3>${esc(g)}</h3>
      <table><thead><tr><th scope="col">Option</th><th scope="col">Time</th><th scope="col">Price</th></tr></thead>
      <tbody>${rows.map(([o, t, p]) => `<tr data-row><td>${esc(o)}</td><td>${esc(t)}</td><td>${gbp(p)}</td></tr>`).join('')}</tbody></table>
    </div>`).join('')}
  </div>`).join('')}
  <p class="empty" data-empty hidden>Nothing matches that search. Try a shorter word, or <a href="tel:${salon.phoneIntl}">call the salon</a>.</p>
  <p class="note">Prices from Lorellin’s booking page. The free 20-minute hair consultation is the place to start if you’re unsure.</p>
  <div class="row">${bookLink()}</div>
</section>`
});

// ---------- BEFORE YOU COME ----------
const qa = (list) => list.map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
page({
  file: 'before-you-come.html', title: 'Before you come',
  description: 'How to prepare for your braids or loc appointment at Lorellin, and how to look after them.',
  body: `
<section class="page-head"><h1>Before you come</h1><p class="lead">A few things that make your appointment smoother, and help your style last.</p></section>
<section class="sec two">
  <div><h2>Getting ready</h2>${qa(prep)}</div>
  <div><h2>Looking after your hair</h2>${qa(aftercare)}</div>
</section>
<section class="sec consult">
  <div class="consult-img">${img('cornrows-low-bun', 'Cornrows into a low bun')}</div>
  <div class="consult-copy"><h2>Still unsure?</h2><p>Call the salon and the team will help you choose the right appointment length, or book a free consultation with Rabi.</p>
    <div class="row"><a class="btn btn-ghost" href="tel:${salon.phoneIntl}">Call ${salon.phone}</a>${bookLink('Book a consultation')}</div></div>
</section>`
});

// ---------- VISIT ----------
page({
  file: 'visit.html', title: 'Visit',
  description: 'Find Lorellin Hair & Beauty at 36-38 Berry Street, Wolverhampton.',
  body: `
<section class="page-head"><h1>Visit the salon</h1><p class="lead">${esc(salon.address)}</p></section>
<section class="sec visit">
  <div class="visit-copy">
    <h2>Opening hours</h2><p>${esc(salon.hours)}</p>
    <h2>Getting here</h2><p>Close to Wolverhampton city centre, and easy to reach from ${esc(salon.areas)}.</p>
    <h2>While you’re here</h2><p>Coffee, water and snacks are on the house. Children are welcome.</p>
    <div class="row"><a class="btn btn-ghost" href="${salon.maps}" target="_blank" rel="noopener">Open in Google Maps</a><a class="btn btn-ghost" href="tel:${salon.phoneIntl}">Call ${salon.phone}</a></div>
  </div>
  <div class="visit-img">${img('neat-cornrows', 'Neat cornrows in the salon')}</div>
</section>`
});
console.log('Built 5 pages.');
