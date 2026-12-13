// Content for the Lorellin concept. Every price and time is copied from lorellin.uk/bookings
// (13 Dec 2026); FAQ answers and reviews are quoted from lorellin.uk. Photos are Lorellin's own.
export const salon = {
  name: 'Lorellin Hair & Beauty',
  address: '36-38 Berry Street, Wolverhampton WV1 1HA',
  phone: '07572 668 502', phoneIntl: '+447572668502',
  email: 'info@lorellin.uk',
  hours: 'Tuesday to Saturday, 10am to 5pm',
  book: 'https://lorellin.uk/bookings/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Lorellin%20Hair%20%26%20Beauty%2036-38%20Berry%20Street%20Wolverhampton%20WV1%201HA',
  instagram: 'https://www.instagram.com/lorellinuk',
  tiktok: 'https://www.tiktok.com/@lorellinhairandbeauty1',
  facebook: 'https://www.facebook.com/lorellinbeauty',
  areas: 'Bilston, Willenhall, Wednesfield, Codsall and Perton'
};

// Styles for the lookbook. "options" are the real sizes, times and prices from the booking page.
export const styles = [
  { id: 'knotless', name: 'Knotless braids', family: 'braids',
    blurb: 'Braids that start flat at the root, so they sit lighter and pull less on the scalp.',
    photos: [['knotless-medium', 'Medium knotless braids'], ['knotless-red-highlight', 'Knotless braids with red highlights'], ['knotless-blue', 'Long black braids with blue highlights'], ['braids-blue-highlight', 'Braids with blue highlights']],
    options: [['Jumbo', '2h', 55], ['Large', '2h 30m', 60], ['Medium', '3h 40m', 85], ['Small-medium', '4h 30m', 90], ['Small', '6h', 140]] },
  { id: 'boho', name: 'Boho & curly braids', family: 'braids',
    blurb: 'Braids finished with loose curls through the lengths and the ends.',
    photos: [['curly-golden-braids', 'Braids with curly golden extensions'], ['braids-red-curls', 'Braids with red curls'], ['curly-box-braids', 'Box braids with curly ends'], ['blonde-braids-full', 'Long blonde curly braids']],
    options: [['Large', '3h 20m', 75], ['Medium', '4h 30m', 120], ['Small-medium', '5h 30m', 130], ['Small', '6h', 150]] },
  { id: 'box', name: 'Box braids', family: 'braids',
    blurb: 'The classic: neat square sections, from chunky jumbo to fine small braids.',
    photos: [['box-braids-long', 'Long box braids'], ['braids-long-straight', 'Long straight braids'], ['red-box-braids', 'Red box braids'], ['black-braids-long', 'Long black braids'], ['blonde-braids-long', 'Long blonde braids']],
    options: [['Jumbo', '2h', 55], ['Large', '2h', 60], ['Medium', '3h 20m', 75], ['Small-medium', '4h 10m', 85], ['Small', '5h 30m', 130]] },
  { id: 'cornrows', name: 'Feed-in cornrows', family: 'cornrows',
    blurb: 'Braided close to the scalp, straight back or in your own pattern.',
    photos: [['cornrows-star', 'Star pattern cornrows'], ['cornrows-curved', 'Curved cornrow pattern'], ['cornrows-v-shape', 'V-shape cornrows'], ['neat-cornrows', 'Neat cornrows'], ['feed-in-red', 'Red feed-in braids'], ['cornrows-low-bun', 'Cornrows into a low bun']],
    options: [['4 rows', '1h', 40], ['6 rows', '2h', 50], ['8 rows', '2h 10m', 55], ['10+ rows', '3h', 65]] },
  { id: 'cornrows-short', name: 'Cornrows on short hair', family: 'cornrows',
    blurb: 'Clean lines for short and tapered cuts.',
    photos: [['cornrows-front', 'Cornrows on short hair'], ['cornrows-box-pattern', 'Box pattern cornrows'], ['cornrows-top-lines', 'Cornrows with clean top lines'], ['cornrows-side-angle', 'Cornrows from the side']],
    options: [['High top', '30m', 25], ['Full head, large', '45m', 25], ['Taper', '1h', 30], ['Full head', '1h 30m', 35], ['Small', '2h', 45]] },
  { id: 'ponytails', name: 'Braided ponytails & pigtails', family: 'braids',
    blurb: 'Two braids back, pigtails or a single ponytail.',
    photos: [['two-braids-back', 'Two braids back'], ['pink-braids-ponytails', 'Pink braided pigtails']],
    options: [['Large', '2h', 50], ['Medium', '3h', 55], ['Small-medium', '3h', 65], ['Small', '4h', 75]] },
  { id: 'locs', name: 'Loc care', family: 'locs',
    blurb: 'Retwists, washes, detox and styling for every stage of your locs.',
    photos: [['starter-locs', 'Short starter locs'], ['red-ombre-locs-ponytail', 'Red ombre locs in a ponytail']],
    options: [['Styling only', '1h', 30], ['Loc detox', '45m', 40], ['Retwist, root only', '1h', 45], ['Retwist, small locs', '2h 20m', 60], ['Retwist & two-strand styling', '2h', 60], ['Retwist & barrel twists', '2h', 65], ['Wash & retwist', '2h 10m', 75], ['Wash & retwist, small locs', '3h 20m', 90]] },
  { id: 'natural', name: 'Natural hair & twists', family: 'natural',
    blurb: 'Two-strand twists and invisible locs on your own hair.',
    photos: [['short-twists-orange', 'Short twists with orange highlights'], ['natural-afro-curls', 'Natural afro curls'], ['natural-afro-volume', 'Natural afro volume']],
    options: [['Two-strand twist, high top', '1h', 25], ['Two-strand twist, high taper', '2h', 30], ['Two-strand twist, full head', '2h', 40], ['Invisible locs, half head', '2h', 40], ['Invisible locs, full head', '3h', 45]] },
  { id: 'kids', name: 'Kids', family: 'kids',
    blurb: 'Child-friendly appointments, from simple plaits to beads.',
    photos: [['kids-braids-blue-beads', 'Kids braids with blue beads'], ['kids-braids-green-beads', 'Kids braids with green beads'], ['kids-colourful-braids', 'Colourful kids braids'], ['kids-cornrows-bobbles', 'Kids cornrows with bobbles']],
    options: [['Dutch plaits, kids', '1h', 20], ['Children’s style, medium', '1h 20m', 30], ['Children’s style, small', '2h', 45]] }
];

