// Fraud control screens of the Super Business Portal, desktop and mobile, built from the Business Portal Refresh Figma file
(() => {
const A = n => `<img class="av" src="portal/av-${n}.png" alt="">`;
const LOGO = '<img class="logo" src="portal/wordmark-navy.svg" alt="super.">';
const NAV = [['House','Home',147],['Wallet','Transactions',187],['HandCoins','Take a payment',227],['Users','Customers',267],['Arrows','Balances',307],['Chart','Reporting',347],['Gift','Cash rewards',387],['Megaphone','Advertising',427],
 ['Link','Create payment link',523],['Store','Brand settings',563],['Exports','All exports',603],['Detective','Fraud control',643,1],['UserList','Manage users',683],['Gear','Settings',749],['Wrench','Developers',789]];
const side = () => `<div class="side">${LOGO}<span class="panel">${ic('Panel', 16)}</span>
  <div class="acct"><div class="ava">JS</div><div><div class="nm">John Smith</div><div class="sub">All brands</div></div>${ic('CaretDown', 12)}</div>
  ${NAV.map(n => `<div class="nav${n[3] ? ' on' : ''}" style="top:${n[2] - 12}px">${ic(n[0], 24)}<span>${n[1]}</span></div>`).join('')}
  <div class="ql">Quick links</div></div>
 <div class="top"><span class="st"><i class="dot"></i>All systems operational</span>${ic('Theme', 24)}<span class="bell">${ic('Bell', 24)}</span></div>`;
const en = `<span class="badge en">${ic('CheckCircle', 12)}Enabled</span>`;
const free = `<span class="badge paid">${ic('CheckCircle', 12)}Free</span>`;
// type, action, rule name, traffic
const RULES = [['Custom rule','Block','High value Mastercard','1%'],['Custom rule','Block','High value Amex and Visa','8%'],['Base rule','Require 3DS','Require 3DS above','80%'],['Base rule','Block','Strict 3DS','0%'],
 ['Base rule','Block','Corporate cards','4%'],['Base rule','Block','International cards','2%'],['Base rule','Block','Foreign and prepay','1%'],['Base rule','Block','Blacklisted cards','2%']];
const NEW = ['Custom rule','Block','Fraudulent IP addresses','1%'];
const rrow = (r, id) => `<div class="rrow"${id ? ` id="${id}"` : ''}><div class="r1">${ic(r[0] === 'Base rule' ? 'Lock' : 'Detective', r[0] === 'Base rule' ? 16 : 20)}${r[0]}</div><div class="r2">${free}</div><div class="r3"><span class="pill act">${r[1]}</span></div>
 <div class="r4">${r[2]}<span class="vr">${ic('FileText', 16)}View rule</span></div><div class="r5">${r[3]}</div><div class="r6">${en}</div><div class="r7">${r[0] === 'Custom rule' ? ic('Dots', 24) : ''}</div></div>`;
const deskPage = () => `<div class="pt pd">${side()}
 <div class="main">
  <div class="sb pur" style="position:absolute;top:55px;display:flex;align-items:center;gap:4px">${ic('ChevLeft', 16)}Back to settings</div>
  <div class="h1" style="position:absolute;top:92px">Fraud control</div>
  <div style="position:absolute;top:140px">Set up rules or check flagged transactions to tackle fraudulent transactions.</div>
  <div style="position:absolute;top:178px;width:1184px;height:92px;background:var(--grey);border-radius:16px;padding:16px">
   <div style="display:flex;align-items:center;gap:12px;font-weight:600;font-size:16px">${ic('Detective', 24)}Subscribed to Fraud Control +</div>
   <div class="sb pur" style="display:flex;align-items:center;gap:4px;margin:14px 0 0 37px">${ic('News', 16)}Manage subscription</div></div>
  <div class="ftab"><div class="on">Rules</div><div>Reviews</div><div>Blocked</div><div>Lists</div></div>
  <div class="h2" style="position:absolute;top:375px">Rules</div>
  <div class="btn dark" id="addRule" style="position:absolute;left:1033px;top:367px;width:151px">${ic('FileCode', 16)}Add new rule</div>
  <div class="thead" style="top:447px;display:flex;gap:0"><div style="width:290px;padding-left:16px">Type</div><div style="width:192px">Action</div><div style="width:401px">Rule name</div><div style="width:154px">Traffic allocation</div><div>Status</div></div>
  <div class="rrows" id="rrows" style="position:absolute;top:503px;width:1184px">${RULES.map(r => rrow(r)).join('')}</div>
 </div>
 <div class="help">${ic('Question', 24)}</div>
</div>`;
const newRow = () => rrow(NEW, 'newrule');

// The rule builder, drawn from its state, so each step of the demo is one change
const ACTIONS = ['Block payment', 'Allow payment', 'Review payment', 'Require 3DS'];
const ATTRS = ['bank_account_hash', 'bank_institution', 'bank_sortcode'];
const OPS = ['equals', 'is one of', 'is not one of'];
const dd = (kind, id, label, open, opts, extra) => `<span class="dd" id="${id}"><span class="sel ${kind}">${label}${ic('CaretDown', 12)}</span>${open ? `<span class="opts ${kind}"><span class="hdr">${label}${ic('CaretUp', 12)}</span>${extra || ''}${opts.map((o, i) => `<span class="o" data-o="${i}">${o}</span>`).join('')}</span>` : ''}</span>`;
const builder = s => {
  const act = dd('act', 'aSel', s.action || 'Choose an action', s.actionOpen, ACTIONS);
  let cond = '';
  if (s.action) {
    const attrOpts = s.query ? ['ip_address'] : ATTRS;
    const srch = `<span class="srch">${ic('Search', 16)}<span${s.query ? '' : ' style="color:var(--ph)"'}>${s.query || 'Search...'}</span></span>`;
    let chips = dd('attr', 'attrSel', s.attr || 'Choose attribute', s.attrOpen, attrOpts, srch);
    if (s.attr) chips += dd('op', 'opSel', s.op || 'Choose...', s.opOpen, OPS);
    if (s.op) chips += dd('val', 'valSel', s.val || 'Choose a value', s.valOpen, ['IP blacklist', 'IP fraud attack'], '');
    if (s.valOpen) chips = chips.replace('IP fraud attack</span></span>', `IP fraud attack</span><span style="display:block;height:1px;background:#C9BFEF;margin:6px 8px"></span><span class="o sb" style="gap:6px">${ic('PlusCircle', 14)}Enter manually</span><span class="o sb" style="gap:6px">${ic('FunnelSimple', 14)}Add new list</span></span>`);
    cond = `<div style="display:flex;gap:16px;align-items:flex-start"><div class="crow" style="flex:1;min-height:68px">${chips}</div><span class="pur" style="margin-top:20px">${ic('Trash', 24)}</span></div>
     <div class="addc" style="margin-top:8px">Add another condition${ic('CaretDown', 12)}</div>`;
  }
  return `<div class="tile" style="display:flex;align-items:center;gap:20px;padding:20px">${ic('Traffic', 24)}<div><div class="t">Traffic allocation</div><div>This rule will apply to ${s.traffic}% of your transactions.</div></div></div>
   <div class="field" style="margin-top:24px"><div class="lbl">Rule name *</div><div class="in" id="fName"><span class="grow">${s.name ? s.name : '<span class="ph">Rule name...</span>'}</span></div></div>
   <div style="display:flex;align-items:center;gap:16px;margin-top:32px;position:relative;z-index:3">${act}${s.action ? '<span class="sb">if</span>' : ''}</div>
   <div class="cond" style="margin-top:16px;min-height:188px;padding:15px">${cond}</div>`;
};
const deskFly = () => `<div class="pt pw" id="pw">
 <div class="hd" style="height:56px"><div class="tt">${ic('FileCode', 24)}Add new rule</div><span class="x">${ic('X', 16)}</span></div>
 <div class="bd" id="rb" style="top:56px;padding-top:16px"></div>
 <div class="ft"><div class="btn dark" id="testBtn">${ic('Flask', 16)}Test rule</div></div>
</div>`;
const MATCH = [['hotdog','2 Dec 2026, 07:58','CRV64E6X37FMH6Z4FK','7421','£18.50'],['hotdog','30 Nov 2026, 13:34','PLM39H7Q84FJZ2C5VX','1343','£42.99'],['burger','27 Nov 2026, 12:34','ZXCV12B4N56MOP7QWE','1134','£12.75'],
 ['hotdog','24 Nov 2026, 10:43','BNM67V8C34XDF2G1JK','5353','£27.00'],['burger','19 Nov 2026, 07:58','QAZ90X5S12PLK3M8HJ','7591','£35.40'],['hotdog','14 Nov 2026, 10:43','BNM67V8C34XDF2G1JK','5353','£9.99'],['burger','8 Nov 2026, 07:58','QAZ90X5S12PLK3M8HJ','7591','£21.60']];
const paid = `<span class="badge paid">${ic('Check', 12)}Paid</span>`;
const summary = `<span class="pill act">Block payment</span> <span class="sb">if</span> <span class="pill attr">ip_address</span> <span class="sb">is one of</span> <span class="pill val">IP blacklist</span>`;
const deskPreview = () => `<div class="pt pw" id="pv" style="width:1016px">
 <div class="hd" style="height:56px"><div class="tt">${ic('Flask', 24)}Preview new rule</div><span class="x">${ic('X', 16)}</span></div>
 <div class="bd" style="top:56px;padding-top:28px">
  <div class="ttl" style="margin-bottom:24px"><div class="h3">Preview new rule</div><div class="body">This is what your new rule will look like and the previous transactions it would apply to.</div></div>
  <div style="border:1px solid var(--line);border-radius:16px;background:#fff;height:56px;display:flex;align-items:center;gap:6px;padding:0 16px">${summary}</div>
  <div style="font-weight:600;font-size:16px;margin:30px 0 12px">£5,324.89 total matched in the last 30 days, 215 transactions</div>
  <div class="ptab h"><span>Brand</span><span>Date</span><span>Status</span><span>Reference</span><span>Ext ref</span><span style="text-align:right">Amount</span></div>
  <div class="ptabs">${MATCH.map(m => `<div class="ptab r">${A(m[0])}<span>${m[1]}</span><span>${paid}</span><span class="mono">${m[2]}</span><span>${m[3]}</span><span style="text-align:right">${m[4]}</span></div>`).join('')}</div>
 </div>
 <div class="ft"><div class="btn dark" id="addBtn">${ic('FileCode', 16)}Add new rule</div></div>
</div>`;
const snack = id => `<div class="pt snack tall" id="${id}">${ic('CheckCircle', 20)}<span class="grow"><b>New rule added</b>Your rule is now active and will be applied to any new transactions that it matches.</span>${ic('X', 16)}</div>`;

// ---------- mobile ----------
const rcard = (r, id) => `<div class="rcard"${id ? ` id="${id}"` : ''}><div class="top">${ic(r[0] === 'Base rule' ? 'Lock' : 'Detective', r[0] === 'Base rule' ? 16 : 20)}${r[0]}${free}${r[0] === 'Custom rule' ? ic('Dots', 24) : '<span></span>'}</div>
 <div class="kv"><b>Action:</b><span><span class="pill act" style="height:24px;font-size:13px">${r[1]}</span></span><b>Rule name:</b><span>${r[2]}</span><b>Traffic allocation:</b><span>${r[3]}</span><b>Status:</b><span>${en}</span></div></div>`;
const mobList = () => `<div class="pt pm">
 <div class="bar">${ic('Menu', 24)}${LOGO}<div class="r"><span class="st"><i class="dot"></i>Status</span>${ic('Theme', 24)}<span class="bell">${ic('Bell', 24)}</span></div></div>
 <div class="head" style="padding-top:24px"><div class="sb pur" style="display:flex;align-items:center;gap:4px">${ic('ChevLeft', 16)}Back to settings</div>
  <div class="h1" style="margin-top:20px">Fraud control</div><p>Set up rules or check flagged transactions to tackle fraudulent transactions.</p></div>
 <div style="display:flex;margin:4px 16px 0;border-bottom:1px solid var(--line)"><div style="flex:1;text-align:center;line-height:46px;color:var(--purple);font-weight:600;box-shadow:inset 0 -2px 0 var(--purple)">Rules</div><div style="flex:1;text-align:center;line-height:46px">Reviews</div></div>
 <div style="display:flex;align-items:center;justify-content:space-between;padding:24px 16px 16px"><div class="h2">Rules</div><div class="btn dark" id="mAdd" style="padding:0 16px">${ic('FileCode', 16)}Add new rule</div></div>
 <div class="rcards" id="mrules" style="padding:0 16px">${RULES.map(r => rcard(r)).join('')}</div>
</div>`;
const mNew = () => rcard(NEW, 'newrule');
const mobFly = () => `<div class="pt ps" id="mfly"><div class="hd" style="height:66px"><div class="tt">${ic('FileCode', 24)}Add new rule</div><span class="x">${ic('X', 24)}</span></div>
 <div class="bd" id="mrb" style="top:66px;padding-top:16px"></div>
 <div class="ft"><div class="btn dark" id="mTest">${ic('Flask', 16)}Test rule</div></div></div>`;
const mobPreview = () => `<div class="pt ps" id="mpv"><div class="hd" style="height:66px"><div class="tt">${ic('Flask', 24)}Preview new rule</div><span class="x">${ic('X', 24)}</span></div>
 <div class="bd" style="top:66px;padding-top:20px">
  <div class="ttl" style="margin-bottom:16px"><div class="h3">Preview new rule</div><div class="body">This is what your new rule will look like and the previous transactions it would apply to.</div></div>
  <div style="border:1px solid var(--line);border-radius:16px;background:#fff;padding:12px 14px;line-height:34px">${summary}</div>
  <div style="font-weight:600;font-size:16px;line-height:24px;margin:20px 0 12px">£5,324.89 total matched in the last 30 days, 215 transactions</div>
  ${MATCH.slice(0, 3).map((m, i) => `<div style="border-radius:16px;padding:14px 16px;${i % 2 ? '' : 'background:var(--grey);'}"><div style="font-size:12px">${m[1]}</div><div style="display:flex;align-items:center;gap:8px;margin:8px 0 6px">${A(m[0])}${m[4]}<span style="margin-left:auto">${paid}</span></div><div style="display:flex;gap:8px;font-size:14px"><b style="font-size:12px;color:var(--label)">Reference:</b><span class="mono">${m[2]}</span></div></div>`).join('')}
 </div>
 <div class="ft"><div class="btn dark" id="mAddBtn">${ic('FileCode', 16)}Add new rule</div></div></div>`;
window.FR = { deskPage, newRow, deskFly, deskPreview, builder, snack, mobList, mNew, mobFly, mobPreview };
})();
