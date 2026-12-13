// Rundzee RIDER and PROVIDER onboarding emails: run `node build-partners.js`
// Uses the same brand system and links as build.js (edit the C config there).
// USA = English, $, Kent & Tukwila only. PH = English, Tagalog, Bisaya, ₱, Davao/Manila/Cebu. Never mix.
// Rider pay and requirements below are placeholders until ops confirms them. Check them before sending.
const fs = require('fs');
const { APPS, dlButtons, W, B, C, REGIONS, font, btn, phone, row, step, perk } = require('./build.js');


// Market-specific facts (not language-specific).
const MARKET = {
  usa: {
    rider: { vehicle: 'bike, e-bike, scooter or car', reqs: ['18 or older', 'Valid driver’s license or state ID', 'Smartphone (iPhone or Android)', 'Bike, e-bike, scooter or car', 'Background check (we guide you)'],
             fare: '8.50', week: '642.00', payout: 'your bank account' },
    provider: { services: ['House cleaning', 'Handyman', 'Plumbing', 'Electrical', 'Moving help', 'Yard work'], job: 'Faucet repair', jobPrice: '120', week: '1,480', payout: 'your bank account' },
  },
  ph: {
    rider: { vehicle: 'motorcycle, bicycle or e-bike', reqs: ['18+', 'Driver’s license (motorcycle)', 'Vehicle OR/CR', 'NBI or police clearance', 'Smartphone'],
             fare: '85', week: '6,240', payout: 'bank or GCash / Maya', shops: ['Lola’s Lutong Bahay', 'Lanang · 2.4 km'] },
    provider: { services: ['Aircon cleaning', 'Labada / Laundry', 'Tubero / Plumbing', 'Electrician', 'House cleaning', 'Hilot / Massage'], job: 'Aircon cleaning', jobPrice: '1,200', week: '14,500', payout: 'bank or GCash / Maya' },
  },
};

