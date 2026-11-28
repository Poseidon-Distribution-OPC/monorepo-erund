// Rundzee merchant onboarding emails — run: node build.js
// Brand: Rundzee orange #F15F2D (sampled from "Rundzee Logo.png"), white, charcoal.
// Before sending, host /assets images and replace the {{...}} links below.
const fs = require('fs');

const B = { orange: '#F15F2D', orangeDark: '#D94B1C', peach: '#FFF1EB', ink: '#1C1C1E', gray: '#6B6B70', line: '#F0E2DB' };
const C = {
  ASSET_BASE: 'assets', // change to your hosted URL, e.g. https://rundzee.com/email
  DOWNLOAD_IOS: '{{APP_STORE_LINK}}',
  DOWNLOAD_ANDROID: '{{GOOGLE_PLAY_LINK}}',
  SIGNUP_LINK: '{{MERCHANT_SIGNUP_LINK}}',
  SUPPORT_EMAIL: '{{SUPPORT_EMAIL}}',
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

function screens(r, t) {
  const R = REGIONS[r], T = TYPES[t], it = T.items[r];
  const store = phone(T.store, `<div style="height:52px;border-radius:10px;background:linear-gradient(135deg,${B.orange},#FF9A6B)"></div>
    <div style="font:700 10px ${font};color:${B.ink};margin:8px 0 2px">${T.store} ★ 4.9</div>
    <div style="font:500 8px ${font};color:${B.gray};margin-bottom:8px">Open now · ${R.cities[0]}</div>
    ${row(it[0], R.cur + R.price[0])}${row(it[1], R.cur + R.price[1])}`);
  const upload = phone(`Upload ${T.list}`, `<div style="border:2px dashed ${B.orange};border-radius:10px;text-align:center;padding:16px 4px;font:700 9px ${font};color:${B.orange}">＋ Add photo</div>
    <div style="font:600 8px ${font};color:${B.gray};margin:8px 0 3px">Name</div><div style="border:1px solid ${B.line};border-radius:6px;padding:5px;font:600 9px ${font}">${it[2]}</div>
    <div style="font:600 8px ${font};color:${B.gray};margin:6px 0 3px">Price</div><div style="border:1px solid ${B.line};border-radius:6px;padding:5px;font:600 9px ${font}">${R.cur}${R.price[2]}</div>
    <div style="background:${B.orange};color:#fff;border-radius:8px;text-align:center;padding:7px;font:700 9px ${font};margin-top:10px">Save item</div>`);
  const orders = phone('Today’s sales', `<div style="background:${B.peach};border-radius:10px;padding:10px;text-align:center">
    <div style="font:500 8px ${font};color:${B.gray}">Earnings today</div><div style="font:800 18px ${font};color:${B.orange}">${R.cur}${r === 'ph' ? '8,450' : '612.40'}</div></div>
    <div style="font:700 9px ${font};color:${B.ink};margin:8px 0 4px">New orders</div>
    ${row('#1042 · ' + it[0], 'Ready ✓')}${row('#1043 · ' + it[1], 'Preparing…')}`);
  return `<table width="100%" cellpadding="0" cellspacing="0"><tr>${store}${upload}${orders}</tr></table>`;
}

const step = (n, title, text) => `<tr><td width="44" valign="top" style="padding:0 0 18px">
  <div style="width:34px;height:34px;line-height:34px;border-radius:50%;background:${B.orange};color:#fff;text-align:center;font:800 15px ${font}">${n}</div></td>
  <td valign="top" style="padding:4px 0 18px;font-family:${font}"><div style="font-weight:700;font-size:15px;color:${B.ink}">${title}</div>
  <div style="font-size:14px;line-height:1.55;color:${B.gray};margin-top:2px">${text}</div></td></tr>`;

const perk = (big, small) => `<td width="33%" align="center" style="padding:14px 6px;font-family:${font}">
  <div style="font-weight:800;font-size:22px;color:${B.orange}">${big}</div><div style="font-size:12px;color:${B.gray};margin-top:2px">${small}</div></td>`;

function email(r, t) {
  const R = REGIONS[r], T = TYPES[t], A = C.ASSET_BASE;
  const subject = t === 'food' ? `Get your kitchen on Rundzee — free for ${R.cities[0]} food merchants` : `Open your shop on Rundzee — free for ${R.cities[0]} merchants`;
  const chips = R.cities.map(c => `<span style="display:inline-block;background:rgba(255,255,255,.18);color:#fff;border-radius:999px;padding:5px 11px;margin:3px 2px;font:600 12px ${font}">${c}</span>`).join('') +
    (R.extra ? `<span style="display:inline-block;color:#fff;opacity:.85;padding:5px 6px;font:600 12px ${font}">${R.extra}</span>` : '');
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${subject}</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>@media(max-width:620px){.wrap{width:100%!important}.px{padding-left:20px!important;padding-right:20px!important}.h1{font-size:28px!important}}</style>
</head><body style="margin:0;padding:0;background:#F6EEEA">
<div style="display:none;max-height:0;overflow:hidden">Free to join. No monthly fees. Rundzee only earns a small share when you make a sale.</div>
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F6EEEA"><tr><td align="center" style="padding:28px 10px">
<table class="wrap" width="620" cellpadding="0" cellspacing="0" style="width:620px;background:#fff;border-radius:20px;overflow:hidden">

<tr><td class="px" style="background:${B.orange};padding:30px 40px 40px">
 <table cellpadding="0" cellspacing="0"><tr><td><img src="${A}/rundzee-icon.png" width="46" alt="" style="display:block;border:0"></td>
  <td style="padding-left:12px;font:800 28px ${font};color:#fff;letter-spacing:3px">RUNDZEE</td></tr></table>
 <div style="font:700 12px ${font};color:#fff;opacity:.85;letter-spacing:2px;text-transform:uppercase;margin-top:34px">Now onboarding ${t} merchants</div>
 <h1 class="h1" style="font:800 34px/1.15 ${font};color:#fff;margin:10px 0 14px">Your ${T.word}.<br>More customers.<br>Zero sign-up cost.</h1>
 <div style="margin:0 0 24px">${chips}</div>
 ${btn(C.SIGNUP_LINK, 'Become a Rundzee merchant →', '#fff', B.orange)}
</td></tr>

<tr><td style="padding:0;line-height:0"><img src="${A}/people-${r}-${t}.jpg" width="620" alt="Happy local merchants serving customers with Rundzee" style="display:block;width:100%;height:auto;border:0"></td></tr>
<tr><td class="px" align="center" style="padding:14px 40px 0;font:600 13px ${font};color:${B.gray};font-style:italic">Happy merchants. Happy neighbors. That’s the Rundzee way.</td></tr>
<tr><td class="px" style="padding:0 40px"><table width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid ${B.line}"><tr>
 ${perk(R.cur + '0', 'to sign up')}${perk(R.cur + '0', 'monthly fees')}${perk(C.COMMISSION, 'only when you sell')}</tr></table></td></tr>

<tr><td class="px" style="padding:30px 40px 6px;font-family:${font}">
 <p style="font-size:16px;line-height:1.65;color:${B.ink};margin:0 0 12px">${R.hi}</p>
 <p style="font-size:16px;line-height:1.65;color:${B.ink};margin:0">We're inviting ${T.noun} across ${R.area} to join <b>Rundzee</b> — the local app where neighbors discover, order from and support businesses like yours. It's <b style="color:${B.orange}">free to join</b>. We only earn a small share when you make a sale, so we only win when you win.</p>
</td></tr>

<tr><td class="px" style="padding:28px 34px 8px">
 <div style="font:800 20px ${font};color:${B.ink};padding:0 6px 14px">This is what you'll get in the app</div>
 ${screens(r, t)}
</td></tr>

<tr><td class="px" style="padding:30px 40px 6px">
 <div style="font:800 20px ${font};color:${B.ink};margin-bottom:18px">Live in about 10 minutes</div>
 <table width="100%" cellpadding="0" cellspacing="0">
  ${step(1, 'Download Rundzee', 'Free on the App Store and Google Play.')}
  ${step(2, 'Tap “Become a Merchant”', 'Create your account with your phone number or email.')}
  ${step(3, 'Set up your profile', 'Add your business name, address, hours, logo and cover photo.')}
  ${step(4, `Upload your ${T.list}`, `Add your ${T.listItems}. Tip: snap a photo of your current ${T.list} and edit from there.`)}
  ${step(5, 'Connect payouts', `Sales are deposited straight to ${R.payout}.`)}
  ${step(6, 'Go live', 'Nearby customers can find you and start ordering.')}
 </table>
</td></tr>

<tr><td class="px" style="padding:10px 40px 34px"><table width="100%" cellpadding="0" cellspacing="0" style="background:${B.ink};border-radius:16px"><tr><td align="center" style="padding:26px 16px">
 <img src="${A}/rundzee-icon.png" width="52" alt="" style="display:block;margin:0 auto 12px;border-radius:12px">
 <div style="font:800 19px ${font};color:#fff;margin-bottom:16px">Download Rundzee and get started</div>
 ${btn(C.DOWNLOAD_IOS, ' App Store', B.orange, '#fff')}&nbsp;&nbsp;${btn(C.DOWNLOAD_ANDROID, '▶ Google Play', B.orange, '#fff')}
</td></tr></table></td></tr>

<tr><td class="px" style="background:${B.peach};padding:30px 40px;font-family:${font}">
 <div style="font:700 12px ${font};color:${B.orange};letter-spacing:2px;text-transform:uppercase">Our mission</div>
 <p style="font-size:16px;line-height:1.6;color:${B.ink};margin:6px 0 18px;font-weight:600">${C.MISSION}</p>
 <div style="font:700 12px ${font};color:${B.orange};letter-spacing:2px;text-transform:uppercase">Our vision</div>
 <p style="font-size:16px;line-height:1.6;color:${B.ink};margin:6px 0 0;font-weight:600">${R.vision}</p>
</td></tr>

<tr><td class="px" style="padding:28px 40px;font-family:${font}">
 <p style="font-size:15px;line-height:1.6;color:${B.ink};margin:0 0 14px">Questions? Reply to this email or write to ${C.SUPPORT_EMAIL}. A real person on our team will help you set up.</p>
 <p style="font-size:15px;color:${B.ink};margin:0">${R.bye}<br><b>The Rundzee Merchant Team</b></p>
</td></tr>

<tr><td class="px" style="background:${B.orange};padding:20px 40px;font:500 11px/1.6 ${font};color:#fff">
 You're receiving this because your business is publicly listed in ${R.area}. ${R.address}<br>
 <a href="${C.UNSUBSCRIBE}" style="color:#fff;font-weight:700">Unsubscribe</a> and we'll never email you again.
</td></tr>
</table></td></tr></table></body></html>`;
  return { subject, html };
}

const out = [];
for (const r of Object.keys(REGIONS)) for (const t of Object.keys(TYPES)) {
  const { subject, html } = email(r, t);
  const file = `email-${r}-${t}.html`;
  fs.writeFileSync(file, html);
  out.push(`| ${REGIONS[r].cities.join(', ')} | ${t} | ${subject} | ${file} |`);
}
fs.writeFileSync('campaigns.md', `# Rundzee merchant onboarding campaigns\n\n| Cities | Type | Subject | File |\n|---|---|---|---|\n${out.join('\n')}\n`);
console.log(out.join('\n'));
