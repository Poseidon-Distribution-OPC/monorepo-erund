// Rundzee merchant onboarding emails — run: node build.js
// Brand: Rundzee orange #F15F2D (sampled from "Rundzee Logo.png"), white, charcoal.
// Before sending, host /assets images and replace the {{...}} links below.
const fs = require('fs');

const B = { orange: '#F15F2D', orangeDark: '#D94B1C', peach: '#FFF1EB', ink: '#1C1C1E', gray: '#6B6B70', line: '#F0E2DB' };
const C = {
  ASSET_BASE: 'assets', // change to your hosted URL, e.g. https://rundzee.com/email
  SUPPORT_EMAIL: 'support@rundzee.ph',
  UNSUBSCRIBE: '{{UNSUBSCRIBE_LINK}}',
  COMMISSION: '{{X%}}',
  MISSION: 'Empower every local food and shop merchant with free, simple tools to reach more customers and keep more of what they earn.',
};
const REGIONS = {
  usa: { area: 'Greater Seattle', cities: ['Seattle', 'Tacoma', 'Auburn', 'Kent', 'Redmond'], extra: '+ 50-mile radius', cur: '$', price: ['14.50', '9.75', '6.00'], payout: 'your bank account', hi: 'Hi there,', bye: 'Thank you,',
         address: 'Poseidon OPC · Auburn, WA, USA',
         vision: 'Thriving Puget Sound neighborhoods where every local merchant wins online, together with their community.' },
  ph:  { area: 'the Philippines', cities: ['Davao City', 'Metro Manila', 'Cebu'], extra: '', cur: '₱', price: ['245', '180', '95'], payout: 'your bank or GCash / Maya', hi: 'Magandang araw po!', bye: 'Maraming salamat po,',
         address: '{{PH_BUSINESS_ADDRESS}}',
         vision: 'Thriving Filipino communities where every local merchant — from Davao to Manila to Cebu — wins online, together with their suki.' },
};
const TYPES = {
  food: { word: 'kitchen', noun: 'restaurants, cafés, food trucks and home kitchens', list: 'menu', listItems: 'dishes, prices and photos',
          items: { usa: ['Teriyaki Chicken Bowl', 'Pho Tai', 'Salmon Rice Plate'], ph: ['Chicken Inasal', 'Pancit Canton', 'Halo-Halo'] }, store: 'Your Kitchen' },
  shop: { word: 'shop', noun: 'stores, boutiques and retail shops', list: 'product list', listItems: 'products, prices, stock and photos',
          items: { usa: ['Handmade Tote Bag', 'Local Coffee Beans', 'Scented Candle'], ph: ['Dried Mangoes', 'Woven Banig Bag', 'Barako Coffee'] }, store: 'Your Shop' },
};


