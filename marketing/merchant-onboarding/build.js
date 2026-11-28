// Generates merchant onboarding emails: node build.js
// Replace the CONFIG values (app name, links, screenshots, mission) before sending.
const fs = require('fs');
const CONFIG = {
  APP_NAME: '{{APP_NAME}}',
  DOWNLOAD_IOS: '{{APP_STORE_LINK}}',
  DOWNLOAD_ANDROID: '{{GOOGLE_PLAY_LINK}}',
  SIGNUP_LINK: '{{MERCHANT_SIGNUP_LINK}}',
  SUPPORT_EMAIL: '{{SUPPORT_EMAIL}}',
  COMPANY_ADDRESS: '{{COMPANY_MAILING_ADDRESS}}', // required by CAN-SPAM (US)
  UNSUBSCRIBE: '{{UNSUBSCRIBE_LINK}}',
  COMMISSION: '{{COMMISSION_%}}',
  SCREENSHOTS: ['{{SCREENSHOT_HOME_URL}}', '{{SCREENSHOT_MENU_UPLOAD_URL}}', '{{SCREENSHOT_ORDERS_URL}}'],
  MISSION: 'To empower local food and shop merchants with free tools to reach more customers, grow their sales, and keep more of what they earn.',
  VISION: 'A thriving local economy where every neighborhood merchant — from Seattle to Cebu — can compete and win online.',
};
const REGIONS = {
  usa: { label: 'Seattle area', cities: 'Seattle, Tacoma, Auburn, Kent, Redmond and everywhere within 50 miles', currency: '$', greet: 'Hi' },
  ph:  { label: 'Philippines', cities: 'Davao City, Metro Manila and Cebu', currency: '₱', greet: 'Magandang araw' },
};
const TYPES = {
  food: { noun: 'restaurant, café, food truck or home kitchen', item: 'menu', items: 'dishes, prices and photos', who: 'food merchants', emoji: '🍜' },
  shop: { noun: 'store, boutique or retail shop', item: 'product list', items: 'products, prices, stock and photos', who: 'shop merchants', emoji: '🛍️' },
};

const shot = (src, cap) => `<td align="center" style="padding:6px" width="33%">
  <div style="border:6px solid #1f2937;border-radius:22px;overflow:hidden;background:#f3f4f6">
   <img src="${src}" alt="${cap}" width="150" style="display:block;width:100%;max-width:150px;min-height:260px"></div>
  <div style="font-size:12px;color:#6b7280;margin-top:6px">${cap}</div></td>`;

