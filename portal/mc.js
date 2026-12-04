// Multi currency payout screens of the Super Business Portal, desktop and mobile, built from the Business Portal Refresh Figma file (Settings: Multi currency payout and Add currency). The Figma example adds AUD; this adds EUR, to match the live page
(() => {
const LOGO = '<img class="logo" src="portal/wordmark-navy.svg" alt="super.">';
const NAV = [['House','Home',147],['Wallet','Transactions',187],['HandCoins','Take a payment',227],['Users','Customers',267],['Arrows','Balances',307],['Chart','Reporting',347],['Gift','Cash rewards',387],['Megaphone','Advertising',427],
 ['Link','Create payment link',523],['Store','Brand settings',563],['Exports','All exports',603],['Detective','Fraud control',643],['UserList','Manage users',683],['Gear','Settings',749,1],['Wrench','Developers',789]];
const side = () => `<div class="side">${LOGO}<span class="panel">${ic('Panel', 16)}</span>
  <div class="acct"><div class="ava">JS</div><div><div class="nm">John Smith</div><div class="sub">All brands</div></div>${ic('CaretDown', 12)}</div>
  ${NAV.map(n => `<div class="nav${n[3] ? ' on' : ''}" style="top:${n[2] - 12}px">${ic(n[0], 24)}<span>${n[1]}</span></div>`).join('')}
  <div class="ql">Quick links</div></div>
 <div class="top"><span class="st"><i class="dot"></i>All systems operational</span>${ic('Theme', 24)}<span class="bell">${ic('Bell', 24)}</span></div>`;
const flag = c => `<img class="flag" src="portal/flag-${c}.${c === 'eu' ? 'svg' : 'png'}" alt="">`;
const active = `<span class="badge paid">${ic('CheckCircle', 12)}Active</span>`;
const pending = `<span class="badge unpaid">${ic('Clock', 12)}Pending</span>`;
// currency, flag, primary, settlement, payout account, status
const ACCTS = [['GBP','gb',1,'GBP','*****678',1],['USD','us',0,'USD','*****543',1]];
// The live Multi-currency page offers free payouts in GBP, EUR and USD, so the demo adds EUR
const NEW = ['EUR','eu',0,'EUR','*****109',0];
const drow = (a, id) => `<div class="mrow"${id ? ` id="${id}"` : ''}><div class="m1">${flag(a[1])}${a[0]}${a[2] ? '<span class="prim">primary</span>' : ''}</div><div class="m2">${a[3]}</div><div class="m3">${a[4]}</div><div class="m4">${a[5] ? active : pending}</div><div class="m5">${ic('Dots', 24)}</div></div>`;
const deskPage = () => `<div class="pt pd mc">${side()}
 <div class="main">
  <div class="sb pur" style="position:absolute;top:55px;display:flex;align-items:center;gap:4px">${ic('ChevLeft', 16)}Back to settings</div>
  <div class="h1" style="position:absolute;top:92px">Multi-currency payout</div>
  <div style="position:absolute;top:140px">Charge in USD, EUR and more, and get paid the way you want it.</div>
  <div class="mhead"><div class="m1">Currency</div><div class="m2">Settlement</div><div class="m3">Payout account</div><div class="m4">Status</div></div>
  <div style="position:absolute;top:250px;width:784px"><div id="crows">${ACCTS.map(a => drow(a)).join('')}</div>
   <div class="sb pur addcur" id="addCur">${ic('Plus', 16)}Add new currency</div></div>
  <img class="bank" src="portal/mc-bank.png" alt="">
 </div>
</div>`;
const newRow = () => drow(NEW, 'newcur');

// The Add currency form, drawn from its state, so each step of the demo is one change
const CURS = ['EUR', 'AUD', 'CAD', 'JPY'], CTYS = ['Ireland', 'France', 'Germany', 'Netherlands'];
const sel = (id, label, open, opts, ph) => `<span class="dd msel" id="${id}"><span class="sel op">${label ? label : `<span style="color:var(--ph);font-weight:400">${ph}</span>`}${ic('CaretDown', 12)}</span>${open ? `<span class="opts op"><span class="hdr">${label || ph}${ic('CaretUp', 12)}</span>${opts.map((o, i) => `<span class="o" data-o="${i}">${o}</span>`).join('')}</span>` : ''}</span>`;
const radio = (on, t, id) => `<span class="rad${on ? ' on' : ''}" id="${id}"><i></i>${t}</span>`;
const field = (id, label, v, car) => `<div class="lbl">${label}</div><div class="in" id="${id}"${car ? ' style="border-color:var(--navy)"' : ''}><span class="grow">${v || (car ? '' : '<span class="ph">Placeholder...</span>')}${car ? '<i class="caret" style="display:inline-block;vertical-align:-3px;margin-left:1px"></i>' : ''}</span></div>`;
const form = s => `<div class="lbl">Name on account</div><div class="nmv">Hotdog Party Ltd</div>
 <div class="two"><div><div class="lbl">Select currency *</div>${sel('curSel', s.cur, s.curOpen, CURS, 'Choose...')}</div><div><div class="lbl">Bank country *</div>${sel('ctySel', s.cty, s.ctyOpen, CTYS, 'Choose...')}</div></div>
 ${s.cur ? `<div class="lbl" style="margin-top:16px">Receive payout in *</div><div class="rads">${radio(s.pay === 'EUR', 'EUR', 'rAud')}${radio(s.pay === 'GBP', 'GBP <span class="prim">primary</span>', 'rGbp')}</div>
 ${s.pay ? `<div class="hint" style="margin:8px 0 0">EUR sales are paid out in EUR, with no conversion, to a EUR bank account you add below.</div>
 <div class="acc">${field('fBsb', 'BIC *', s.bsb, s.car === 'bsb')}${field('fAcc', 'IBAN *', s.acc, s.car === 'acc')}
 <div class="h3" style="margin-top:24px">Upload document</div><div class="hint" style="margin-top:4px">Please upload a bank statement within the last 3 months.</div>
 <div class="drop" id="drop">${ic('Exports', 20)}<span>Drag and drop a file here or <b class="pur">browse</b></span><span class="hint">PDF, JPG, JPEG or PNG</span></div>
 ${s.file ? `<div class="file">${ic('FileText', 20)}<div><b>Bank statement</b><span>Successfully uploaded • 1.2MB</span></div>${ic('CheckCircle', 16)}</div>` : ''}</div>` : ''}` : ''}`;
const ready = s => s.cur && s.cty && s.pay && s.bsb.length > 6 && s.acc.length > 7 && s.file;
const deskFly = () => `<div class="pt pw" id="pw">
 <div class="hd" style="height:56px"><div class="tt">${ic('Wallet', 24)}Add currency</div><span class="x">${ic('X', 16)}</span></div>
 <div class="bd" style="top:56px;padding-top:32px"><div id="mcScroll" class="mscr">
  <div class="h3">Add a new currency</div>
  <div class="body" style="margin-top:8px;max-width:950px">Charge customers in another currency. Add a bank account in that currency to get paid in it, or we’ll convert payments to GBP and pay them into your current account.</div>
  <div class="mccard" id="mcf"></div></div>
  <img class="globe" src="portal/mc-globe.png" alt=""></div>
 <div class="ft"><div class="btn dis" id="dConfirm" style="width:115px">Confirm</div></div>
</div>`;

// Mobile: the same page as cards, and the form as a full-screen sheet
const mcard = (a, id) => `<div class="mcard"${id ? ` id="${id}"` : ''}><div class="top">${flag(a[1])}${a[0]}${a[2] ? '<span class="prim">primary</span>' : ''}${a[5] ? active : pending}</div>
 <div class="kv"><b>Settlement</b><span>${a[3]}</span><b>Payout account</b><span>${a[4]}</span></div></div>`;
const mobList = () => `<div class="pt pm mc">
 <div class="bar">${ic('Menu', 24)}${LOGO}<div class="r"><span class="st"><i class="dot"></i>Status</span>${ic('Theme', 24)}<span class="bell">${ic('Bell', 24)}</span></div></div>
 <div class="head" style="padding-top:24px"><div class="sb pur" style="display:flex;align-items:center;gap:4px">${ic('ChevLeft', 16)}Back to settings</div>
  <div class="h1" style="margin-top:20px">Multi-currency payout</div><p>Charge in USD, EUR and more, and get paid the way you want it.</p></div>
 <div id="mcards" style="padding:8px 16px 0">${ACCTS.map(a => mcard(a)).join('')}</div>
 <div class="sb pur addcur" id="mAddCur" style="position:static;margin:4px 16px 0;justify-content:flex-start">${ic('Plus', 16)}Add new currency</div>
</div>`;
const mNew = () => mcard(NEW, 'newcur');
const mobFly = () => `<div class="pt ps white" id="mfly"><div class="hd"><div class="tt">${ic('Wallet', 24)}Add currency</div><span class="x">${ic('X', 24)}</span></div>
 <div class="bd"><div id="mcScroll" class="mscr"><div class="h3">Add a new currency</div>
  <div class="body" style="margin-top:8px">Charge customers in another currency. Add a bank account in that currency to get paid in it, or we’ll convert payments to GBP and pay them into your current account.</div>
  <div class="mccard" id="mcf"></div></div></div>
 <div class="ft"><div class="btn dis" id="mConfirm">Confirm</div></div></div>`;

window.MC = { deskPage, newRow, deskFly, form, ready, mobList, mNew, mobFly };
})();
