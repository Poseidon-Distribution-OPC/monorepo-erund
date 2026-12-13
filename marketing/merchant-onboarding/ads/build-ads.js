// Builds 1080x1350 service-provider ads (US + PH). Run: node build-ads.js
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const A = p => 'file://' + path.resolve(__dirname, p);
const ICON = A('../assets/rundzee-icon.png');
const ZEE = A('../assets/zee-mascot-food.png');
const ADS = [
  ['us','cleaning','House cleaning','Clean homes.<br>Get booked.'],
  ['us','babysitting','Babysitting','Care for kids.<br>Get booked.'],
  ['us','painting','House painting','Paint homes.<br>Get booked.'],
  ['us','handyman','Handyman','Fix homes.<br>Get booked.'],
  ['us','lawn','Lawn & yard care','Mow lawns.<br>Get booked.'],
  ['ph','cleaning','House cleaning','Clean homes.<br>Get booked.'],
  ['ph','yaya','Yaya / babysitter','Care for kids.<br>Get booked.'],
  ['ph','aircon','Aircon cleaning & repair','Fix aircons.<br>Get booked.'],
  ['ph','laundry','Laundry (laba)','Wash & fold.<br>Get booked.'],
  ['ph','plumber','Plumber & electrician','Fix homes.<br>Get booked.'],
];
const AREA = { us: 'Washington State', ph: 'Davao · Metro Manila · Cebu' };
const apple = '<svg width="30" height="36" viewBox="0 0 384 512"><path fill="#fff" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>';
const play = '<svg width="32" height="34" viewBox="0 0 512 512"><path fill="#00d7fe" d="M48 32l232 224L48 480c-9-5-16-15-16-28V60c0-13 7-23 16-28z"/><path fill="#ffce00" d="M368 168l-88 88 88 88 76-44c22-13 22-75 0-88z"/><path fill="#ff3a44" d="M280 256L48 480c8 4 20 4 30-2l290-134z"/><path fill="#00f076" d="M280 256L368 168 78 34c-10-6-22-6-30-2z"/></svg>';
const badge = (ico, small, big, soon) => `<div class="badge${soon ? ' soon' : ''}">${ico}<div><div class="s">${small}</div><div class="b">${big}</div></div></div>`;
const html = ([c, slug, service, head]) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;src:url(${A('montserrat-latin-800-normal.woff')});font-weight:800}
@font-face{font-family:M;src:url(${A('montserrat-latin-700-normal.woff')});font-weight:700}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;font-family:M,sans-serif;background:#F15F2D;overflow:hidden;position:relative}
.photo{width:1080px;height:700px;background:url(${A('photos/' + c + '-' + slug + '.jpg')}) center/cover}
.brand{position:absolute;top:36px;left:40px;display:flex;align-items:center;gap:14px;background:#F15F2D;padding:12px 24px 12px 14px;border-radius:18px;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.brand img{width:52px;height:46px;border-radius:10px}.brand span{color:#fff;font-weight:800;font-size:34px;letter-spacing:.18em}
.panel{padding:44px 56px 0;color:#fff;width:720px}
.k{font-weight:700;font-size:22px;letter-spacing:.14em;text-transform:uppercase;opacity:.9}
h1{font-weight:800;font-size:76px;line-height:1.02;margin:16px 0 18px}
p{font-weight:700;font-size:28px;line-height:1.35;margin-bottom:30px}
.badges{display:flex;gap:16px}.badge{display:flex;align-items:center;gap:12px;background:#000;border:2px solid #fff;border-radius:14px;padding:10px 20px 10px 16px}
.badge .s{font-size:14px;font-weight:700;color:#fff}.badge .b{font-size:24px;font-weight:800;color:#fff}.badge.soon{opacity:.75}
.web{position:absolute;left:56px;bottom:40px;font-weight:800;font-size:34px;color:#fff;letter-spacing:.02em}
.zee{position:absolute;right:18px;bottom:24px;height:600px}
</style></head><body>
<div class="photo"></div>
<div class="brand"><img src="${ICON}"><span>RUNDZEE</span></div>
<div class="panel"><div class="k">Rundzee Services · ${AREA[c]}</div><h1>${head}</h1>
<p>${service}: free to join. Earn money with local customers who book you in the Rundzee app.</p>
<div class="badges">${badge(play, 'GET IT ON', 'Google Play')}${badge(apple, 'App Store', 'Coming soon', true)}</div></div>
<div class="web">www.rundzee.ph</div>
<img class="zee" src="${ZEE}">
</body></html>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  for (const ad of ADS) {
    const f = path.join(__dirname, 'out', `.tmp.html`); fs.writeFileSync(f, html(ad));
    await p.goto('file://' + f); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(__dirname, 'out', `${ad[0]}-services-${ad[1]}.jpg`), type: 'jpeg', quality: 88 });
  }
  fs.unlinkSync(path.join(__dirname, 'out', '.tmp.html')); await b.close(); console.log('done');
})();
