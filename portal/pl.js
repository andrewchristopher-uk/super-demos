// Payment Links screens of the Super Business Portal, desktop and mobile, built from the Business Portal Refresh Figma file
(() => {
const A = n => `<img class="av" src="portal/av-${n}.png" alt="">`;
const BADGE = { paid: ['paid', 'Check', 'Paid'], unpaid: ['unpaid', 'Clock', 'Unpaid'], expired: ['expired', 'LinkBreak', 'Expired'] };
const badge = s => `<span class="badge ${BADGE[s][0]}">${ic(BADGE[s][1], 12)}${BADGE[s][2]}</span>`;
const LOGO = '<img class="logo" src="portal/wordmark-navy.svg" alt="super.">';
// brand, created, reference, transaction ID, amount, expiry, status
const ROWS = [
 ['burger','12:45','Burger Order 80s Party Bristol refund','QWE78R6T12YUI4N9OP','£12.75','28/12/26','paid'],
 ['hotdog','Yesterday, 13:24','Hot Dog Order Wedding Jane Campbell','','£2,999.99','','unpaid'],
 ['burger','12 Nov, 14:34','Burger Party Lisa Steff','CRV23B7X11JMH5Z2FH','£1,234.56','28/11/26','paid'],
 ['taco','9 Nov, 11:22','Taco order for Ben Appleseed','','£2,500.00','28/11/26','expired'],
 ['hotdog','8 Nov, 16:53','Hot dog order for Wedding','','£1,750.50','08/12/26','unpaid'],
 ['burger','7 Nov, 09:01','Burger order for Claire Jones','','£3,000.00','07/12/26','unpaid'],
 ['taco','6 Nov, 18:47','Taco order for Wedding','RTV99N5X22KMH4Z4GH','£2,250.75','','paid'],
 ['hotdog','5 Nov, 07:39','Hot Dog order James Isaac','WEV44F8X55AMH7Z7KL','£4,500.00','','paid'],
 ['burger','4 Nov, 14:15','Burger order for Birthday Party Ben Smith','GHV11H3X99PMH2Z2MN','£1,800.25','19/11/26','paid'],
 ['taco','3 Nov, 20:28','Taco order for Wedding London','WHV55D6X77QMH8Z8OP','£5,200.00','','paid'],
 ['taco','2 Nov, 08:55','Taco order for Mexican Night Old Fire Station','GYV33A4X66RMH1Z1QR','£2,100.99','05/11/26','paid'],
 ['hotdog','1 Nov, 19:10','Hot Dog order Flamingo Club November','MFV66G1X33SMH6Z6ST','£3,700.00','','paid'],
 ['hotdog','31 Oct, 10:05','Hot Dog for Wedding','EGV22C9X44TMH9Z9UV','£1,950.50','15/11/26','paid'],
 ['taco','30 Oct, 15:42','Taco order for Wedding','KJV88E5X11UMH5Z5WX','£2,850.00','15/11/26','paid'],
 ['burger','29 Oct, 21:18','Burger order for Wedding','RTV77B2X55VMH7Z7YZ','£4,150.75','15/11/26','paid'],
 ['taco','28 Oct, 06:30','Taco order for Wedding','YUV99L7X22WMH4Z4AB','£5,550.00','15/11/26','paid'],
 ['burger','27 Oct, 17:59','Burger order for Wedding','TUV44K3X99XMH2Z2CD','£3,350.25','15/11/26','paid'],
 ['taco','26 Oct, 03:27','Taco order for Wedding','GHV11N8X77YMH8Z8EF','£1,650.00','','paid'],
 ['hotdog','25 Oct, 12:00','Hot Dog order Flamingo Club October','','£2,450.99','01/11/26','expired'],
 ['hotdog','24 Oct, 23:45','Hot Dog order Joel and Mike Wedding','XDV55J4X66ZMH1Z1GH','£3,950.00','30/10/26','paid'],
 ['taco','23 Oct, 04:51','Taco order for Mexican Night Old Fire Station','SGV33F9X33AMH6Z6IJ','£1,350.50','','paid'],
 ['taco','22 Oct, 13:08','Taco order for Wedding Soho House','DGV66D1X44BMH9Z9KL','£9,956.99','','paid'],
 ['hotdog','21 Oct, 22:22','Hot Dog order for party Liverpool','VBV22A6X11CMH5Z5MN','£2,750.00','28/10/26','paid'],
 ['burger','20 Oct, 02:02','Burger order for festival Reading','CBV88G2X55DMH7Z7OP','£4,250.75','25/10/26','paid'],
 ['burger','19 Oct, 11:11','Burger order for fair Paddington','VBV77L5X99EMH2Z2QR','£5,150.00','26/10/26','paid']
];
// What the page shows: Payment links by default, or another Take a payment tab set with PL.use()
const M = { tab: 0, title: 'Payment links', desc: 'Create and manage payment links. Generate new ones and view everything you’ve already set up.', btnIcon: 'LinkSimple', btn: 'Create a payment link', mBtnIcon: 'HandCoins', mBtn: 'Create payment link',
 rows: ROWS, newRow: ['hotdog','18:45','Hot Dogs Manchester Party','','£2,450.99','30/12/26','unpaid'], newId: 'HMP42K7X18NMH3Z6QT',
 icon: 'HandCoins', flyTitle: 'Create payment link', steps: ['Set up payment link', 'Order details', 'Address', 'Additional options'], setupT: 'Set up your payment link', setupD: 'This payment link can be edited until it\'s paid, expired or deleted.', mSetupD: 'Once created, this payment link will be locked until it\'s paid, expired or cancelled.',
 art: 'portal/link-art.png', last: 'Create payment link', take: null };
const use = o => Object.assign(M, o);
const DASH_ID = '------------------', DASH_D = '--------';

// ---------- desktop ----------
const NAV = [['House','Home',147],['Wallet','Transactions',187],['HandCoins','Take a payment',227,1],['Users','Customers',267],['Arrows','Balances',307],['Chart','Reporting',347],['Gift','Cash rewards',387],['Megaphone','Advertising',427],
 ['Link','Create payment link',523],['Store','Brand settings',563],['Exports','All exports',603],['Detective','Fraud control',643],['UserList','Manage users',683],['Gear','Settings',749],['Wrench','Developers',789]];
const row = (r, id) => `<div class="tr"${id ? ` id="${id}"` : ''}><div class="c c1">${A(r[0])}</div><div class="c c2">${r[1]}</div><div class="c c3">${r[2]}</div><div class="c c4 mono">${r[3] || DASH_ID}</div><div class="c c5">${r[4]}</div><div class="c c6">${r[5] || DASH_D}</div><div class="c c7">${badge(r[6])}</div><div class="c c8">${ic('Dots', 24)}</div></div>`;
const th = (t, w, sorted) => `<div class="c ${w}"><span${sorted ? ' class="sorted c"' : ''} style="display:flex;align-items:center;gap:${sorted ? 12 : 4}px">${t}${ic('Sort', 12)}</span></div>`;
const deskPage = () => `<div class="pt pd">
 <div class="side">${LOGO}<span class="panel">${ic('Panel', 16)}</span>
  <div class="acct"><div class="ava">JS</div><div><div class="nm">John Smith</div><div class="sub">All brands</div></div>${ic('CaretDown', 12)}</div>
  ${NAV.map(n => `<div class="nav${n[3] ? ' on' : ''}" style="top:${n[2] - 12}px">${ic(n[0], 24)}<span>${n[1]}</span></div>`).join('')}
  <div class="ql">Quick links</div></div>
 <div class="top"><span class="st"><i class="dot"></i>All systems operational</span>${ic('Theme', 24)}<span class="bell">${ic('Bell', 24)}</span></div>
 <div class="main">
  <div class="h1" style="position:absolute;top:72px">Take a payment</div>
  <div class="tabs"><div${M.tab ? '' : ' class="on"'}>Payment links</div><div${M.tab ? ' class="on"' : ''}>Over the phone</div></div>
  <div class="h2" style="position:absolute;top:208px">${M.title}</div>
  <div style="position:absolute;top:248px">${M.desc}</div>
  <div class="btn dark newbtn" style="width:auto;left:auto;right:0">${ic(M.btnIcon, 16)}${M.btn}</div>
  <div class="filters"><div class="in" style="width:200px">${ic('Search', 16)}<span class="ph">Search...</span></div><div class="in" style="width:200px"><span class="grow">All dates</span>${ic('CaretDown', 12)}</div><div class="in" style="width:200px"><span class="grow">All brands</span>${ic('CaretDown', 12)}</div></div>
  <div class="thead"><div class="c c1">Brand</div>${th('Date created', 'c2', 1)}${th('Your reference', 'c3')}${th('Transaction ID', 'c4')}${th('Amount', 'c5')}${th('Expiry date', 'c6')}${th('Status', 'c7')}</div>
  <div class="rows" id="rows">${M.rows.map(r => row(r)).join('')}</div>
  <div class="more" style="top:1836px">${ic('Refresh', 16)}Load more</div>
 </div>
 <div class="help">${ic('Question', 24)}</div>
</div>`;
// The new payment link, unpaid, then paid
const newRow = () => row(M.newRow, 'newrow');
const paid = el => { el.querySelector('.c4').textContent = M.newId; el.querySelector('.c7').innerHTML = badge('paid'); };

const stepper = k => `<div class="steps">${M.steps.map((n, i) => `${i ? `<span class="ar${i <= k ? ' on' : ''}">${ic('ArrowRight', 16)}</span>` : ''}<span class="s${i < k ? ' done' : i === k ? ' on' : ''}"><i></i>${n}</span>`).join('')}</div>`;
const inp = (id, ph, val, extra) => `<div class="in" id="${id}">${extra || ''}<span class="grow">${val ? val : `<span class="ph">${ph}</span>`}</span></div>`;
const sel = (id, ph) => `<div class="in" id="${id}"><span class="grow" style="display:flex;align-items:center;gap:8px"><span class="ph">${ph}</span></span>${ic('CaretDown', 12)}</div>`;
const date = (id, ph) => `<div class="in" id="${id}"><span class="grow"><span class="ph">${ph}</span></span>${ic('Calendar', 16)}</div>`;
const fld = (l, body, w) => `<div class="field"${w ? ` style="width:${w}px"` : ''}><div class="lbl">${l}</div>${body}</div>`;
// The flyout's four panes, each with its own footer
const ART = () => `<img src="${M.art}" alt="" style="position:absolute;left:684px;top:112px;width:196px">`;
const deskFly = () => `<div class="pt pw" id="pw">
 <div class="hd"><div class="tt">${ic(M.icon, 24)}${M.flyTitle}</div><span class="x">${ic('X', 16)}</span><div id="stp">${stepper(0)}</div></div>
 <div class="pane on" data-p="0"><div class="bd">
  <div class="ttl"><div class="h3">${M.setupT}</div><div class="body">${M.setupD}</div></div>
  <div class="card" style="width:584px;display:flex;flex-direction:column;gap:16px">
   ${fld('Your reference (optional)', inp('dRef', 'Your reference...') + '<div class="hint">This could be an invoice number or a reference. Your customer won\'t see this.</div>')}
   <div style="display:flex;gap:16px">${fld('Brand *', sel('dBrand', 'Choose...'), 260)}${fld('Expiry date (optional)', date('dExp', 'Choose...'), 260)}</div>
   ${fld('Amount *', inp('dAmt', '0.00', '', '<span>£</span>'))}
  </div>${ART()}
  <div class="menu" id="dBrands" style="position:absolute;left:56px;top:${28 + 24 + 21 + 8 + 21 + 24 + 24 + 16 + 24 + 8 + 44 + 8 + 16 + 16 + 24 + 8}px;width:260px;opacity:0;transition:opacity .2s">
   ${[['hotdog','Hotdog Party'],['burger','Burger City'],['taco','Taco Loco']].map(b => `<div class="mi" style="height:48px">${A(b[0])}${b[1]}</div>`).join('')}</div>
 </div><div class="ft"><div class="btn dis" id="dNext0">Next - Order details${ic('ArrowRight', 16)}</div></div></div>
 <div class="pane" data-p="1"><div class="bd">
  <div class="ttl"><div class="h3">Order details</div><div class="body">Add the item/s that best describe this transaction and provide the relevant booking or product details.</div></div>
  <div style="display:flex;gap:8px">${[['Car','Car rental'],['Plane','Flight'],['Bed','Hotel'],['Package','Product']].map(c => `<span class="chipb">${ic(c[0], 12)}${c[1]}${ic('Plus', 14)}</span>`).join('')}</div>
  <div class="item" id="dProd" style="margin-top:24px;opacity:0;transition:opacity .25s">${ic('Package', 24)}<span class="n">Product</span><span class="act">${ic('Trash', 16)}Remove</span><span class="act" style="margin-left:16px">${ic('Pencil', 16)}Edit</span></div>
 </div><div class="ft"><div class="btn line">${ic('ArrowLeft', 16)}Previous - ${M.steps[0]}</div><div class="btn dis" id="dNext1">Next - Address${ic('ArrowRight', 16)}</div></div></div>
 <div class="pane" data-p="2"><div class="bd">
  <div class="ttl"><div class="h3">Customer address</div><div class="body">Enter your customer’s shipping and billing addresses.</div></div>
  <div style="display:flex;gap:16px">
   <div class="card" style="width:484px;display:flex;flex-direction:column;gap:14px"><div class="sb" style="color:var(--ink)">Shipping address</div><div class="sb pur" style="display:flex;align-items:center;gap:4px">${ic('ChevLeft', 16)}Back to address search</div>
    ${fld('First name (optional)', inp('', '', 'John'))}${fld('Last name (optional)', inp('', '', 'Smith'))}${fld('Address line 1 *', inp('', '', '73 North Bridge Street'))}${fld('Address line 2 (optional)', inp('', 'Address line 2...'))}${fld('Town *', inp('', '', 'Hawick'))}</div>
   <div class="card" style="width:484px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;justify-content:space-between"><span class="sb" style="color:var(--ink)">Billing address</span><span style="display:flex;align-items:center;gap:8px;font-size:12px"><i style="width:16px;height:16px;border-radius:3px;box-shadow:inset 0 0 0 1.5px var(--navy);display:flex;align-items:center;justify-content:center">${ic('Check', 12)}</i>Same as shipping address</span></div>
    ${['First name (optional)|John', 'Last name (optional)|Smith', 'Address line 1 *|73 North Bridge Street', 'Address line 2 (optional)|', 'Town *|Hawick'].map(s => { const [l, v] = s.split('|'); return `<div class="field"><div class="lbl" style="color:var(--ph)">${l}</div><div class="in off">${v || 'Address line 2...'}</div></div>`; }).join('')}</div>
  </div>
 </div><div class="ft"><div class="btn line">${ic('ArrowLeft', 16)}Previous - Order details</div><div class="btn dark">Next - Additional options${ic('ArrowRight', 16)}</div></div></div>
 <div class="pane" data-p="3"><div class="bd">
  <div class="h3" style="margin-bottom:20px">Additional options (optional)</div>
  <div class="ttl" style="margin-bottom:16px"><div class="sb" style="color:var(--ink)">Custom fields</div><div class="body">Add custom fields to store additional information with this payment link. Up to 10 fields are allowed.</div></div>
  <div class="card" style="padding:24px 24px 24px 32px"><div style="display:flex;gap:16px;align-items:flex-start"><span class="sb" style="margin-top:34px;width:16px">1</span>
   ${fld('Field name *', inp('', 'Enter name...') + '<div class="hint">Letters, numbers, underscores, dots only (max 30 chars)</div>', 409)}${fld('Field value *', inp('', 'Enter value...') + '<div class="hint">No line breaks (max 200 chars)</div>', 409)}<span class="pur" style="margin-top:34px">${ic('Trash', 24)}</span></div>
   <div class="btn line" style="width:178px;margin:16px 0 0 32px">${ic('PlusCircle', 16)}Add custom field</div></div>
  <div class="ttl" style="margin:28px 0 16px"><div class="sb" style="color:var(--ink)">Custom URLs</div><div class="body">Control where your customers are sent once they’ve finished with a payment link. Simply add your own URLs for when a payment is successful, cancelled, or fails.</div></div>
  <div class="card">${fld('Success URL (optional)', inp('', 'https://shop.com/success'))}</div>
 </div><div class="ft"><div class="btn line">${ic('ArrowLeft', 16)}Previous - Address</div><div class="btn dark">${M.last}${ic('ArrowRight', 16)}</div></div></div>${M.take ? M.take() : ''}
</div>`;
const deskModal = () => `<div class="pt pw" id="pmod" style="background:#fff">
 <div class="hd" style="height:64px"><div class="tt">${ic('Link', 24)}Payment link details</div><span class="x">${ic('X', 16)}</span></div>
 <div class="bd" style="top:64px;padding-top:16px;display:flex;flex-direction:column;gap:8px">
  <div style="display:flex;gap:8px">
   <div class="tile" style="flex:1;padding:10px 16px"><div class="t">Amount</div><div style="font-weight:600;font-size:32px;line-height:40px;letter-spacing:-.48px">£2,450.99</div></div>
   <div class="tile" style="flex:1"><div class="t">Your reference</div><div class="v">Hot Dogs Manchester Party</div></div>
   <div class="tile" style="flex:1"><div class="t">Expiry date</div><div class="v">30/12/2026</div></div>
   <div class="tile" style="flex:1;display:flex;align-items:center;gap:8px"><img class="av av40" src="portal/av-hotdog-40.png" alt="">Hotdog Party</div></div>
  <div class="tile" style="display:flex;align-items:flex-end;justify-content:space-between"><div><div class="t">Link</div><div class="v">https://link.superpayments.com/id/64892cd</div></div><span class="pur">${ic('Copy', 16)}</span></div>
  <div class="h3" style="color:var(--navy);margin-top:24px">Custom fields</div>
  <div class="tile" style="display:flex;align-items:center;gap:0"><span class="t" style="width:180px">InvoiceNumber</span>HDP-00324345<span class="pur" style="margin-left:8px">${ic('Copy', 16)}</span></div>
  <div class="h3" style="color:var(--navy);margin-top:24px">Custom URLs</div>
  <div class="tile" style="display:grid;grid-template-columns:180px 1fr;row-gap:8px"><span class="t">Success URL</span><span>https://www.hotdogparty.co.uk/woo/postpay</span><span class="t">Failed URL</span><span>https://www.hotdogparty.co.uk/woo/postpayfail</span><span class="t">Cancelled URL</span><span>https://www.hotdogparty.co.uk/contactus</span></div>
  <div class="h3" style="color:var(--navy);margin-top:24px">Product details</div>
  <div class="item">${ic('Package', 24)}<span class="n">Product</span><span class="act">View details${ic('CaretDown', 12)}</span></div>
 </div>
 <div class="ft" style="gap:16px"><div class="btn line">${ic('Pencil', 16)}Edit payment link</div><div class="btn dark" style="padding:0;gap:0"><span style="display:flex;align-items:center;gap:8px;padding:0 16px">${ic('Copy', 16)}Copy payment link</span><span style="width:44px;height:48px;border-left:1px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center">${ic('CaretDown', 12)}</span></div></div>
 <div class="menu" id="dShare" style="position:absolute;right:24px;bottom:68px;width:240px;opacity:0;transition:opacity .2s"><div class="mi">${ic('Envelope', 16)}Send via email</div><div class="mi">${ic('WhatsApp', 16)}Share on WhatsApp</div></div>
</div>`;

// ---------- mobile ----------
const card = (r, id) => `<div class="cd"${id ? ` id="${id}"` : ''}><div class="tm">${r[1]}${ic('Dots', 24)}</div><div class="am">${A(r[0])}${r[4]}<span class="bdg" style="margin-left:auto">${badge(r[6])}</span></div>
 <div class="kv"><b>Your reference:</b><span>${r[2]}</span><b>Transaction ID:</b><span class="mono tid">${r[3] || DASH_ID}</span><b>Expiry date:</b><span>${r[5] || DASH_D}</span></div></div>`;
const mobList = () => `<div class="pt pm">
 <div class="bar">${ic('Menu', 24)}${LOGO}<div class="r"><span class="st"><i class="dot"></i>Status</span>${ic('Theme', 24)}<span class="bell">${ic('Bell', 24)}</span></div></div>
 <div class="head"><div class="h1">${M.title}</div><p>${M.desc}</p>
  <div class="btn dark" id="mNew">${ic(M.mBtnIcon, 16)}${M.mBtn}</div>
  <div class="in" style="height:40px;margin-top:24px">${ic('Search', 16)}<span class="ph">Search...</span></div></div>
 <div class="sortbar"><span>${ic('FunnelSimple', 16)}Sort: Date${ic('ArrowDown', 16)}</span><span>${ic('Funnel', 16)}All filters</span></div>
 <div class="cards" id="mcards">${M.rows.slice(0, 6).map(r => card(r)).join('')}</div>
</div>`;
const mCard = () => card(M.newRow, 'mnew');
const mPaid = el => { el.querySelector('.tid').textContent = M.newId; el.querySelector('.bdg').innerHTML = badge('paid'); };
const sheetHd = (icon, t, step) => `<div class="hd"><div class="tt">${ic(icon, 24)}${t}</div><span class="x">${ic('X', 24)}</span>${step != null ? `<div class="stp" id="mstp">Step ${step + 1} of ${M.steps.length}:<em>${M.steps[step]}</em></div>` : ''}</div>`;
const mobFly = () => `<div class="pt ps" id="mfly">${sheetHd(M.icon, M.flyTitle, 0)}
 <div class="pane on" data-p="0"><div class="bd">
  <div class="ttl"><div class="h3">${M.setupT}</div><div class="body">${M.mSetupD}</div></div>
  <div class="card" style="display:flex;flex-direction:column;gap:16px">
   ${fld('Your reference (optional)', inp('mRef', 'Your reference...') + '<div class="hint">This could be an invoice number or a reference. Your customer won\'t see this.</div>')}
   ${fld('Brand *', sel('mBrand', 'Choose...'))}${fld('Expiry date (optional)', date('mExp', 'Choose...'))}${fld('Amount *', inp('mAmt', '0.00', '', '<span>£</span>'))}</div>
  <div class="menu" id="mBrands" style="position:absolute;left:32px;top:331px;width:311px;opacity:0;transition:opacity .2s">${[['hotdog','Hotdog Party'],['burger','Burger City'],['taco','Taco Loco']].map(b => `<div class="mi" style="height:48px">${A(b[0])}${b[1]}</div>`).join('')}</div>
 </div><div class="ft"><div class="btn dis" id="mNext0">Next${ic('ArrowRight', 16)}</div></div></div>
 <div class="pane" data-p="1"><div class="bd">
  <div class="ttl"><div class="h3">Order details</div><div class="body">Add the item/s that best describe this transaction and provide the relevant booking or product details.</div></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${[['Car','Car rental'],['Plane','Flight'],['Bed','Hotel'],['Package','Product']].map(c => `<span class="chipb">${ic(c[0], 12)}${c[1]}${ic('Plus', 14)}</span>`).join('')}</div>
  <div class="item" id="mProd" style="margin-top:16px;opacity:0;transition:opacity .25s">${ic('Package', 24)}<span class="n">Product</span><span class="act">${ic('Trash', 16)}Remove</span><span class="act" style="margin-left:12px">${ic('Pencil', 16)}Edit</span></div>
 </div><div class="ft"><div class="btn line">${ic('ArrowLeft', 16)}Previous</div><div class="btn dis" id="mNext1">Next${ic('ArrowRight', 16)}</div></div></div>
 <div class="pane" data-p="2"><div class="bd">
  <div class="ttl"><div class="h3">Customer address</div><div class="body">Enter your customer’s shipping and billing addresses.</div></div>
  <div class="card" style="display:flex;flex-direction:column;gap:14px;padding:24px"><div class="sb" style="color:var(--ink)">Shipping address</div><div class="sb pur" style="display:flex;align-items:center;gap:4px">${ic('ChevLeft', 16)}Back to address search</div>
   ${fld('First name (optional)', inp('', '', 'John'))}${fld('Last name (optional)', inp('', '', 'Smith'))}${fld('Address line 1 *', inp('', '', '73 North Bridge Street'))}${fld('Address line 2 (optional)', inp('', 'Address line 2...'))}${fld('Town *', inp('', '', 'Hawick'))}</div>
 </div><div class="ft"><div class="btn line">${ic('ArrowLeft', 16)}Previous</div><div class="btn dark">Next${ic('ArrowRight', 16)}</div></div></div>
 <div class="pane" data-p="3"><div class="bd">
  <div class="h3" style="margin-bottom:12px">Additional options (optional)</div>
  <div class="ttl" style="margin-bottom:16px"><div class="sb" style="color:var(--ink)">Custom fields</div><div class="body">Add custom fields to store additional information with this payment link. Up to 10 fields are allowed.</div></div>
  <div class="card" style="padding-left:16px"><div style="display:flex;gap:16px;align-items:flex-start"><span class="sb" style="margin-top:34px">1</span><div style="flex:1;display:flex;flex-direction:column;gap:16px">
   ${fld('Field name *', inp('', 'Enter name...') + '<div class="hint">Letters, numbers, underscores, dots only (max 30 chars)</div>')}${fld('Field value *', inp('', 'Enter value...') + '<div class="hint">No line breaks (max 200 chars)</div>')}
   <div class="sb pur" style="display:flex;align-items:center;gap:4px">${ic('Trash', 16)}Remove custom field</div></div></div>
   <div class="btn line" style="margin-top:24px">${ic('PlusCircle', 16)}Add custom field</div></div>
 </div><div class="ft"><div class="btn line" style="flex:0 0 126px">${ic('ArrowLeft', 16)}Previous</div><div class="btn dark">${M.last}${ic('ArrowRight', 16)}</div></div></div>${M.mTake ? M.mTake() : ''}
</div>`;
const mobModal = () => `<div class="pt ps white" id="mmod">${sheetHd('Link', 'Payment link details')}
 <div class="bd" style="display:flex;flex-direction:column;gap:8px">
  <div class="tile" style="padding:10px 16px"><div class="t">Amount</div><div style="font-weight:600;font-size:32px;line-height:40px;letter-spacing:-.48px">£2,450.99</div></div>
  <div class="tile"><div class="t">Your reference</div><div class="v">Hot Dogs Manchester Party</div></div>
  <div class="tile"><div class="t">Expiry date</div><div class="v">30/12/2026</div></div>
  <div class="tile" style="display:flex;align-items:center;gap:8px;padding:10px 16px"><img class="av av40" src="portal/av-hotdog-40.png" alt="">Hotdog Party</div>
  <div class="tile" style="display:flex;align-items:flex-end;justify-content:space-between;gap:8px"><div><div class="t">Link</div><div class="v">https://link.superpayments.com/ id/64892cd</div></div><span class="pur">${ic('Copy', 16)}</span></div>
  <div class="h3" style="color:var(--navy);margin-top:16px">Custom fields</div>
  <div class="tile" style="display:flex;align-items:center"><span class="t" style="flex:1">InvoiceNumber</span>HDP-00324345<span class="pur" style="margin-left:8px">${ic('Copy', 16)}</span></div>
  <div class="h3" style="color:var(--navy);margin-top:16px">Custom URLs</div>
 </div>
 <div class="ft"><div class="btn line" style="flex:0 0 131px">${ic('Pencil', 16)}Edit</div><div class="btn dark" style="padding:0;gap:0"><span style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px">${ic('Copy', 16)}Copy</span><span style="width:44px;height:48px;border-left:1px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center">${ic('CaretDown', 12)}</span></div></div>
 <div class="menu" id="mShare" style="position:absolute;right:16px;bottom:66px;width:215px;opacity:0;transition:opacity .2s"><div class="mi">${ic('Envelope', 16)}Send via email</div><div class="mi">${ic('WhatsApp', 16)}Share on WhatsApp</div></div>
</div>`;
const snack = id => `<div class="pt snack" id="${id}">${ic('CheckCircle', 20)}<span class="grow">Payment link copied to clipboard</span>${ic('X', 16)}</div>`;

// Typing into a field, with a caret; then the field holds the value
let typing = null;
const type = (box, text, ms) => { clearTimeout(typing); const g = box.querySelector('.grow'); let i = 0; const t = () => { g.innerHTML = text.slice(0, i) + '<i class="caret" style="display:inline-block;vertical-align:-3px;margin-left:1px"></i>'; if (i++ < text.length) typing = setTimeout(t, ms); else typing = setTimeout(() => { g.textContent = text; }, 400); }; t(); };
const setVal = (box, html) => { clearTimeout(typing); box.querySelector('.grow').innerHTML = html; };
const brandVal = () => `<span style="display:flex;align-items:center;gap:8px">${A('hotdog')}Hotdog Party</span>`;
window.PL = { use, M, A, badge, inp, fld, deskPage, newRow, paid, deskFly, deskModal, mobList, mCard, mPaid, mobFly, mobModal, snack, stepper, get STEP_NAMES() { return M.steps; }, type, setVal, brandVal, stopTyping: () => clearTimeout(typing) };
})();