// ---- Copy per language. en = English, tl = Tagalog (Taglish business tone), ceb = Bisaya/Cebuano.
// Have a native speaker proofread tl/ceb before sending.
// Real app links (from rundzee.ph site config). Provider has no iOS app yet.
const APPS = {
  merchant: { ios: 'https://apps.apple.com/app/id6768146403', android: 'https://play.google.com/store/apps/details?id=com.devsposeidon.merch.rundzee.ph', signup: 'https://www.rundzee.ph/merchants' },
  rider:    { ios: 'https://apps.apple.com/app/id6768494461', android: 'https://play.google.com/store/apps/details?id=com.devsposeidon.ride.rundzee.ph', signup: 'https://www.rundzee.ph/riders' },
  provider: { ios: null, android: 'https://play.google.com/store/apps/details?id=com.devsposeidon.provider.rundzee', signup: 'https://www.rundzee.ph/providers' },
  customer: { ios: 'https://apps.apple.com/app/id6759538633', android: 'https://play.google.com/store/apps/details?id=com.devsposeidon.rundzee.ph.v2' },
};
const dlButtons = (app, B, btn) => [app.ios && btn(app.ios, ' App Store', B.orange, '#fff'), btn(app.android, '▶ Google Play', B.orange, '#fff')].filter(Boolean).join('&nbsp;&nbsp;');
const STR = {
  en: {
    noun: { food: 'restaurants, cafés, food trucks and home kitchens', shop: 'stores, boutiques and retail shops' },
    word: { food: 'kitchen', shop: 'shop' }, list: { food: 'menu', shop: 'product list' },
    listItems: { food: 'dishes, prices and photos', shop: 'products, prices, stock and photos' },
    store: { food: 'Your Kitchen', shop: 'Your Shop' },
    subject: (t, city) => t === 'food' ? `Get your kitchen on Rundzee — free for ${city} food merchants` : `Open your shop on Rundzee — free for ${city} merchants`,
    preheader: 'Free to join. No monthly fees. Rundzee only earns a small share when you make a sale.',
    kicker: t => `Now onboarding ${t} merchants`,
    h1: w => `Your ${w}.<br>More customers.<br>Zero sign-up cost.`,
    cta: 'Become a Rundzee merchant →', tagline: 'Happy merchants. Happy neighbors. That’s the Rundzee way.',
    perks: ['to sign up', 'monthly fees', 'only when you sell'],
    intro: (noun, area) => `We're inviting ${noun} across ${area} to join <b>Rundzee</b> — the local app where neighbors discover, order from and support businesses like yours. It's <b style="color:#F15F2D">free to join</b>. We only earn a small share when you make a sale, so we only win when you win.`,
    appTitle: 'This is what you\'ll get in the app', stepsTitle: 'Live in about 10 minutes',
    steps: (list, listItems, payout) => [
      ['Download Rundzee', 'Free on the App Store and Google Play.'],
      ['Tap “Become a Merchant”', 'Create your account with your phone number or email.'],
      ['Set up your profile', 'Add your business name, address, hours, logo and cover photo.'],
      [`Upload your ${list}`, `Add your ${listItems}. Tip: snap a photo of your current ${list} and edit from there.`],
      ['Connect payouts', `Sales are deposited straight to ${payout}.`],
      ['Go live', 'Nearby customers can find you and start ordering.']],
    dlTitle: 'Download Rundzee and get started', mission: 'Our mission', vision: 'Our vision',
    help: e => `Questions? Reply to this email or write to ${e}. A real person on our team will help you set up.`,
    team: 'The Rundzee Merchant Team',
    why: area => `You're receiving this because your business is publicly listed in ${area}.`, unsub: ['Unsubscribe', 'and we\'ll never email you again.'],
    ui: { open: 'Open now', upload: l => `Upload ${l}`, add: '＋ Add photo', name: 'Name', price: 'Price', save: 'Save item', sales: 'Today’s sales', earn: 'Earnings today', orders: 'New orders', ready: 'Ready ✓', prep: 'Preparing…' },
  },
  tl: {
    noun: { food: 'mga restaurant, karinderya, food stall at home kitchen', shop: 'mga tindahan, sari-sari store at boutique' },
    word: { food: 'kainan', shop: 'tindahan' }, list: { food: 'menu', shop: 'listahan ng produkto' },
    listItems: { food: 'mga putahe, presyo at litrato', shop: 'mga produkto, presyo, stock at litrato' },
    store: { food: 'Iyong Kainan', shop: 'Iyong Tindahan' },
    subject: (t, city) => t === 'food' ? `Ilagay ang iyong kainan sa Rundzee — LIBRE para sa mga food merchant sa ${city}` : `Buksan ang iyong tindahan sa Rundzee — LIBRE para sa mga negosyante sa ${city}`,
    preheader: 'Libre ang pag-sign up. Walang buwanang bayad. Maliit na porsyento lang kapag may benta ka.',
    kicker: t => t === 'food' ? 'Tumatanggap na kami ng food merchants' : 'Tumatanggap na kami ng shop merchants',
    h1: w => `Ang iyong ${w}.<br>Mas maraming suki.<br>Libreng mag-sign up.`,
    cta: 'Maging Rundzee merchant →', tagline: 'Masayang negosyante. Masayang kapitbahay. Ganyan sa Rundzee.',
    perks: ['sa pag-sign up', 'buwanang bayad', 'kapag may benta lang'],
    intro: (noun, area) => `Iniimbitahan namin ang ${noun} sa ${area} na sumali sa <b>Rundzee</b> — ang lokal na app kung saan nakakahanap, umoorder at sumusuporta ang mga kapitbahay sa mga negosyong tulad ng sa inyo. <b style="color:#F15F2D">Libre ang pagsali</b>. Maliit na porsyento lang ang kinikita namin kapag may benta kayo — kaya panalo lang kami kapag panalo kayo.`,
    appTitle: 'Ganito ang makikita mo sa app', stepsTitle: 'Live ka na sa loob ng mga 10 minuto',
    steps: (list, listItems, payout) => [
      ['I-download ang Rundzee', 'Libre sa App Store at Google Play.'],
      ['I-tap ang “Become a Merchant”', 'Gumawa ng account gamit ang iyong mobile number o email.'],
      ['I-set up ang profile', 'Ilagay ang pangalan ng negosyo, address, oras ng bukas, logo at cover photo.'],
      [`I-upload ang ${list}`, `Ilagay ang ${listItems}. Tip: kunan ng litrato ang kasalukuyang ${list} at i-edit mula roon.`],
      ['I-connect ang payout', `Diretsong papasok ang benta sa ${payout}.`],
      ['Live ka na!', 'Makikita ka na ng mga customer sa malapit at puwede na silang umorder.']],
    dlTitle: 'I-download ang Rundzee at magsimula na', mission: 'Aming misyon', vision: 'Aming bisyon',
    help: e => `May tanong? Mag-reply lang sa email na ito o sumulat sa ${e}. Isang totoong tao mula sa aming team ang tutulong sa inyo.`,
    team: 'Ang Rundzee Merchant Team',
    why: area => `Natanggap mo ito dahil pampublikong nakalista ang iyong negosyo sa ${area}.`, unsub: ['Mag-unsubscribe', 'at hindi ka na namin padadalhan ng email.'],
    ui: { open: 'Bukas na', upload: l => `I-upload ang ${l}`, add: '＋ Magdagdag ng litrato', name: 'Pangalan', price: 'Presyo', save: 'I-save', sales: 'Benta ngayon', earn: 'Kita ngayong araw', orders: 'Bagong order', ready: 'Handa na ✓', prep: 'Inihahanda…' },
  },
  ceb: {
    noun: { food: 'mga restawran, karenderya, food stall ug home kitchen', shop: 'mga tindahan, sari-sari store ug boutique' },
    word: { food: 'kan-anan', shop: 'tindahan' }, list: { food: 'menu', shop: 'lista sa produkto' },
    listItems: { food: 'mga sud-an, presyo ug litrato', shop: 'mga produkto, presyo, stock ug litrato' },
    store: { food: 'Imong Kan-anan', shop: 'Imong Tindahan' },
    subject: (t, city) => t === 'food' ? `Ibutang ang imong kan-anan sa Rundzee — LIBRE para sa mga food merchant sa ${city}` : `Ablihi ang imong tindahan sa Rundzee — LIBRE para sa mga negosyante sa ${city}`,
    preheader: 'Libre ang pag-sign up. Walay binulang bayad. Gamay ra nga porsyento kung naa kay halin.',
    kicker: t => t === 'food' ? 'Nagdawat na mi og food merchants' : 'Nagdawat na mi og shop merchants',
    h1: w => `Imong ${w}.<br>Daghang suki.<br>Libre ang pag-sign up.`,
    cta: 'Mahimong Rundzee merchant →', tagline: 'Malipayong negosyante. Malipayong silingan. Mao na ang Rundzee.',
    perks: ['sa pag-sign up', 'binulang bayad', 'kung naa ra kay halin'],
    intro: (noun, area) => `Gidapit namo ang ${noun} sa ${area} nga moapil sa <b>Rundzee</b> — ang lokal nga app diin ang mga silingan makakita, maka-order ug makasuporta sa mga negosyo sama sa inyo. <b style="color:#F15F2D">Libre ang pag-apil</b>. Gamay ra nga porsyento among kitaon kung naa moy halin — busa modaog ra mi kung modaog mo.`,
    appTitle: 'Mao ni ang imong makita sa app', stepsTitle: 'Live na ka sulod sa mga 10 minutos',
    steps: (list, listItems, payout) => [
      ['I-download ang Rundzee', 'Libre sa App Store ug Google Play.'],
      ['I-tap ang “Become a Merchant”', 'Paghimo og account gamit ang imong mobile number o email.'],
      ['I-set up ang profile', 'Ibutang ang ngalan sa negosyo, address, oras sa pag-abli, logo ug cover photo.'],
      [`I-upload ang ${list}`, `Ibutang ang ${listItems}. Tip: kuhai og litrato ang imong karon nga ${list} ug i-edit gikan didto.`],
      ['I-connect ang payout', `Diretso mosulod ang halin sa ${payout}.`],
      ['Live na ka!', 'Makita na ka sa mga customer sa duol ug maka-order na sila.']],
    dlTitle: 'I-download ang Rundzee ug sugdi na', mission: 'Among misyon', vision: 'Among bisyon',
    help: e => `Naa kay pangutana? Pag-reply lang niining email o pagsulat sa ${e}. Usa ka tinuod nga tawo gikan sa among team ang motabang ninyo.`,
    team: 'Ang Rundzee Merchant Team',
    why: area => `Nadawat nimo kini tungod kay publikong nalista ang imong negosyo sa ${area}.`, unsub: ['Mag-unsubscribe', 'ug dili na mi magpadala nimo og email.'],
    ui: { open: 'Abli na', upload: l => `I-upload ang ${l}`, add: '＋ Dugang litrato', name: 'Ngalan', price: 'Presyo', save: 'I-save', sales: 'Halin karon', earn: 'Kita karong adlawa', orders: 'Bag-ong order', ready: 'Andam na ✓', prep: 'Giandam…' },
  },
};
const PH_LOCAL = {
  tl:  { hi: 'Magandang araw po!', bye: 'Maraming salamat po,', area: 'Pilipinas', payout: 'iyong bangko o GCash / Maya',
         mission: 'Bigyan ang bawat lokal na negosyante ng libre at madaling gamit para makaabot sa mas maraming customer at mapanatili ang mas malaking bahagi ng kanilang kita.',
         vision: 'Masiglang mga komunidad sa Pilipinas kung saan panalo online ang bawat lokal na negosyante — mula Davao hanggang Maynila at Cebu — kasama ang kanilang mga suki.' },
  ceb: { hi: 'Maayong adlaw!', bye: 'Daghang salamat,', area: 'Pilipinas', payout: 'imong bangko o GCash / Maya',
         mission: 'Hatagan ang matag lokal nga negosyante og libre ug sayon nga himan aron makaabot sa daghang customer ug mapabilin ang mas dakong bahin sa ilang kita.',
         vision: 'Buhing mga komunidad sa Pilipinas diin modaog online ang matag lokal nga negosyante — gikan Davao, Manila hangtod Cebu — uban sa ilang mga suki.' },
};