const STR = {
  en: {
    hi: 'Hi there,', bye: 'Thank you,', team: 'The Rundzee Partner Team',
    mission: 'Our mission', vision: 'Our vision', dl: 'Download Rundzee and get started',
    help: e => `Questions? Reply to this email or write to ${e}. A real person on our team will help you get set up.`,
    why: a => `You're receiving this because you're a local professional in ${a}.`, unsub: ['Unsubscribe', 'and we\'ll never email you again.'],
    reqTitle: 'What you need', appTitle: 'What you’ll see in the app', stepsTitle: 'Start in about 10 minutes',
    rider: {
      subject: city => `Ride with Rundzee in ${city}. Earn on your schedule`,
      pre: 'Free to sign up. Pick your own hours. Earn money on every delivery.',
      kicker: 'Now recruiting delivery riders', h1: 'Your ride.<br>Your hours.<br>Your earnings.',
      cta: 'Become a Rundzee rider →', tagline: 'Happy riders. Happy neighbors. That’s the Rundzee way.',
      perks: ['to sign up', 'your schedule', 'on every delivery'], perkBig: ['FREE', 'YOU', 'EARN'],
      intro: (a, v) => `We're looking for friendly, reliable riders across ${a} to deliver food and shop orders from local merchants to their neighbors with <b>Rundzee</b>. Use your ${v}, go online whenever you want, and earn money on every delivery. <b style="color:${B.orange}">Signing up is free.</b>`,
      steps: p => [['Download Rundzee', 'Free on the App Store and Google Play.'], ['Tap “Become a Rider”', 'Sign up with your phone number or email.'],
        ['Upload your documents', 'ID, license and vehicle details. We review them quickly.'], ['Add your payout details', `Link ${p} so you’re ready for payouts.`],
        ['Go online', 'Flip the switch whenever you’re ready to ride.'], ['Accept & deliver', 'See the pickup, the drop-off and your earnings before you accept.']],
      ui: { s1: 'You’re online', go: 'Online ●', near: 'Waiting for orders nearby…', s2: 'New delivery', pick: 'Pickup', drop: 'Drop-off', accept: 'Accept', s3: 'Earnings', wk: 'This week', trips: 'Deliveries', tip: 'Tips' },
      shops: ['Pike St Teriyaki', 'Capitol Hill · 2.1 mi'],
    },
    provider: {
      subject: city => `Get booked on Rundzee. Free for ${city} service pros`,
      pre: 'Free to list your services. Set your own rates. Get more bookings.',
      kicker: 'Now onboarding service providers', h1: 'Your skills.<br>More bookings.<br>Zero sign-up cost.',
      cta: 'Become a Rundzee provider →', tagline: 'Happy pros. Happy homes. That’s the Rundzee way.',
      perks: ['to list services', 'set your own rates', 'more bookings'],
      intro: a => `We're inviting cleaners, handymen, plumbers, electricians and other home service pros across ${a} to join <b>Rundzee</b>, the local app where neighbors book trusted help. <b style="color:${B.orange}">Listing is free.</b> You set your own prices and hours.`,
      steps: p => [['Download Rundzee', 'Free on Google Play (iPhone version coming soon).'], ['Tap “Become a Provider”', 'Sign up with your phone number or email.'],
        ['Build your profile', 'Photo, services, service area, rates and availability.'], ['Verify your ID', 'Plus any license or certificate for your trade.'],
        ['Add your payout details', `Link ${p} so you’re ready for payouts.`], ['Get booked', 'Accept jobs, chat with customers and get rated.']],
      ui: { s1: 'Your services', s2: 'New booking', when: 'Tomorrow · 10:00 AM', accept: 'Accept job', s3: 'Earnings', wk: 'This week', jobs: 'Jobs done', rate: 'Rating' },
    },
  },
  tl: {
    hi: 'Magandang araw po!', bye: 'Maraming salamat po,', team: 'Ang Rundzee Partner Team',
    mission: 'Aming misyon', vision: 'Aming bisyon', dl: 'I-download ang Rundzee at magsimula na',
    help: e => `May tanong? Mag-reply lang sa email na ito o sumulat sa ${e}. Isang totoong tao mula sa aming team ang tutulong sa inyo.`,
    why: a => `Natanggap mo ito dahil ikaw ay lokal na propesyonal sa ${a}.`, unsub: ['Mag-unsubscribe', 'at hindi ka na namin padadalhan ng email.'],
    reqTitle: 'Mga kailangan', appTitle: 'Ganito ang makikita mo sa app', stepsTitle: 'Makakapagsimula ka sa loob ng mga 10 minuto',
    rider: {
      subject: city => `Mag-rider sa Rundzee sa ${city}. Kumita sa sarili mong oras`,
      pre: 'Libre ang pag-sign up. Ikaw ang pipili ng oras. Bayad sa bawat delivery.',
      kicker: 'Naghahanap kami ng delivery riders', h1: 'Iyong sasakyan.<br>Iyong oras.<br>Iyong kita.',
      cta: 'Maging Rundzee rider →', tagline: 'Masayang rider. Masayang kapitbahay. Ganyan sa Rundzee.',
      perks: ['sa pag-sign up', 'ikaw ang may oras', 'bawat delivery'], perkBig: ['LIBRE', 'IKAW', 'BAYAD'],
      intro: (a, v) => `Naghahanap kami ng mababait at maaasahang rider sa ${a} para mag-deliver ng order mula sa mga lokal na tindahan at kainan papunta sa kanilang mga kapitbahay gamit ang <b>Rundzee</b>. Gamitin ang iyong ${v}, mag-online kahit kailan mo gusto, at mabayaran sa bawat delivery. <b style="color:${B.orange}">Libre ang pag-sign up.</b>`,
      steps: p => [['I-download ang Rundzee', 'Libre sa App Store at Google Play.'], ['I-tap ang “Become a Rider”', 'Mag-sign up gamit ang mobile number o email.'],
        ['I-upload ang mga dokumento', 'ID, lisensya at detalye ng sasakyan. Mabilis namin itong rerepasuhin.'], ['I-connect ang payout', `Diretsong papasok ang kita sa ${p}.`],
        ['Mag-online', 'I-on ang switch kapag handa ka nang mag-deliver.'], ['Tanggapin at i-deliver', 'Makikita mo ang pickup, drop-off at kikitain bago tumanggap.']],
      ui: { s1: 'Online ka na', go: 'Online ●', near: 'Naghihintay ng order sa malapit…', s2: 'Bagong delivery', pick: 'Pickup', drop: 'Drop-off', accept: 'Tanggapin', s3: 'Kita', wk: 'Ngayong linggo', trips: 'Deliveries', tip: 'Tips' },
      shops: ['Aling Nena’s Carinderia', 'Sampaloc · 2.4 km'],
    },
    provider: {
      subject: city => `Ma-book sa Rundzee. LIBRE para sa mga service provider sa ${city}`,
      pre: 'Libre ang pag-lista ng serbisyo. Ikaw ang magtatakda ng presyo. Mas maraming booking.',
      kicker: 'Tumatanggap na kami ng service providers', h1: 'Iyong galing.<br>Mas maraming booking.<br>Libreng mag-sign up.',
      cta: 'Maging Rundzee provider →', tagline: 'Masayang pro. Masayang tahanan. Ganyan sa Rundzee.',
      perks: ['sa pag-lista', 'ikaw ang magpe-presyo', 'mas maraming booking'],
      intro: a => `Iniimbitahan namin ang mga aircon technician, tubero, electrician, tagalinis, labandera at iba pang home service pro sa ${a} na sumali sa <b>Rundzee</b>, ang lokal na app kung saan nagbu-book ang mga kapitbahay ng maaasahang serbisyo. <b style="color:${B.orange}">Libre ang pag-lista.</b> Ikaw ang magtatakda ng presyo at oras.`,
      steps: p => [['I-download ang Rundzee', 'Libre sa Google Play (paparating na ang iPhone version).'], ['I-tap ang “Become a Provider”', 'Mag-sign up gamit ang mobile number o email.'],
        ['Buuin ang profile', 'Litrato, serbisyo, lugar na sakop, presyo at oras.'], ['I-verify ang ID', 'Pati lisensya o sertipiko (hal. TESDA) kung mayroon.'],
        ['I-connect ang payout', `Diretsong papasok ang bayad sa ${p}.`], ['Ma-book!', 'Tumanggap ng trabaho, makipag-chat sa customer at makakuha ng rating.']],
      ui: { s1: 'Iyong serbisyo', s2: 'Bagong booking', when: 'Bukas · 10:00 AM', accept: 'Tanggapin', s3: 'Kita', wk: 'Ngayong linggo', jobs: 'Natapos', rate: 'Rating' },
    },
  },
  ceb: {
    hi: 'Maayong adlaw!', bye: 'Daghang salamat,', team: 'Ang Rundzee Partner Team',
    mission: 'Among misyon', vision: 'Among bisyon', dl: 'I-download ang Rundzee ug sugdi na',
    help: e => `Naa kay pangutana? Pag-reply lang niining email o pagsulat sa ${e}. Usa ka tinuod nga tawo gikan sa among team ang motabang ninyo.`,
    why: a => `Nadawat nimo kini tungod kay lokal ka nga propesyonal sa ${a}.`, unsub: ['Mag-unsubscribe', 'ug dili na mi magpadala nimo og email.'],
    reqTitle: 'Mga kinahanglanon', appTitle: 'Mao ni ang imong makita sa app', stepsTitle: 'Makasugod ka sulod sa mga 10 minutos',
    rider: {
      subject: city => `Pag-rider sa Rundzee sa ${city}. Pagkita sa imong kaugalingong oras`,
      pre: 'Libre ang pag-sign up. Ikaw ang mopili sa oras. Bayad sa matag delivery.',
      kicker: 'Nangita mi og delivery riders', h1: 'Imong sakyanan.<br>Imong oras.<br>Imong kita.',
      cta: 'Mahimong Rundzee rider →', tagline: 'Malipayong rider. Malipayong silingan. Mao na ang Rundzee.',
      perks: ['sa pag-sign up', 'ikaw ang tag-iya sa oras', 'matag delivery'], perkBig: ['LIBRE', 'IKAW', 'BAYAD'],
      intro: (a, v) => `Nangita mi og buotan ug kasaligan nga mga rider sa ${a} aron mo-deliver og order gikan sa mga lokal nga tindahan ug kan-anan ngadto sa ilang mga silingan gamit ang <b>Rundzee</b>. Gamita ang imong ${v}, pag-online bisan kanus-a nimo gusto, ug mabayran sa matag delivery. <b style="color:${B.orange}">Libre ang pag-sign up.</b>`,
      steps: p => [['I-download ang Rundzee', 'Libre sa App Store ug Google Play.'], ['I-tap ang “Become a Rider”', 'Pag-sign up gamit ang mobile number o email.'],
        ['I-upload ang mga dokumento', 'ID, lisensya ug detalye sa sakyanan. Dali ra namo kini susihon.'], ['I-connect ang payout', `Diretso mosulod ang kita sa ${p}.`],
        ['Pag-online', 'I-on ang switch kung andam na ka mo-deliver.'], ['Dawata ug i-deliver', 'Makita nimo ang pickup, drop-off ug kitaon sa dili pa modawat.']],
      ui: { s1: 'Online na ka', go: 'Online ●', near: 'Naghulat og order sa duol…', s2: 'Bag-ong delivery', pick: 'Pickup', drop: 'Drop-off', accept: 'Dawaton', s3: 'Kita', wk: 'Karong semanaha', trips: 'Deliveries', tip: 'Tips' },
      shops: ['Inday’s Sugbahan', 'Lahug · 2.4 km'],
    },
    provider: {
      subject: city => `Ma-book sa Rundzee. LIBRE para sa mga service provider sa ${city}`,
      pre: 'Libre ang pag-lista sa serbisyo. Ikaw ang motakda sa presyo. Daghang booking.',
      kicker: 'Nagdawat na mi og service providers', h1: 'Imong kahanas.<br>Daghang booking.<br>Libre ang pag-sign up.',
      cta: 'Mahimong Rundzee provider →', tagline: 'Malipayong pro. Malipayong panimalay. Mao na ang Rundzee.',
      perks: ['sa pag-lista', 'ikaw ang mopresyo', 'daghang booking'],
      intro: a => `Gidapit namo ang mga aircon technician, tubero, electrician, tiglimpyo, labandera ug uban pang home service pro sa ${a} nga moapil sa <b>Rundzee</b>, ang lokal nga app diin ang mga silingan mo-book og kasaligan nga serbisyo. <b style="color:${B.orange}">Libre ang pag-lista.</b> Ikaw ang motakda sa presyo ug oras.`,
      steps: p => [['I-download ang Rundzee', 'Libre sa Google Play (moabot na ang iPhone version).'], ['I-tap ang “Become a Provider”', 'Pag-sign up gamit ang mobile number o email.'],
        ['Himoa ang profile', 'Litrato, serbisyo, lugar nga sakop, presyo ug oras.'], ['I-verify ang ID', 'Apil ang lisensya o sertipiko (pananglitan TESDA) kung naa.'],
        ['I-connect ang payout', `Diretso mosulod ang bayad sa ${p}.`], ['Ma-book!', 'Pagdawat og trabaho, pakig-chat sa customer ug pagkuha og rating.']],
      ui: { s1: 'Imong serbisyo', s2: 'Bag-ong booking', when: 'Ugma · 10:00 AM', accept: 'Dawaton', s3: 'Kita', wk: 'Karong semanaha', jobs: 'Nahuman', rate: 'Rating' },
    },
  },
};
const PH_LOCAL = {
  tl: { area: 'Pilipinas', mission: 'Bigyan ang bawat lokal na negosyante, rider at service provider ng libre at madaling gamit para kumita nang higit at mapanatili ang mas malaking bahagi ng kanilang kita.',
        vision: 'Masiglang mga komunidad sa Pilipinas, mula Davao hanggang Maynila at Cebu, kung saan bawat lokal na manggagawa ay panalo kasama ang kanilang mga suki.' },
  ceb: { area: 'Pilipinas', mission: 'Hatagan ang matag lokal nga negosyante, rider ug service provider og libre ug sayon nga himan aron makakita og dugang ug mapabilin ang mas dakong bahin sa ilang kita.',
         vision: 'Buhing mga komunidad sa Pilipinas, gikan Davao, Manila hangtod Cebu, diin modaog ang matag lokal nga mamumuo uban sa ilang mga suki.' },
};
const EN_MISSION = 'Empower every local merchant, rider and service provider with free, simple tools to earn more and keep more of what they make.';

