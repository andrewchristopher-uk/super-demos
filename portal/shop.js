// Shared helpers for the shopper demos: fitting the 375px screen, the tap pointer, pages, sheets, typing and the app header
window.Shop = (() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const SCR = $('#scr'), TAP = $('#tap');
  let k = 1;
  const fit = () => { k = innerWidth / 375; SCR.style.transform = `scale(${k})`; };
  addEventListener('resize', fit); fit();
  const at = (el, fx = .5, fy = .5) => { const r = el.getBoundingClientRect(), c = SCR.getBoundingClientRect(); return [(r.left - c.left + r.width * fx) / k, (r.top - c.top + r.height * fy) / k]; };
  const put = (x, y) => { if (!TAP.classList.contains('on')) { TAP.style.transition = 'none'; TAP.style.left = x + 'px'; TAP.style.top = y + 'px'; TAP.offsetWidth; TAP.style.transition = ''; TAP.classList.add('on'); } else { TAP.style.left = x + 'px'; TAP.style.top = y + 'px'; } };
  const tap = (sel, fx, fy) => put(...at(typeof sel === 'string' ? $(sel) : sel, fx, fy));
  const press = () => { TAP.classList.remove('press'); TAP.offsetWidth; TAP.classList.add('press'); };
  const lift = () => TAP.classList.remove('on', 'press');
  const page = id => $$('.pg').forEach(p => p.classList.toggle('on', p.id === id));
  const sheet = (id, on) => { $('#' + id).classList.toggle('on', on); $('.shade').classList.toggle('on', on); };
  const tabs = on => $$('.tabs i').forEach(t => t.classList.toggle('on', t.dataset.t === on));
  let tt = null;
  const type = (sel, text, ms) => { clearTimeout(tt); const box = $(sel), g = box.querySelector('.grow'); box.classList.add('foc'); let i = 0; const s = () => { g.innerHTML = text.slice(0, i) + '<i class="caret"></i>'; if (i++ < text.length) tt = setTimeout(s, ms); }; s(); };
  const done = (sel, text) => { clearTimeout(tt); const box = $(sel); box.querySelector('.grow').textContent = text; box.classList.remove('foc'); };
  const toast = (on, html) => { const t = $('.toast'); if (html) t.querySelector('span').innerHTML = html; t.classList.toggle('on', on); };
  const ICON = {
    shop: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM176,88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z"/></svg>',
    gift: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M216,72H180.92c.39-.33.79-.65,1.17-1A29.53,29.53,0,0,0,192,49.57,32.62,32.62,0,0,0,158.44,16,29.53,29.53,0,0,0,137,25.91a54.94,54.94,0,0,0-9,14.48,54.94,54.94,0,0,0-9-14.48A29.53,29.53,0,0,0,97.56,16,32.62,32.62,0,0,0,64,49.57,29.53,29.53,0,0,0,73.91,71c.38.33.78.65,1.17,1H40A16,16,0,0,0,24,88v32a16,16,0,0,0,16,16v64a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V136a16,16,0,0,0,16-16V88A16,16,0,0,0,216,72ZM149,36.51a13.69,13.69,0,0,1,10-4.5h.49A16.62,16.62,0,0,1,176,49.08a13.69,13.69,0,0,1-4.5,10c-9.49,8.4-25.24,11.36-35,12.4C137.7,60.89,141,45.5,149,36.51Zm-64.09.36A16.63,16.63,0,0,1,96.59,32h.49a13.69,13.69,0,0,1,10,4.5c8.39,9.48,11.35,25.2,12.39,34.92-9.72-1-25.44-4-34.92-12.39a13.69,13.69,0,0,1-4.5-10A16.6,16.6,0,0,1,84.87,36.87ZM40,88h80v32H40Zm16,48h64v64H56Zm144,64H136V136h64Zm16-80H136V88h80v32Z"/></svg>',
    credit: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z"/></svg>',
    activity: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z"/></svg>',
    check: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>',
    arrow: '<svg viewBox="0 0 256 256" fill="currentColor" width="14" height="14"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>',
    bag: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M216,64H176a48,48,0,0,0-96,0H40A16,16,0,0,0,24,80V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64ZM128,32a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm88,168H40V80H80V96a8,8,0,0,0,16,0V80h64V96a8,8,0,0,0,16,0V80h40Z"/></svg>',
    snow: '<svg viewBox="0 0 256 256" fill="currentColor" width="16" height="16"><path d="M223.77,150.26a8,8,0,0,1-5.17,10.08l-24.26,8.16,6.52,24.34a8,8,0,0,1-15.46,4.14l-8.17-30.48L136,141.86V188l22.63,22.63a8,8,0,0,1-11.32,11.32L128,202.63l-19.31,19.32a8,8,0,0,1-11.32-11.32L120,188V141.86L78.77,166.5l-8.17,30.48a8,8,0,1,1-15.46-4.14l6.52-24.34-24.26-8.16a8,8,0,1,1,5.1-15.16l30.11,10.13L113.86,131,72.43,106.38,42.34,116.51a8,8,0,1,1-5.1-15.16l24.26-8.16L55,68.85A8,8,0,0,1,70.43,64.7l8.17,30.48L120,119.83V73.73L97.37,51.1a8,8,0,0,1,11.32-11.31L128,59.1l19.31-19.31A8,8,0,0,1,158.63,51.1L136,73.73v46.1l41.4-24.65,8.17-30.48A8,8,0,1,1,201,68.85l-6.52,24.34,24.26,8.16a8,8,0,1,1-5.1,15.16l-30.11-10.13L142.14,131l41.43,24.62,30.11-10.13A8,8,0,0,1,223.77,150.26Z"/></svg>',
  };
  // The app header: logo, avatar and the tabs Shop, Gift Cards, Credit and Activity
  const header = (on, letter = 'S') => `<div class="hd"><img class="lg" src="portal/wordmark-navy.svg" alt="super."><div class="av">${letter}</div><div class="tabs">${[['shop', 'Shop'], ['gift', 'Gift Cards'], ['credit', 'Credit'], ['activity', 'Activity']].map(([i, n]) => `<i data-t="${i}" class="${i === on ? 'on' : ''}">${ICON[i]}${n}</i>`).join('')}</div></div>`;
  return { $, $$, SCR, TAP, tap, press, lift, page, sheet, tabs, type, done, toast, ICON, header, stop: () => clearTimeout(tt) };
})();