const W = { // money-free wording (owner: never show amounts, just "earn money")
  en: { earn: 'Earn money', free: 'FREE', none: 'NO', ok: 'Available ✓', fee: 'SMALL FEE' },
  tl: { earn: 'Kumita ng pera', free: 'LIBRE', none: 'WALA', ok: 'Available ✓', fee: 'MALIIT NA FEE' },
  ceb: { earn: 'Pagkita og kwarta', free: 'LIBRE', none: 'WALAY', ok: 'Available ✓', fee: 'GAMAY NGA FEE' },
};
const font = "'Montserrat','Segoe UI',Roboto,Arial,sans-serif";
const btn = (href, label, bg, fg) =>
  `<a href="${href}" style="display:inline-block;background:${bg};color:${fg};font-family:${font};font-weight:700;font-size:15px;text-decoration:none;padding:15px 26px;border-radius:12px">${label}</a>`;

// Phone mockups drawn in HTML so they render in Rundzee colours without screenshots.
// Swap for real app screenshots later: replace phone() body with <img>.
function phone(title, body) {
  return `<td width="33%" valign="top" style="padding:0 6px">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${B.ink};border-radius:26px"><tr><td style="padding:8px">
   <table width="100%" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:19px;overflow:hidden">
    <tr><td style="background:${B.orange};color:#fff;font:700 11px ${font};padding:12px 10px 10px">${title}</td></tr>
    <tr><td style="padding:8px;height:210px" valign="top">${body}</td></tr>
   </table></td></tr></table></td>`;
}
const row = (name, price) => `<table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:6px;border:1px solid ${B.line};border-radius:8px"><tr>
  <td width="26" style="padding:5px"><div style="width:24px;height:24px;border-radius:6px;background:${B.peach}"></div></td>
  <td style="font:600 9px ${font};color:${B.ink};padding:4px 2px">${name}<br><span style="color:${B.orange}">${price}</span></td></tr></table>`;

