// Payment Links: the customer's side. The link arrives in a message, opens Super's payment page, the customer pays from their bank app, and Super confirms it.
// Built in HTML from the payment page on superpayments.com/gb/payment-links and the embedded checkout in Web Payments Nova (6950:16788).
// Drawn at 375 x 766 under a 44px status bar. PP.mount(parent, { framed }) adds it; the steps call the returned functions.
window.PP = (() => {
  const CSS = `
.cu,.cu *{box-sizing:border-box}
.cu{position:absolute;z-index:20;pointer-events:none;opacity:0;transition:opacity .3s ease,transform .55s cubic-bezier(.2,.8,.2,1)}
.cu.on{opacity:1}
.cu.framed{transform:translateY(60px)}.cu.framed.on{transform:none}
.cu .pf{position:relative;width:100%;aspect-ratio:405/834;filter:drop-shadow(0 24px 40px rgba(30,0,50,.28))}
.cu .pf>img{position:absolute;inset:0;width:100%;height:100%}
.cu .ps{position:absolute;left:3.704%;top:1.439%;width:92.593%;height:97.122%;border-radius:11.73%/5.43%;overflow:hidden;background:#fff}
.cu.bare .pf{aspect-ratio:auto;height:100%;filter:none}.cu.bare .ps{position:absolute;inset:0;width:100%;height:100%;border-radius:0}.cu.bare .sb{display:none}.cu.bare .sc{top:0}.cu.bare .who{top:62%}.cu.bare{transform:none}
.cu .k{position:absolute;left:0;top:0;width:375px;height:810px;transform-origin:0 0;font-family:Poppins,system-ui,sans-serif;color:#1E0032;-webkit-font-smoothing:antialiased}
.cu .sb{position:absolute;left:0;top:0;width:375px;height:44px;z-index:3}
.cu .sc{position:absolute;left:0;top:44px;width:375px;height:766px;overflow:hidden;opacity:0;visibility:hidden;transition:opacity .15s ease,visibility 0s linear .15s;background:#fff}
.cu .sc.on{opacity:1;visibility:visible;transition:opacity .22s ease .14s,visibility 0s}
.cu .a{position:absolute}
/* the message */
.cu .msg{background:#EFEAE2}
.cu .mh{left:0;top:0;width:375px;height:60px;background:#fff;display:flex;align-items:center;gap:12px;padding:0 16px;box-shadow:0 1px 0 #E6E4EC;font:600 16px/22px Poppins}
.cu .mh img{width:36px;height:36px;border-radius:50%}
.cu .mh small{display:block;font:400 12px/16px Poppins;color:#66627F}
.cu .bub{left:14px;width:292px;background:#fff;border-radius:4px 16px 16px 16px;padding:10px 12px 8px;font:400 15px/21px Poppins;box-shadow:0 1px 1px rgba(0,0,0,.08)}
.cu .bub time{display:block;text-align:right;font-size:11px;line-height:14px;color:#9794AA;margin-top:2px}
.cu .lnk{display:block;border-radius:10px;background:#F5F4F7;overflow:hidden;margin-bottom:8px}
.cu .lnk b{display:flex;align-items:center;justify-content:center;height:78px;background:#1E0032}
.cu .lnk b img{height:22px}
.cu .lnk span{display:block;padding:8px 10px;font:600 14px/20px Poppins}
.cu .lnk span small{display:block;font:400 12px/16px Poppins;color:#66627F}
.cu .u{color:#2563C9;text-decoration:underline;word-break:break-all}
/* Super's payment page */
.cu .ph{left:0;top:0;width:375px;height:60px;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 0 #E6E4EC;background:#fff;z-index:2}
.cu .ph span{height:36px;padding:0 10px;border-radius:9px;background:#1E0032;display:grid;place-items:center}
.cu .ph img{height:19px}
.cu .pin{left:0;top:60px;width:375px;transition:transform .7s cubic-bezier(.45,0,.2,1)}
.cu .mer{position:absolute;left:24px;top:20px;width:327px;display:flex;align-items:center;gap:12px;font:600 16px/22px Poppins}
.cu .mer img{width:40px;height:40px;border-radius:50%}
.cu .mer small{display:block;font:400 13px/18px Poppins;color:#66627F}
.cu .amt{position:absolute;left:24px;top:76px;font:600 32px/40px Poppins;letter-spacing:-.5px}
.cu .st{position:absolute;left:24px;font:600 16px/24px Poppins}
.cu .op{position:absolute;left:24px;width:327px;border-radius:16px;box-shadow:inset 0 0 0 1px #C8C6D4;padding:12px 16px;transition:box-shadow .2s,height .35s cubic-bezier(.2,.8,.2,1);overflow:hidden;background:#fff}
.cu .op .t{display:flex;align-items:center;gap:8px;font:600 15px/22px Poppins}
.cu .op .t svg{width:20px;height:20px;flex:none}
.cu .op .t i{margin-left:auto;width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #C8C6D4;flex:none}
.cu .op .t em{font-style:normal;font:600 11px/16px Poppins;color:#fff;background:#5C4BBC;border-radius:5px;padding:2px 6px;margin-left:auto}
.cu .op .t em+i{margin-left:8px}
.cu .op .s{margin:2px 0 0 28px;font:400 12px/18px Poppins}
.cu .op.sel{box-shadow:inset 0 0 0 2px #1E0032}
.cu .op.sel .t i{box-shadow:none;background:#1E0032;display:grid;place-items:center}
.cu .op.sel .t i:after{content:"";width:8px;height:4px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:translateY(-1px) rotate(-45deg)}
.cu .op .go{margin-top:12px;height:52px;border-radius:14px;background:#1E0032;color:#fff;display:grid;place-items:center;font:600 16px/24px Poppins}
.cu .spin{width:20px;height:20px;border-radius:50%;border:2.5px solid rgba(255,255,255,.3);border-top-color:#fff;animation:cuspin .8s linear infinite}
@keyframes cuspin{to{transform:rotate(360deg)}}
/* the customer's bank app */
.cu .bk{background:#F2F5F9}
.cu .bkh{left:0;top:0;width:375px;height:60px;display:flex;align-items:center;gap:10px;padding:0 20px;background:#0E3B5C;color:#fff;font:600 16px/22px Poppins}
.cu .bkh svg{width:22px;height:22px}
.cu .bkc{left:20px;top:84px;width:335px;background:#fff;border-radius:16px;padding:20px}
.cu .bkc p{margin:0;font:400 14px/21px Poppins;color:#5B6B7A}
.cu .bkc b{display:block;font:600 34px/42px Poppins;color:#0E3B5C;margin:4px 0 16px}
.cu .bkc dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:10px 16px;font:400 14px/20px Poppins;color:#0E3B5C}
.cu .bkc dt{color:#5B6B7A}.cu .bkc dd{margin:0;text-align:right;font-weight:600}
.cu .ap{left:20px;top:372px;width:335px;height:56px;border-radius:14px;background:#0E3B5C;color:#fff;display:grid;place-items:center;font:600 16px/24px Poppins}
/* paid */
.cu .okc{left:147px;top:150px;width:80px;height:80px;border-radius:50%;background:#1C8C87;display:grid;place-items:center;transform:scale(.6);opacity:0;transition:transform .45s cubic-bezier(.3,1.4,.5,1),opacity .2s}
.cu .ok.on .okc{transform:none;opacity:1}
.cu .okc svg{width:40px;height:40px}
.cu .okt{left:24px;top:256px;width:327px;text-align:center;margin:0;font:600 24px/32px Poppins}
.cu .okd{left:24px;top:296px;width:327px;text-align:center;margin:0;font:400 15px/22px Poppins;color:#66627F}
.cu .okr{left:24px;top:368px;width:327px;border-radius:16px;background:#F5F4F7;padding:6px 16px}
.cu .okr p{margin:0;display:flex;justify-content:space-between;padding:10px 0;font:400 14px/20px Poppins;color:#66627F}
.cu .okr p+p{border-top:1px solid #E6E4EC}.cu .okr b{font-weight:600;color:#1E0032}
.cu .ctap{position:absolute;z-index:9;left:187px;top:400px;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:rgba(48,215,209,.32);box-shadow:inset 0 0 0 2px rgba(28,180,175,.5);opacity:0;transform:scale(.6);transition:opacity .2s,transform .25s,left .55s cubic-bezier(.45,0,.2,1),top .55s cubic-bezier(.45,0,.2,1)}
.cu .ctap.on{opacity:1;transform:scale(1)}
.cu .ctap.press{animation:cupress .45s ease}
@keyframes cupress{40%{transform:scale(.8)}100%{transform:scale(1)}}
.cu .who{position:absolute;left:50%;top:58%;transform:translateX(-50%);z-index:8;white-space:nowrap;background:#5C4BBC;color:#fff;border-radius:999px;padding:6px 14px;font:600 13px/18px Poppins;box-shadow:0 6px 16px rgba(30,0,50,.2);opacity:0;transition:opacity .3s}
.cu .who.on{opacity:1}
body.ff .cu,body.ff .cu *{transition:none!important}`;
  const I = {
    cal: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"/></svg>',
    card: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,16V88H32V64Zm0,128H32V104H224v88Zm-16-24a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h32A8,8,0,0,1,208,168Zm-64,0a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h16A8,8,0,0,1,144,168Z"/></svg>',
    bank: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26Z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="currentColor" style="width:16px;height:16px;margin:0 2px"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>'
  };
  // £2,450.99 in 3 interest-free payments: £817.01 today, then £816.99 twice. Over 36 months at 29.9% APR it is £99.33 a month, as in the Pay Later demo
  const html = framed => `<div class="cu ${framed ? 'framed' : 'bare'}">
   <div class="pf">${framed ? '<img src="phone-frame-thin.png" alt="">' : ''}<div class="ps"><div class="k">
    <img class="sb" src="status-dark.png" alt="">
    <div class="sc msg on" data-s="msg">
     <div class="a mh"><img src="portal/av-hotdog-40.png" alt=""><div>Hotdog Party<small>Business account</small></div></div>
     <div class="a bub" style="top:84px">Hi James, here’s the payment link for Hot Dogs Manchester Party. Thanks for booking!<time>18:46</time></div>
     <div class="a bub" style="top:176px" id="cuLink"><span class="lnk"><b><img src="portal/wordmark.svg" alt="super."></b><span>Pay Hotdog Party £2,450.99<small>link.superpayments.com</small></span></span><span class="u">https://link.superpayments.com/id/64892cd</span><time>18:46</time></div>
    </div>
    <div class="sc" data-s="pay">
     <div class="a ph"><span><img src="portal/wordmark.svg" alt="super."></span></div>
     <div class="a pin" id="cuPin">
      <div class="mer"><img src="portal/av-hotdog-40.png" alt=""><div>Hotdog Party<small>Hot Dogs Manchester Party</small></div></div>
      <div class="amt">£2,450.99</div>
      <div class="st" style="top:140px">Pay Later with Super</div>
      <div class="op" style="top:174px;height:72px"><div class="t">${I.cal}Pay Later<em>Pay £0 today</em><i></i></div><div class="s">From as low as £99.33 a month</div></div>
      <div class="op" style="top:254px;height:72px"><div class="t">${I.cal}Pay in 3<i></i></div><div class="s">3 interest-free payments, £817.01 today</div></div>
      <div class="st" style="top:346px">Pay in full</div>
      <div class="op" style="top:380px;height:48px">${'<div class="t">' + I.card + 'Card<i></i></div>'}</div>
      <div class="op" id="cuBank" style="top:436px;height:48px"><div class="t">${I.bank}Bank app<i></i></div><div class="go" id="cuGo">Pay £2,450.99</div></div>
      <div class="op" id="cuApple" style="top:492px;height:48px"><div class="t">${I.apple}Pay<i></i></div></div>
     </div>
    </div>
    <div class="sc bk" data-s="bank">
     <div class="a bkh">${I.bank}Your bank</div>
     <div class="a bkc"><p>Confirm payment</p><b>£2,450.99</b><dl><dt>To</dt><dd>Hotdog Party</dd><dt>Reference</dt><dd>Hot Dogs Manchester Party</dd><dt>From</dt><dd>Current account ••••4521</dd></dl></div>
     <div class="a ap" id="cuApprove">Approve</div>
    </div>
    <div class="sc ok" data-s="ok">
     <div class="a ph"><span><img src="portal/wordmark.svg" alt="super."></span></div>
     <div class="a okc"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div>
     <h2 class="a okt">Payment complete</h2>
     <p class="a okd">You paid Hotdog Party from your bank account.</p>
     <div class="a okr"><p>Amount<b>£2,450.99</b></p><p>Reference<b>Hot Dogs Manchester Party</b></p></div>
    </div>
    <div class="ctap"></div>
   </div></div></div>
   <div class="who">On your customer’s phone</div>
  </div>`;
  const mount = (parent, opts) => {
    if (!document.getElementById('cucss')) { const st = document.createElement('style'); st.id = 'cucss'; st.textContent = CSS; document.head.appendChild(st); }
    parent.insertAdjacentHTML('beforeend', html(opts.framed));
    const root = parent.lastElementChild, K = root.querySelector('.k'), TAP = root.querySelector('.ctap'), PS = root.querySelector('.ps');
    const q = s => root.querySelector(s);
    let k = 1;
    const fit = () => { if (opts.place) opts.place(root); k = PS.clientWidth / 375; K.style.transform = `scale(${k})`; };
    addEventListener('resize', fit); fit();
    const at = (el, fx = .5, fy = .5) => { const r = el.getBoundingClientRect(), c = K.getBoundingClientRect(); return [(r.left - c.left + r.width * fx) / k, (r.top - c.top + r.height * fy) / k]; };
    const tap = (sel, fx, fy) => { const [x, y] = at(q(sel), fx, fy); if (!TAP.classList.contains('on')) { TAP.style.transition = 'none'; TAP.style.left = x + 'px'; TAP.style.top = y + 'px'; TAP.offsetWidth; TAP.style.transition = ''; TAP.classList.add('on'); } else { TAP.style.left = x + 'px'; TAP.style.top = y + 'px'; } };
    const press = () => { TAP.classList.remove('press'); TAP.offsetWidth; TAP.classList.add('press'); };
    const lift = () => TAP.classList.remove('on', 'press');
    const scr = s => root.querySelectorAll('.sc').forEach(e => e.classList.toggle('on', e.dataset.s === s));
    const api = {
      root,
      reset: () => { root.classList.remove('on'); q('.who').classList.remove('on'); lift(); scr('msg'); q('#cuPin').style.transform = ''; q('#cuBank').classList.remove('sel'); q('#cuBank').style.height = '48px'; q('#cuApple').style.transform = ''; q('#cuGo').textContent = 'Pay £2,450.99'; },
      show: () => { fit(); root.classList.add('on'); q('.who').classList.add('on'); },
      hide: () => { root.classList.remove('on'); lift(); },
      who: on => q('.who').classList.toggle('on', on),
      tapLink: () => tap('#cuLink', .5, .3), press, lift,
      open: () => { lift(); q('.who').classList.remove('on'); scr('pay'); },
      scroll: () => { q('#cuPin').style.transform = 'translateY(-70px)'; },
      tapBank: () => tap('#cuBank', .5, .5),
      pickBank: () => { const b = q('#cuBank'); b.classList.add('sel'); b.style.height = '112px'; q('#cuApple').style.transform = 'translateY(64px)'; },
      tapGo: () => tap('#cuGo'),
      spin: () => { lift(); q('#cuGo').innerHTML = '<i class="spin"></i>'; },
      bank: () => scr('bank'),
      tapApprove: () => tap('#cuApprove'),
      paid: () => { lift(); scr('ok'); }
    };
    // the Apple Pay row moves with the opened Bank app row
    q('#cuApple').style.transition = 'transform .35s cubic-bezier(.2,.8,.2,1)';
    return api;
  };
  return { mount };
})();
