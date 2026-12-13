/* Temporary: Global CEO Awards 2026 voting promotion. Hides itself after voting closes. */
(function () {
  var VOTE_URL = 'https://www.theglobalceoawards.com/vote/n/447077#vote';
  var START = Date.parse('2026-11-29T00:00:00Z');
  var END = Date.parse('2026-12-16T23:59:00Z');
  var VOTES = 157, UPDATED = '13 Dec';
  var IMG = '/assets/web/2026-global-ceo-awards-finalist.jpg';
  if (Date.now() > END) return;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function track(label) { try { if (window.gtag) gtag('event', 'vote_click', { event_label: label }); } catch (e) {} }
  function left() {
    var ms = Math.max(0, END - Date.now()), d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
    return d > 0 ? d + 'd ' + h + 'h' : h + 'h ' + m + 'm';
  }
  function pct() { return Math.min(100, Math.max(0, (Date.now() - START) / (END - START) * 100)).toFixed(1); }

  var css = '' +
    '.vp-bar{position:fixed;left:0;right:0;bottom:0;z-index:150;background:rgba(14,14,16,.96);backdrop-filter:blur(14px);border-top:1px solid rgba(184,138,59,.45);font-family:Inter,Arial,sans-serif;color:#f1eee8}' +
    '.vp-bar-in{display:flex;align-items:center;gap:16px;padding:12px max(18px,calc((100vw - 1120px)/2));flex-wrap:wrap}' +
    '.vp-bar b{color:#d2aa68;font-weight:800}.vp-bar span{font-size:14px;color:#c9c7c2}.vp-grow{flex:1;min-width:200px}' +
    '.vp-btn{display:inline-flex;align-items:center;justify-content:center;padding:10px 20px;border-radius:999px;background:#b88a3b;color:#090909!important;font-weight:800;font-size:14px;white-space:nowrap;transition:.2s}.vp-btn:hover{transform:translateY(-2px);background:#d2aa68}' +
    '.vp-x{background:none;border:0;color:#8a8c93;font-size:22px;cursor:pointer;line-height:1;padding:4px 6px}' +
    '.vp-track{height:3px;background:rgba(255,255,255,.08)}.vp-fill{height:100%;background:linear-gradient(90deg,#b88a3b,#d2aa68)}' +
    '.vp-pop-bg{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;transition:opacity .35s}.vp-pop-bg.on{opacity:1}' +
    '.vp-pop{width:min(440px,100%);background:#141518;border:1px solid rgba(184,138,59,.4);border-radius:24px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.6);font-family:Inter,Arial,sans-serif;color:#f1eee8;transform:translateY(14px);transition:transform .35s}.vp-pop-bg.on .vp-pop{transform:none}' +
    '.vp-pop img{width:100%;height:190px;object-fit:cover}.vp-body{padding:24px 26px 26px}' +
    '.vp-eye{color:#d2aa68;text-transform:uppercase;letter-spacing:2px;font-size:11px;font-weight:800;margin-bottom:10px}' +
    '.vp-pop h3{font-family:Manrope,Inter,Arial,sans-serif;font-size:25px;line-height:1.15;letter-spacing:-.03em;margin:0 0 10px}' +
    '.vp-pop p{color:#b5b7bd;font-size:15px;line-height:1.55;margin:0 0 18px}' +
    '.vp-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px}.vp-stat{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:12px}' +
    '.vp-stat strong{display:block;font-size:22px;font-family:Manrope,Inter,Arial,sans-serif}.vp-stat small{color:#8a8c93;font-size:12px}' +
    '.vp-plabel{display:flex;justify-content:space-between;font-size:12px;color:#8a8c93;margin-bottom:6px}.vp-ptrack{height:6px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden;margin-bottom:20px}.vp-ptrack .vp-fill{border-radius:9px}' +
    '.vp-acts{display:flex;gap:12px;align-items:center}.vp-later{background:none;border:0;color:#8a8c93;font:600 14px Inter,Arial,sans-serif;cursor:pointer}' +
    '@media(max-width:600px){.vp-bar-in{gap:10px;padding:10px 14px}.vp-bar span{font-size:13px}.vp-hide-sm{display:none}}' +
    'body.vp-pad{padding-bottom:64px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* Bottom ribbon */
  if (store('vp-bar-closed') !== '1') {
    var bar = document.createElement('div'); bar.className = 'vp-bar';
    bar.innerHTML = '<div class="vp-track"><div class="vp-fill" style="width:' + pct() + '%"></div></div>' +
      '<div class="vp-bar-in"><div class="vp-grow"><span><b>Finalist</b> · Global Technology CEO of the Year 2026<span class="vp-hide-sm"> · ' + VOTES + ' votes so far</span> · Voting closes in <b class="vp-left">' + left() + '</b></span></div>' +
      '<a class="vp-btn" href="' + VOTE_URL + '" target="_blank" rel="noopener">Vote now</a><button class="vp-x" aria-label="Close">×</button></div>';
    document.body.appendChild(bar); document.body.classList.add('vp-pad');
    bar.querySelector('.vp-btn').onclick = function () { track('bar'); };
    bar.querySelector('.vp-x').onclick = function () { bar.remove(); document.body.classList.remove('vp-pad'); store('vp-bar-closed', '1'); };
    setInterval(function () { var e = bar.querySelector('.vp-left'); if (e) e.textContent = left(); }, 30000);
  }

  /* Pop-up once per visitor */
  if (store('vp-popup-seen') === '1') return;
  setTimeout(function () {
    store('vp-popup-seen', '1');
    var bg = document.createElement('div'); bg.className = 'vp-pop-bg';
    bg.innerHTML = '<div class="vp-pop" role="dialog" aria-label="Vote">' +
      '<img src="' + IMG + '" alt="The Global CEO Awards 2026 finalist">' +
      '<div class="vp-body"><div class="vp-eye">The Global CEO Awards 2026</div>' +
      '<h3>Finalist: Global Technology CEO of the Year</h3>' +
      '<p>Public voting is open. If my work in telematics across the Middle East, Africa and Asia has been useful to you, your vote would mean a lot.</p>' +
      '<div class="vp-stats"><div class="vp-stat"><strong>' + VOTES + '</strong><small>votes · updated ' + UPDATED + '</small></div>' +
      '<div class="vp-stat"><strong class="vp-left">' + left() + '</strong><small>until voting closes</small></div></div>' +
      '<div class="vp-plabel"><span>Voting period</span><span>' + Math.round(pct()) + '% elapsed</span></div>' +
      '<div class="vp-ptrack"><div class="vp-fill" style="width:' + pct() + '%"></div></div>' +
      '<div class="vp-acts"><a class="vp-btn" href="' + VOTE_URL + '" target="_blank" rel="noopener">Vote for Firas</a><button class="vp-later">Maybe later</button></div>' +
      '<p style="font-size:12px;margin:16px 0 0;color:#747780">Winners announced in London on 17 December 2026.</p></div></div>';
    document.body.appendChild(bg);
    requestAnimationFrame(function () { bg.classList.add('on'); });
    function kill() { if (bg.parentNode) bg.parentNode.removeChild(bg); }
    function close() { bg.style.pointerEvents = 'none'; bg.classList.remove('on'); setTimeout(kill, 350); }
    bg.querySelector('.vp-later').onclick = close;
    bg.onclick = function (e) { if (e.target === bg) close(); };
    bg.querySelector('.vp-btn').addEventListener('click', function () { track('popup'); kill(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('pageshow', kill);
    document.addEventListener('visibilitychange', function () { if (document.hidden) kill(); });
  }, 2500);
})();