function screens(r, t, S, lang) {
  const R = REGIONS[r], T = TYPES[t], it = T.items[r], U = S.ui;
  const store = phone(S.store[t], `<div style="height:52px;border-radius:10px;background:linear-gradient(135deg,${B.orange},#FF9A6B)"></div>
    <div style="font:700 10px ${font};color:${B.ink};margin:8px 0 2px">${S.store[t]} ★ 4.9</div>
    <div style="font:500 8px ${font};color:${B.gray};margin-bottom:8px">${U.open} · ${R.cities[0]}</div>
    ${row(it[0], W[lang].ok)}${row(it[1], W[lang].ok)}`);
  const upload = phone(U.upload(S.list[t]), `<div style="border:2px dashed ${B.orange};border-radius:10px;text-align:center;padding:16px 4px;font:700 9px ${font};color:${B.orange}">${U.add}</div>
    <div style="font:600 8px ${font};color:${B.gray};margin:8px 0 3px">${U.name}</div><div style="border:1px solid ${B.line};border-radius:6px;padding:5px;font:600 9px ${font}">${it[2]}</div>
    <div style="font:600 8px ${font};color:${B.gray};margin:6px 0 3px">${U.price}</div><div style="border:1px solid ${B.line};border-radius:6px;padding:5px;font:600 9px ${font}">${W[lang].ok}</div>
    <div style="background:${B.orange};color:#fff;border-radius:8px;text-align:center;padding:7px;font:700 9px ${font};margin-top:10px">${U.save}</div>`);
  const orders = phone(U.sales, `<div style="background:${B.peach};border-radius:10px;padding:10px;text-align:center">
    <div style="font:500 8px ${font};color:${B.gray}">${U.earn}</div><div style="font:800 13px ${font};color:${B.orange}">💰 ${W[lang].earn}</div></div>
    <div style="font:700 9px ${font};color:${B.ink};margin:8px 0 4px">${U.orders}</div>
    ${row('#1042 · ' + it[0], U.ready)}${row('#1043 · ' + it[1], U.prep)}`);
  return `<table width="100%" cellpadding="0" cellspacing="0"><tr>${store}${upload}${orders}</tr></table>`;
}