function email(r, t) {
  const R = REGIONS[r], T = TYPES[t], C = CONFIG;
  const subject = `${T.emoji} Sell more in ${R.label} — join ${C.APP_NAME} free`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>${subject}</title></head><body style="margin:0;background:#f4f5f7;font-family:Arial,Helvetica,sans-serif;color:#111827">
<span style="display:none">Free sign-up. No monthly fees. You only pay a small % when you make a sale.</span>
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:12px;overflow:hidden">
<tr><td style="background:#0f766e;color:#fff;padding:32px 28px">
 <div style="font-size:14px;letter-spacing:1px;text-transform:uppercase;opacity:.85">${C.APP_NAME} for ${T.who}</div>
 <h1 style="margin:8px 0 0;font-size:28px;line-height:1.25">Bring your ${t === 'food' ? 'kitchen' : 'shop'} to thousands of new customers in ${R.cities.split(',')[0]} — for free.</h1>
</td></tr>
<tr><td style="padding:28px">
 <p style="font-size:16px;line-height:1.6">${R.greet}! We're inviting ${T.noun} owners across <b>${R.cities}</b> to become founding merchants on <b>${C.APP_NAME}</b>.</p>
 <table width="100%" style="background:#ecfdf5;border-radius:10px"><tr><td style="padding:18px;font-size:15px;line-height:1.7">
  ✅ <b>Free to sign up</b> — no setup fee, no monthly fee<br>
  ✅ <b>We only earn when you earn</b> — a small ${C.COMMISSION} of each completed sale<br>
  ✅ <b>Live in minutes</b> — upload your ${T.item} straight from your phone<br>
  ✅ <b>Local customers</b> already searching near you</td></tr></table>

 <h2 style="font-size:20px;margin:28px 0 8px">See it in the app</h2>
 <table width="100%"><tr>${shot(C.SCREENSHOTS[0], 'Your storefront')}${shot(C.SCREENSHOTS[1], `Upload your ${T.item}`)}${shot(C.SCREENSHOTS[2], 'Manage orders')}</tr></table>

 <h2 style="font-size:20px;margin:28px 0 8px">How to get started (about 10 minutes)</h2>
 <ol style="font-size:15px;line-height:1.8;padding-left:20px">
  <li><b>Download the app</b> — iPhone or Android (buttons below).</li>
  <li><b>Tap “Become a Merchant”</b> and create your free account.</li>
  <li><b>Add your business profile</b> — name, address, hours, logo and cover photo.</li>
  <li><b>Upload your ${T.item}</b> — add ${T.items}. Tip: snap a photo of your existing ${T.item} and edit from there.</li>
  <li><b>Connect payouts</b> — link your bank${r === 'ph' ? ' or e-wallet' : ''} so sales are deposited to you.</li>
  <li><b>Go live</b> — customers nearby can now find you and order.</li>
 </ol>

 <table align="center" cellpadding="0" cellspacing="0" style="margin:24px auto"><tr>
  <td style="padding:6px"><a href="${C.DOWNLOAD_IOS}" style="background:#111827;color:#fff;text-decoration:none;padding:14px 22px;border-radius:8px;font-weight:bold;display:inline-block"> Download for iPhone</a></td>
  <td style="padding:6px"><a href="${C.DOWNLOAD_ANDROID}" style="background:#111827;color:#fff;text-decoration:none;padding:14px 22px;border-radius:8px;font-weight:bold;display:inline-block">▶ Get it on Android</a></td>
 </tr></table>
 <p style="text-align:center"><a href="${C.SIGNUP_LINK}" style="background:#f59e0b;color:#111827;text-decoration:none;padding:16px 30px;border-radius:999px;font-weight:bold;font-size:17px;display:inline-block">Become a ${C.APP_NAME} Merchant — Free</a></p>

 <h2 style="font-size:20px;margin:32px 0 8px">Why we're building ${C.APP_NAME}</h2>
 <p style="font-size:15px;line-height:1.6"><b>Our mission:</b> ${C.MISSION}</p>
 <p style="font-size:15px;line-height:1.6"><b>Our vision:</b> ${C.VISION}</p>
 <p style="font-size:15px;line-height:1.6">Questions? Just reply to this email or write to ${C.SUPPORT_EMAIL} — a real person will help you set up.</p>
 <p style="font-size:15px">${r === 'ph' ? 'Salamat po' : 'Thank you'},<br><b>The ${C.APP_NAME} Merchant Team</b></p>
</td></tr>
<tr><td style="background:#f9fafb;color:#6b7280;font-size:12px;padding:18px 28px;line-height:1.5">
 You're receiving this because your business is publicly listed in ${R.label}. ${C.APP_NAME} · ${C.COMPANY_ADDRESS}<br>
 <a href="${C.UNSUBSCRIBE}" style="color:#6b7280">Unsubscribe</a> — we'll never email you again.
</td></tr></table></td></tr></table></body></html>`;
  return { subject, html };
}

const index = [];
for (const r of Object.keys(REGIONS)) for (const t of Object.keys(TYPES)) {
  const { subject, html } = email(r, t);
  const file = `email-${r}-${t}.html`;
  fs.writeFileSync(file, html);
  index.push(`| ${REGIONS[r].label} | ${t} | ${subject} | ${file} |`);
}
fs.writeFileSync('campaigns.md', `| Region | Type | Subject | File |\n|---|---|---|---|\n${index.join('\n')}\n`);
console.log(index.join('\n'));
