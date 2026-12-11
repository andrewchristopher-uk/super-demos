// Super's embedded checkout on mobile, as in Figma "Web Payments Nova" › Mobile payments / Sep 2026. Writes the checkout into #pg
window.SdkCo = (() => {
  const I = n => 'sdkimg-' + n;
  // Bank logos, each cropped in its 32px slot exactly as in Figma
  const crop = (src, box, img) => `<div class="lo"><div class="cr" style="${box}"><img src="${I(src)}" alt="" style="${img}"></div></div>`;
  const LOGO = {
    Barclays: crop('barclays.webp', 'inset:0 2.94% 0 3.13%', 'height:104.44%;left:-5.58%;top:-2.09%;width:111.58%'),
    NatWest: crop('natwest.webp', 'inset:6.25% 0 7.7% 0', 'height:147.15%;left:-7.58%;top:0;width:115.21%'),
    Lloyds: crop('lloyds.webp', 'inset:6.25% 0 7.26% 0', 'height:165.19%;left:-53.83%;top:-32.47%;width:208.11%'),
    Monzo: crop('monzo.webp', 'inset:0', 'inset:0;width:100%;height:100%;object-fit:cover'),
    HSBC: crop('hsbc.webp', 'inset:18.75% 0 24.49% 0', 'inset:0;width:100%;height:100%;object-fit:cover'),
    Halifax: crop('halifax.webp', 'inset:18.75% 0', 'height:103.18%;left:0;top:-1.19%;width:100%'),
    Nationwide: crop('nationwide.webp', 'inset:0 3.13% 0 0;border-radius:4px', 'height:106.9%;left:-48.89%;top:-3.13%;width:196.17%'),
    Santander: crop('santander.webp', 'inset:0', 'height:306.82%;left:0;top:-105.26%;width:530.39%'),
    Starling: crop('starling.webp', 'inset:0', 'inset:0;width:100%;height:100%;object-fit:cover'),
  };
  const tick = `<span class="on-tick"><img src="${I('check.svg')}" alt=""></span>`;
  const radio = `<img class="rdo" src="${I('radio-off.svg')}" alt="">`;
  const tc = `<div class="tc"><div>Representative APR 29.9% (variable) when you pay over 6 months or longer.</div><span>Credit subject to status. Terms apply. <img src="${I('info-small.svg')}" alt=""></span></div>`;
  const it = html => `<div class="it"><img src="${I('check-circle.svg')}" alt=""><div>${html}</div></div>`;
  const html = () => `
<div class="co-bar"><img class="rd" src="${I('radio-on-header.svg')}" alt=""><b>Super</b><img class="bd" src="${I('super-badge.svg')}" alt=""></div>
<div class="co-panel"><div class="co">
 <div class="li"><div><div class="t">Get 6% back</div><div class="s">Link your mobile, or log in to redeem rewards</div></div><div class="f">Mobile number</div><div class="k"><u>Terms</u> &amp; <u>Privacy Policy</u></div></div>
 <div class="grp">
  <div class="gh">Pay Later with Super <img src="${I('info.svg')}" alt=""></div>
  <div class="pm tall" id="later"><img class="ic" src="${I('calendar.svg')}" alt=""><div class="tt">Pay Later</div><div class="sb">From as low as £12.79 a month</div><div class="chip">Pay £0 today</div>${radio}${tick}
   <div class="more">${it('<b>A plan to suit you</b>Split the cost over up to 24 months.')}${it('<b>Simple and secure</b>Checking your eligibility is quick and won’t affect your credit score')}${tc}</div></div>
  <div class="pm tall" id="in3"><img class="ic" src="${I('calendar.svg')}" alt=""><div class="tt">Pay in 3</div><div class="sb">3 interest-free payments of £76.25</div>${radio}${tick}
   <div class="p3"><div class="cs"><div class="c"><b>£76.25</b><span>Today</span></div><div class="c"><b>£76.25</b><span>June</span></div><div class="c n"><b>£76.25</b><span>July</span></div></div><img class="arc" src="${I('pay-in-3-arcs.svg')}" alt=""></div>
   <div class="more">${it('Pay in 3, interest free, or spread the cost up to 24 months')}${it('Checking your eligibility won’t affect your credit score')}${it('Fast, secure payments anywhere Super is accepted')}${tc}</div></div>
 </div>
 <div class="grp">
  <div class="gh">Pay in full</div>
  <div class="pm card"><img class="ic" src="${I('credit-card.svg')}" alt=""><div class="tt">Card</div>${radio}</div>
  <div class="pm bk" id="bank"><div class="row"><img src="${I('bank.svg')}" alt="">Bank app</div>${radio}${tick}
   <div class="body">
    <div class="pick"><div class="lb">Choose your bank</div><div class="srch"><img src="${I('magnifying-glass.svg')}" alt="">Search all banks</div>
     <div class="grid">${Object.keys(LOGO).map(n => `<div class="bc" data-b="${n}">${LOGO[n]}<span>${n}</span></div>`).join('')}</div></div>
    <div class="chosen"><div class="lb">Pay with</div><div class="sel">${LOGO.HSBC}<div class="tx"><b>HSBC</b><span>Secure, one tap payment.</span></div><img src="${I('caret-down.svg')}" alt=""></div></div>
   </div></div>
  <div class="pm ap"><div class="row"><img src="${I('apple.svg')}" alt="">Pay</div>${radio}</div>
 </div>
</div></div>`;
  const sheet = () => `<div class="shd"></div>
<div class="ap-sh"><div class="lg"><img src="${I('hsbc.webp')}" alt=""></div><div class="x"><img src="${I('x.svg')}" alt=""></div>
 <h3>Approve the payment in your<br>mobile banking app</h3><p>Follow our secure connection to your HSBC account.</p><div class="go">Go to HSBC</div>
 <small>By confirming this transaction in your bank app, you agree to <u>Yapily’s terms of service</u></small></div>`;
  const mount = withSheet => { document.getElementById('pg').innerHTML = html(); if (withSheet) document.getElementById('scr').insertAdjacentHTML('beforeend', sheet()); };
  // Scroll the checkout so an element sits a set distance from the top of the screen
  const scrollTo = (el, top) => { const pg = document.getElementById('pg'); let y = 0; for (let e = el; e && e !== pg; e = e.offsetParent) y += e.offsetTop; y = el ? Math.max(0, y - top) : 0; pg.style.transform = `translateY(${-y}px)`; };
  return { mount, scrollTo };
})();