const step = (n, title, text) => `<tr><td width="44" valign="top" style="padding:0 0 18px">
  <div style="width:34px;height:34px;line-height:34px;border-radius:50%;background:${B.orange};color:#fff;text-align:center;font:800 15px ${font}">${n}</div></td>
  <td valign="top" style="padding:4px 0 18px;font-family:${font}"><div style="font-weight:700;font-size:15px;color:${B.ink}">${title}</div>
  <div style="font-size:14px;line-height:1.55;color:${B.gray};margin-top:2px">${text}</div></td></tr>`;

const perk = (big, small) => `<td width="33%" align="center" style="padding:14px 6px;font-family:${font}">
  <div style="font-weight:800;font-size:22px;color:${B.orange}">${big}</div><div style="font-size:12px;color:${B.gray};margin-top:2px">${small}</div></td>`;

function email(r, t, lang = 'en') {
  const S = STR[lang], A = C.ASSET_BASE;
  const R = { ...REGIONS[r], ...(PH_LOCAL[lang] || {}) };
  const mission = R.mission || C.MISSION;
  const subject = S.subject(t, { tl: 'Metro Manila', ceb: 'Davao ug Cebu' }[lang] || R.cities[0]);
  const chips = R.cities.map(c => `<span style="display:inline-block;background:rgba(255,255,255,.18);color:#fff;border-radius:999px;padding:5px 11px;margin:3px 2px;font:600 12px ${font}">${c}</span>`).join('') +
    (R.extra ? `<span style="display:inline-block;color:#fff;opacity:.85;padding:5px 6px;font:600 12px ${font}">${R.extra}</span>` : '');
  const html = `<!doctype html><html lang="${lang === 'ceb' ? 'ceb' : lang === 'tl' ? 'tl' : 'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${subject}</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>@media(max-width:620px){.wrap{width:100%!important}.px{padding-left:20px!important;padding-right:20px!important}.h1{font-size:28px!important}}</style>
</head><body style="margin:0;padding:0;background:#F6EEEA">
<div style="display:none;max-height:0;overflow:hidden">${S.preheader}</div>
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F6EEEA"><tr><td align="center" style="padding:28px 10px">
<table class="wrap" width="620" cellpadding="0" cellspacing="0" style="width:620px;background:#fff;border-radius:20px;overflow:hidden">

<tr><td class="px" style="background:${B.orange};padding:30px 40px 40px">
 <table cellpadding="0" cellspacing="0"><tr><td><img src="${A}/rundzee-icon.png" width="46" alt="" style="display:block;border:0"></td>
  <td style="padding-left:12px;font:800 28px ${font};color:#fff;letter-spacing:3px">RUNDZEE</td></tr></table>
 <div style="font:700 12px ${font};color:#fff;opacity:.85;letter-spacing:2px;text-transform:uppercase;margin-top:34px">${S.kicker(t)}</div>
 <h1 class="h1" style="font:800 34px/1.15 ${font};color:#fff;margin:10px 0 14px">${S.h1(S.word[t])}</h1>
 <div style="margin:0 0 24px">${chips}</div>
 ${btn(APPS.merchant.signup, S.cta, '#fff', B.orange)}
</td></tr>

<tr><td style="padding:0;line-height:0"><img src="${A}/people-${r}-${t}.jpg" width="620" alt="Happy local merchants serving customers with Rundzee" style="display:block;width:100%;height:auto;border:0"></td></tr>
<tr><td class="px" align="center" style="padding:14px 40px 0;font:600 13px ${font};color:${B.gray};font-style:italic">${S.tagline}</td></tr>
<tr><td class="px" style="padding:0 40px"><table width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid ${B.line}"><tr>
 ${perk(W[lang].free, S.perks[0])}${perk(W[lang].none, S.perks[1])}${perk(W[lang].fee, S.perks[2])}</tr></table></td></tr>

<tr><td class="px" style="padding:30px 40px 6px;font-family:${font}">
 <p style="font-size:16px;line-height:1.65;color:${B.ink};margin:0 0 12px">${R.hi}</p>
 <p style="font-size:16px;line-height:1.65;color:${B.ink};margin:0">${S.intro(S.noun[t], R.area)}</p>
</td></tr>

<tr><td class="px" style="padding:28px 34px 8px">
 <div style="font:800 20px ${font};color:${B.ink};padding:0 6px 14px">${S.appTitle}</div>
 ${screens(r, t, S, lang)}
</td></tr>

<tr><td class="px" style="padding:30px 40px 6px">
 <div style="font:800 20px ${font};color:${B.ink};margin-bottom:18px">${S.stepsTitle}</div>
 <table width="100%" cellpadding="0" cellspacing="0">
  ${S.steps(S.list[t], S.listItems[t], R.payout).map((x, k) => step(k + 1, x[0], x[1])).join('')}
 </table>
</td></tr>

<tr><td class="px" style="padding:10px 40px 34px"><table width="100%" cellpadding="0" cellspacing="0" style="background:${B.ink};border-radius:16px"><tr><td align="center" style="padding:26px 16px">
 <img src="${A}/rundzee-icon.png" width="52" alt="" style="display:block;margin:0 auto 12px;border-radius:12px">
 <div style="font:800 19px ${font};color:#fff;margin-bottom:16px">${S.dlTitle}</div>
 ${dlButtons(APPS.merchant, B, btn)}
</td></tr></table></td></tr>

<tr><td class="px" style="background:${B.peach};padding:30px 40px;font-family:${font}">
 <div style="font:700 12px ${font};color:${B.orange};letter-spacing:2px;text-transform:uppercase">${S.mission}</div>
 <p style="font-size:16px;line-height:1.6;color:${B.ink};margin:6px 0 18px;font-weight:600">${mission}</p>
 <div style="font:700 12px ${font};color:${B.orange};letter-spacing:2px;text-transform:uppercase">${S.vision}</div>
 <p style="font-size:16px;line-height:1.6;color:${B.ink};margin:6px 0 0;font-weight:600">${R.vision}</p>
</td></tr>

<tr><td class="px" style="padding:28px 40px;font-family:${font}">
 <p style="font-size:15px;line-height:1.6;color:${B.ink};margin:0 0 14px">${S.help(C.SUPPORT_EMAIL)}</p>
 <p style="font-size:15px;color:${B.ink};margin:0">${R.bye}<br><b>${S.team}</b></p>
</td></tr>

<tr><td class="px" style="background:${B.orange};padding:20px 40px;font:500 11px/1.6 ${font};color:#fff">
 ${S.why(R.area)} ${R.address}<br>
 <a href="${C.UNSUBSCRIBE}" style="color:#fff;font-weight:700">${S.unsub[0]}</a> ${S.unsub[1]}
</td></tr>
</table></td></tr></table></body></html>`;
  return { subject, html };
}

module.exports = { APPS, dlButtons, W, B, C, REGIONS, font, btn, phone, row, step, perk };
if (require.main !== module) return;

const out = [];
const LANGS = { usa: ['en'], ph: ['en', 'tl', 'ceb'] };
const LANG_NAME = { en: 'English', tl: 'Tagalog', ceb: 'Bisaya' };
for (const r of Object.keys(REGIONS)) for (const lang of LANGS[r]) for (const t of Object.keys(TYPES)) {
  const { subject, html } = email(r, t, lang);
  const file = `email-${r}-${t}${lang === 'en' ? '' : '-' + lang}.html`;
  fs.writeFileSync(file, html);
  out.push(`| ${REGIONS[r].cities.join(', ')} | ${LANG_NAME[lang]} | ${t} | ${subject} | ${file} |`);
}
fs.writeFileSync('campaigns.md', `# Rundzee merchant onboarding campaigns\n\n| Cities | Language | Type | Subject | File |\n|---|---|---|---|---|\n${out.join('\n')}\n`);
console.log(out.join('\n'));