const label = (t, x) => `<div style="font:600 8px ${font};color:${B.gray};margin:6px 0 2px">${t}</div><div style="font:700 9px ${font};color:${B.ink}">${x}</div>`;
const obtn = t => `<div style="background:${B.orange};color:#fff;border-radius:8px;text-align:center;padding:7px;font:700 9px ${font};margin-top:10px">${t}</div>`;
const stat = (big, small) => `<div style="background:${B.peach};border-radius:10px;padding:10px;text-align:center"><div style="font:500 8px ${font};color:${B.gray}">${small}</div><div style="font:800 13px ${font};color:${B.orange}">${big}</div></div>`;

function screens(kind, r, S, M, cur, city, lang) {
  const U = S[kind].ui;
  const shops = (r === 'ph' && S === STR.en) ? M.rider.shops : S.rider.shops;
  if (kind === 'rider') return [
    phone(U.s1, `<div style="background:#16a34a;color:#fff;border-radius:999px;text-align:center;padding:8px;font:800 11px ${font}">${U.go}</div>
      <div style="height:90px;border-radius:10px;margin:10px 0;background:repeating-linear-gradient(45deg,${B.peach},${B.peach} 8px,#fff 8px,#fff 16px);text-align:center;line-height:90px;font-size:22px">📍</div>
      <div style="font:600 9px ${font};color:${B.gray};text-align:center">${U.near}</div>`),
    phone(U.s2, `${stat('💰 ' + W[lang].earn, U.s2)}${label(U.pick, shops[0])}${label(U.drop, shops[1])}${obtn(U.accept)}`),
    phone(U.s3, `${stat('💰 ' + W[lang].earn, U.wk)}${row(U.trips, '48')}${row(U.tip, '✓')}`),
  ].join('');
  return [
    phone(U.s1, M.provider.services.slice(0, 4).map(x => row(x, '✓')).join('')),
    phone(U.s2, `${stat('🛠️ ' + M.provider.job, U.s2)}${label('📅', U.when)}${label('📍', city)}${obtn(U.accept)}`),
    phone(U.s3, `${stat('💰 ' + W[lang].earn, U.wk)}${row(U.jobs, '12')}${row(U.rate, '★ 4.9')}`),
  ].join('');
}

