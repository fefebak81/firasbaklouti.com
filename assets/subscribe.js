/* Article subscribe box. Sign-ups are emailed to Firas through FormSubmit (same service as the contact form). */
(function () {
  var TO = 'firas.baklouti@gmail.com';
  var ACTION = 'https://formsubmit.co/' + TO;
  var AJAX = 'https://formsubmit.co/ajax/' + TO;

  var css = '' +
    '.sub-box{margin:56px 0 8px;padding:34px 32px;border:1px solid rgba(184,138,59,.38);border-radius:24px;background:linear-gradient(160deg,rgba(184,138,59,.10),rgba(255,255,255,.02))}' +
    '.sub-box .eyebrow{margin-bottom:12px!important;color:var(--bronze-soft,#d2aa68)!important;font-size:12px!important;line-height:1.4!important}' +
    '.sub-box h2,.sub-box h3{font-family:Manrope,Inter,Arial,sans-serif;font-size:clamp(24px,2.6vw,32px)!important;line-height:1.15;letter-spacing:-.03em;margin:0 0 10px!important;color:var(--text,#f1eee8)}' +
    '.sub-box p{color:var(--muted,#b5b7bd);font-size:16px!important;line-height:1.6!important;margin:0 0 20px!important}' +
    '.sub-form{display:flex;gap:10px;flex-wrap:wrap}' +
    '.sub-form input[type=email]{flex:1;min-width:220px;background:rgba(255,255,255,.04);border:1px solid var(--line,rgba(255,255,255,.11));color:var(--text,#f1eee8);padding:14px 16px;border-radius:999px;font:inherit;font-size:16px}' +
    '.sub-form input[type=email]:focus{outline:none;border-color:rgba(184,138,59,.75)}' +
    '.sub-form button{cursor:pointer;min-height:50px}.sub-form button[disabled]{opacity:.6;cursor:wait}' +
    '.sub-box small{display:block;margin-top:12px;color:var(--quiet,#747780);font-size:13px}' +
    '.sub-done{color:var(--bronze-soft,#d2aa68)!important;font-weight:700;margin:0!important}' +
    '.sub-wrap{padding:0 0 90px}' +
    '@media(max-width:600px){.sub-box{padding:26px 20px}.sub-form button{width:100%}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var page = document.title.replace(/\s*\|\s*Firas Baklouti\s*$/, '') || location.pathname;
  var next = location.origin + location.pathname + '?subscribed=1';

  var box = document.createElement('section');
  box.className = 'sub-box';
  box.setAttribute('aria-label', 'Subscribe to new articles');
  box.innerHTML =
    '<p class="eyebrow">Stay in the loop</p>' +
    '<h3>Get new articles by email</h3>' +
    '<p>Short perspectives on leadership, growth and execution. Leave your email and I will send you new articles when they are published.</p>' +
    '<form class="sub-form" action="' + ACTION + '" method="POST">' +
      '<input type="hidden" name="_subject" value="New article subscriber">' +
      '<input type="hidden" name="_template" value="table">' +
      '<input type="hidden" name="_captcha" value="false">' +
      '<input type="hidden" name="_next" value="' + next + '">' +
      '<input type="hidden" name="Signed up on" value="">' +
      '<input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">' +
      '<input type="email" name="Email" placeholder="Your email address" autocomplete="email" required aria-label="Your email address">' +
      '<button class="button primary" type="submit">Subscribe</button>' +
    '</form>' +
    '<small>No spam. Unsubscribe any time by replying to any email.</small>';
  box.querySelector('[name="Signed up on"]').value = page;

  function done() {
    var f = box.querySelector('.sub-form'), s = box.querySelector('small');
    var msg = document.createElement('p'); msg.className = 'sub-done'; msg.setAttribute('role', 'status');
    msg.textContent = 'Thank you, you are subscribed. New articles will come to your inbox.';
    if (f) f.replaceWith(msg);
    if (s) s.remove();
  }

  /* Place the box: inside the article before the back link, else at the end of the page content. */
  var container = document.querySelector('.article-container');
  if (container) {
    var back = container.querySelector('.back-link');
    if (back) container.insertBefore(box, back); else container.appendChild(box);
  } else {
    var main = document.querySelector('main');
    if (!main) return;
    var wrap = document.createElement('section'); wrap.className = 'sub-wrap';
    var inner = document.createElement('div'); inner.className = 'container'; inner.style.maxWidth = '820px';
    inner.appendChild(box); wrap.appendChild(inner); main.appendChild(wrap);
  }

  if (/[?&]subscribed=1/.test(location.search)) done();

  var form = box.querySelector('.sub-form');
  form.addEventListener('submit', function (e) {
    if (!window.fetch || !window.FormData) return; /* plain form post */
    e.preventDefault();
    var btn = form.querySelector('button'); btn.disabled = true; btn.textContent = 'Sending…';
    fetch(AJAX, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) !== 'true') throw 0; }); })
      .then(function () {
        try { if (window.gtag) gtag('event', 'subscribe', { event_label: page }); } catch (x) {}
        done();
      })
      .catch(function () { HTMLFormElement.prototype.submit.call(form); });
  });
})();