export const families = [['all', 'All styles'], ['braids', 'Braids'], ['cornrows', 'Cornrows'], ['locs', 'Locs'], ['natural', 'Natural hair'], ['kids', 'Kids']];

// Full price list from the booking page.
export const priceList = [
  ['Braids & protective styles', [
    ['Boho braids', [['Large', '3h 20m', 75], ['Medium', '4h 30m', 120], ['Small-medium', '5h 30m', 130], ['Small', '6h', 150]]],
    ['Box braids', [['Jumbo', '2h', 55], ['Large', '2h', 60], ['Medium', '3h 20m', 75], ['Small-medium', '4h 10m', 85], ['Small', '5h 30m', 130]]],
    ['Knotless braids', [['Jumbo', '2h', 55], ['Large', '2h 30m', 60], ['Medium', '3h 40m', 85], ['Small-medium', '4h 30m', 90], ['Small', '6h', 140]]],
    ['Fulani braids', [['Large-medium', '3h 10m', 65], ['Medium', '3h 30m', 75], ['Small-medium', '4h', 80], ['Small', '5h 10m', 100]]],
    ['Senegalese twists', [['Extra large (3 rows)', '2h 10m', 50], ['Large (4 rows)', '2h 30m', 55], ['Large-medium (5 rows)', '4h', 65], ['Medium (6 rows)', '3h 40m', 80], ['Small-medium (7 rows)', '5h', 90], ['Small (9 rows)', '6h', 130]]],
    ['Feed-in cornrows', [['4 rows', '1h', 40], ['6 rows', '2h', 50], ['8 rows', '2h 10m', 55], ['10+ rows', '3h', 65]]],
    ['Braided ponytail / pigtails', [['Large', '2h', 50], ['Medium', '3h', 55], ['Small-medium', '3h', 65], ['Small', '4h', 75]]],
    ['Dutch plaits', [['Natural hair, kids', '1h', 20], ['Natural hair, adult', '1h 20m', 30], ['No hair provided', '2h', 40]]],
    ['Fishbone braids', [['With extensions', '3h', 50], ['No extensions', '3h', 50]]],
    ['Children’s styles', [['Medium', '1h 20m', 30], ['Small', '2h', 45]]]
  ]],
  ['Locs & natural hair', [
    ['Loc retwist', [['Styling only', '1h', 30], ['Root only', '1h', 45], ['Small locs', '2h 20m', 60], ['With two-strand twist styling', '2h', 60], ['With barrel twist styling', '2h', 65], ['Wash & retwist', '2h 10m', 75], ['Wash & retwist, small locs', '3h 20m', 90]]],
    ['Loc wash', [['Shampoo only', '30m', 30], ['Detox', '45m', 40], ['Detox with apple cider vinegar', '1h', 40]]],
    ['Two-strand twists (natural hair)', [['High top', '1h', 25], ['High taper', '2h', 30], ['Full head / low taper', '2h', 40]]],
    ['Cornrows on short hair', [['High top', '30m', 25], ['Full head, large', '45m', 25], ['Taper', '1h', 30], ['Full head', '1h 30m', 35], ['Small', '2h', 45]]],
    ['Box braids on short hair', [['High taper', '2h', 30], ['Full head / low taper', '2h', 35]]],
    ['Fulani on natural hair', [['High taper', '2h 20m', 40], ['Full head / low taper', '2h 30m', 45]]],
    ['Invisible locs', [['Half head', '2h', 40], ['Taper', '3h', 40], ['Full head', '3h', 45]]]
  ]],
  ['Hair care, take-downs & add-ons', [
    ['Crochet', [['Crochet curls', '3h 55m', 70], ['Crochet hair, cornrow base', '3h', 70]]],
    ['Take-down (wash, detangle & blow-dry)', [['Box braids, large', '1h', 45], ['Box braids, medium', '2h', 50], ['Box braids, small', '3h', 55], ['Faux locs, medium', '2h', 50], ['Faux locs, small', '3h', 60], ['Under-wig cornrow redo', '2h', 45], ['Weave removal', '2h', 50]]],
    ['Braids retouch', [['Retouch', '1h 15m', 40], ['Retouch & wash', '2h', 50]]],
    ['Add-ons', [['Beads', '1h', 2], ['Waist-length extension', '30m', 10], ['Hair detangle', '20m', 10], ['Bum-length extension', '1h', 15], ['Home visit', '1h', 20], ['Knee-length extension', '1h 10m', 35]]]
  ]]
];