function email(r, kind, lang) {
  const S = STR[lang], K = S[kind], M = MARKET[r], A = C.ASSET_BASE;
  const R = { ...REGIONS[r], ...(PH_LOCAL[lang] || {}) };
  const city = { tl: 'Metro Manila', ceb: 'Davao ug Cebu' }[lang] || (r === 'usa' ? R.area : R.cities[0]);
  const subject = K.subject(city);
  const signup = APPS[kind].signup;
  const payout = { tl: 'iyong bangko o GCash / Maya', ceb: 'imong bangko o GCash / Maya' }[lang] || M[kind].payout;
  const vehicle = { tl: 'motor, bisikleta o e-bike', ceb: 'motor, bisikleta o e-bike' }[lang] || M.rider.vehicle;
  const reqs = { tl: ['18 pataas', 'Driver’s license (para sa motor)', 'OR/CR ng sasakyan', 'NBI o police clearance', 'Smartphone'], ceb: ['18 pataas', 'Driver’s license (para sa motor)', 'OR/CR sa sakyanan', 'NBI o police clearance', 'Smartphone'] }[lang] || M.rider.reqs;
  const chips = R.cities.map(c => `<span style="display:inline-block;background:rgba(255,255,255,.18);color:#fff;border-radius:999px;padding:5px 11px;margin:3px 2px;font:600 12px ${font}">${c}</span>`).join('') +
    (R.extra ? `<span style="display:inline-block;color:#fff;opacity:.85;padding:5px 6px;font:600 12px ${font}">${R.extra}</span>` : '');
  const perks = kind === 'rider' ? K.perkBig.map((b, i) => perk(b, K.perks[i])).join('')
    : `${perk(W[lang].free, K.perks[0])}${perk('✓', K.perks[1])}${perk('★', K.perks[2])}`;
  const extra = kind === 'rider'
    ? `<div style="font:800 20px ${font};color:${B.ink};margin:0 0 12px">${S.reqTitle}</div>` + reqs.map(x => `<div style="font:600 14px ${font};color:${B.ink};padding:4px 0">✅ ${x}</div>`).join('')
    : `<div style="font:800 20px ${font};color:${B.ink};margin:0 0 12px">${S.reqTitle}</div>` + M.provider.services.map(x => `<span style="display:inline-block;background:${B.peach};color:${B.ink};border-radius:999px;padding:7px 13px;margin:3px;font:600 13px ${font}">${x}</span>`).join('');
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${subject}</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>@media(max-width:620px){.wrap{width:100%!important}.px{padding-left:20px!important;padding-right:20px!important}.h1{font-size:28px!important}}</style>
</head><body style="margin:0;padding:0;background:#F6EEEA">
<div style="display:none;max-height:0;overflow:hidden">${K.pre}</div>
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F6EEEA"><tr><td align="center" style="padding:28px 10px">
<table class="wrap" width="620" cellpadding="0" cellspacing="0" style="width:620px;background:#fff;border-radius:20px;overflow:hidden">
<tr><td class="px" style="background:${B.orange};padding:30px 40px 40px">
 <table cellpadding="0" cellspacing="0"><tr><td><img src="${A}/rundzee-icon.png" width="46" alt="" style="display:block;border:0"></td>
  <td style="padding-left:12px;font:800 28px ${font};color:#fff;letter-spacing:3px">RUNDZEE</td></tr></table>
 <div style="font:700 12px ${font};color:#fff;opacity:.85;letter-spacing:2px;text-transform:uppercase;margin-top:34px">${K.kicker}</div>
 <h1 class="h1" style="font:800 34px/1.15 ${font};color:#fff;margin:10px 0 14px">${K.h1}</h1>
 <div style="margin:0 0 24px">${chips}</div>
 ${btn(signup, K.cta, '#fff', B.orange)}
</td></tr>
${r === 'usa' ? '' /* US: no photos until Al sends his own Kent/Tukwila photos */ : `<tr><td style="padding:0;line-height:0"><img src="${A}/people-${r}-${kind}.jpg" width="620" alt="Happy Rundzee ${kind} with a customer" style="display:block;width:100%;height:auto;border:0"></td></tr>`}
<tr><td class="px" align="center" style="padding:14px 40px 0;font:600 13px ${font};color:${B.gray};font-style:italic">${K.tagline}</td></tr>
<tr><td class="px" style="padding:0 40px"><table width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid ${B.line}"><tr>${perks}</tr></table></td></tr>
<tr><td class="px" style="padding:30px 40px 6px;font-family:${font}">
 <p style="font-size:16px;line-height:1.65;color:${B.ink};margin:0 0 12px">${S.hi}</p>
 <p style="font-size:16px;line-height:1.65;color:${B.ink};margin:0">${K.intro(R.area, vehicle)}</p>
</td></tr>
<tr><td class="px" style="padding:28px 34px 8px">
 <div style="font:800 20px ${font};color:${B.ink};padding:0 6px 14px">${S.appTitle}</div>
 <table width="100%" cellpadding="0" cellspacing="0"><tr>${screens(kind, r, S, M, R.cur, R.cities[0], lang)}</tr></table>
</td></tr>
<tr><td class="px" style="padding:30px 40px 6px">${extra}</td></tr>
<tr><td class="px" style="padding:30px 40px 6px">
 <div style="font:800 20px ${font};color:${B.ink};margin-bottom:18px">${S.stepsTitle}</div>
 <table width="100%" cellpadding="0" cellspacing="0">${K.steps(payout).map((x, k) => step(k + 1, x[0], x[1])).join('')}</table>
</td></tr>
<tr><td class="px" style="padding:10px 40px 34px"><table width="100%" cellpadding="0" cellspacing="0" style="background:${B.ink};border-radius:16px"><tr><td align="center" style="padding:26px 16px">
 <img src="${A}/rundzee-icon.png" width="52" alt="" style="display:block;margin:0 auto 12px;border-radius:12px">
 <div style="font:800 19px ${font};color:#fff;margin-bottom:16px">${S.dl}</div>
 ${dlButtons(APPS[kind], B, btn)}
</td></tr></table></td></tr>
<tr><td class="px" style="background:${B.peach};padding:30px 40px;font-family:${font}">
 <div style="font:700 12px ${font};color:${B.orange};letter-spacing:2px;text-transform:uppercase">${S.mission}</div>
 <p style="font-size:16px;line-height:1.6;color:${B.ink};margin:6px 0 18px;font-weight:600">${R.mission || EN_MISSION}</p>
 <div style="font:700 12px ${font};color:${B.orange};letter-spacing:2px;text-transform:uppercase">${S.vision}</div>
 <p style="font-size:16px;line-height:1.6;color:${B.ink};margin:6px 0 0;font-weight:600">${R.vision}</p>
</td></tr>
<tr><td class="px" style="padding:28px 40px;font-family:${font}">
 <p style="font-size:15px;line-height:1.6;color:${B.ink};margin:0 0 14px">${S.help(C.SUPPORT_EMAIL)}</p>
 <p style="font-size:15px;color:${B.ink};margin:0">${S.bye}<br><b>${S.team}</b></p>
</td></tr>
<tr><td class="px" style="background:${B.orange};padding:20px 40px;font:500 11px/1.6 ${font};color:#fff">
 ${S.why(R.area)} ${R.address}<br><a href="${C.UNSUBSCRIBE}" style="color:#fff;font-weight:700">${S.unsub[0]}</a> ${S.unsub[1]}
</td></tr>
</table></td></tr></table></body></html>`;
  return { subject, html };
}

const LANGS = { usa: ['en'], ph: ['en', 'tl', 'ceb'] };
const NAME = { en: 'English', tl: 'Tagalog', ceb: 'Bisaya' };
const out = [];
for (const r of ['usa', 'ph']) for (const lang of LANGS[r]) for (const kind of ['rider', 'provider']) {
  const { subject, html } = email(r, kind, lang);
  const file = `email-${r}-${kind}${lang === 'en' ? '' : '-' + lang}.html`;
  // US wording rule: say "driver", never "rider" (Rundzee US is a platform only).
  const out_html = r === 'usa' ? html.replace(/\bRide with\b/g, 'Drive with').replace(/\brider(s?)\b/g, 'driver$1').replace(/\bRider(s?)\b/g, 'Driver$1').replace(/\bRIDER(S?)\b/g, 'DRIVER$1').replace(/Your ride\./g, 'Your car.') : html;
  // US driver launch area is Kent & Tukwila only (Seattle has its own driver pay law; not served yet).
  let fin = out_html;
  if (r === 'usa' && kind === 'rider') {
    fin = fin.replace(/<span[^>]*>(Auburn|Kent|Redmond|\+ 50-mile radius)<\/span>/g, '')
      .replace(/>Seattle</, '>Kent<').replace(/>Tacoma</, '>Tukwila<')
      .replace(/Greater Seattle/g, 'Kent & Tukwila').replace(/in Seattle/g, 'in Kent & Tukwila');
    if (/Seattle|Tacoma|Redmond/.test(fin)) throw new Error('US driver email still names Seattle-area cities');
  }
  fs.writeFileSync(file, fin);
  out.push(`| ${REGIONS[r].cities.join(', ')} | ${NAME[lang]} | ${kind} | ${subject} | ${file} |`);
}
fs.writeFileSync('campaigns-partners.md', `# Rundzee rider & provider campaigns\n\n| Cities | Language | Type | Subject | File |\n|---|---|---|---|---|\n${out.join('\n')}\n`);
console.log(out.join('\n'));
