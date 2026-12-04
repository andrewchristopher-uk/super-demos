// Shared player for the portal demos: a step list, the page's step groups, the bridge to the Demos page, and jumping to a step
window.Player = (STEPS, GROUPS, opts) => {
  const o = opts || {};
  const gMs = (g, from) => STEPS.reduce((a, s, k) => a + (GROUPS[k] === g && k >= from ? s[1] : 0), 0);
  const say = m => { try { if (parent !== window) parent.postMessage(Object.assign({ type: 'demo' }, m), '*'); } catch (e) {} };
  let i = 0, timer = null, shownG = -1, paused = false, trying = false;
  // Opened with ?try=1, the demo starts ready to tap and never loops
  const TRY = /[?&]try=1/.test(location.search);
  const tick = () => {
    const k = i; STEPS[k][0]();
    if (GROUPS[k] !== shownG) { shownG = GROUPS[k]; say({ ev: 'step', i: shownG, total: gMs(shownG, 0), left: gMs(shownG, k) }); }
    i = (k + 1) % STEPS.length; timer = setTimeout(tick, STEPS[k][1]);
  };
  // Start at a step: everything before it is set at once, with no movement
  const run = from => {
    clearTimeout(timer); paused = false; shownG = -1;
    const els = o.still ? o.still() : []; els.forEach(e => e.style.transition = 'none'); document.body.classList.add('ff');
    for (let k = 0; k < from; k++) STEPS[k][0]();
    if (from && o.settle) o.settle();
    document.body.offsetWidth; els.forEach(e => e.style.transition = ''); document.body.classList.remove('ff');
    i = from; tick();
  };
  addEventListener('message', e => {
    const m = e.data || {}; if (m.type !== 'demo' || !m.cmd) return;
    // Try it yourself: the loop stops and the demo takes taps until the page asks for the demo back
    if (m.cmd === 'try') { if (!o.try) return; clearTimeout(timer); paused = true; trying = true; o.try(); return; }
    if (trying && m.cmd !== 'restart' && m.cmd !== 'jump') return;
    if (m.cmd === 'restart' || m.cmd === 'jump') { if (trying && o.untry) o.untry(); trying = false; }
    if (m.cmd === 'pause') { clearTimeout(timer); paused = true; }
    if (m.cmd === 'play' && paused) { paused = false; tick(); }
    if (m.cmd === 'restart') run(0);
    if (m.cmd === 'jump') run(Math.max(0, GROUPS.indexOf(m.i)));
  });
  Promise.all([document.fonts ? document.fonts.ready : 0, ...[...document.images].map(im => im.decode ? im.decode().catch(() => {}) : 0)])
    .then(() => { say({ ev: 'ready' }); if (TRY && o.try) { paused = true; trying = true; o.try(); return; } if (!timer) run(0); });
};
// Typing into a portal field, with a caret; then the field holds the value
window.typeInto = (() => { let t = null; const f = (box, text, ms, done) => { clearTimeout(t); const g = box.querySelector('.grow'); let i = 0; const s = () => { g.innerHTML = text.slice(0, i) + '<i class="caret" style="display:inline-block;vertical-align:-3px;margin-left:1px"></i>'; if (i++ < text.length) t = setTimeout(s, ms); else t = setTimeout(() => { g.textContent = text; if (done) done(); }, 400); }; s(); }; f.stop = () => clearTimeout(t); return f; })();

// In Try it yourself, Escape closes the layer even when focus is inside the demo
addEventListener('keydown', e => { if (e.key === 'Escape' && parent !== window) { try { parent.postMessage({ type: 'demo', ev: 'escape' }, '*'); } catch (x) {} } });