// Quoted from the Google reviews shown on lorellin.uk (shortened where the site shortens them).
export const reviews = [
  ['I had an amazing experience here! Rabi was a wonderful person and made my experience pleasant and comfortable. She works to a high quality standard and my braids have lasted…', 'Ayanna A.', 'September 2026'],
  ['I brought my daughter in to get her first ever cornrows, and we could not be happier with the results! From the moment we walked in, the atmosphere was welcoming…', 'Paulina', 'September 2026'],
  ['Absolutely fantastic work and so pleased. Got exactly what my daughter wanted from a pic and good price thankyou so much will definitely be returning', 'Google review', 'August 2026'],
  ['Had the best time here Rabs made me feel comfortable and spoke through the process with me and was happy to change anything…', 'Simran H.', 'August 2026']
];

// Answers quoted from lorellin.uk/frequently-asked-questions.
export const prep = [
  ['Come with hair washed, detangled and product-light', 'Arrive with your hair washed, detangled and product-light where possible. If you need help preparing your hair, let the salon know before your appointment so they can allow enough time.'],
  ['Bring a picture', 'Inspiration photos are welcome. The team will tell you what is achievable for your hair type and appointment time.'],
  ['A small deposit secures your slot', 'Some appointments need a deposit, usually between £5 and £30. The rest is paid in the salon after your service, by cash, card, Apple Pay or Google Pay.'],
  ['Tell us about your scalp', 'If you have sensitive skin or scalp concerns, mention them before your appointment or during your consultation.']
];
export const aftercare = [
  ['How long braids last', 'Braids typically last 4 to 8 weeks depending on the style, your hair type, scalp care and maintenance. Your stylist will advise on aftercare for your style.'],
  ['When to book loc maintenance', 'Most clients book every 4 to 6 weeks. The right timing depends on your hair growth, scalp needs and preferred finish.'],
  ['Cornrows or Dutch plaits?', 'Cornrows are braided close to the scalp in straight or creative patterns. Dutch plaits also sit close to the head but are more raised, for a fuller 3D look.'],
  ['Need to move your appointment?', 'Contact the salon as soon as possible using the same method you booked with, so they can move you and offer the space to another client.']
];
