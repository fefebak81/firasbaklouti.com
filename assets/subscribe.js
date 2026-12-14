/* Article membership box: 1 month free, then a per-user monthly fee.
   Trial sign-ups are emailed to Firas through FormSubmit (same service as the contact form).
   When a Revolut checkout link exists, set PAY_URL and the button sends people there after signing up. */
(function () {
  var TO = 'firas.baklouti@gmail.com';
  var ACTION = 'https://formsubmit.co/' + TO;
  var AJAX = 'https://formsubmit.co/ajax/' + TO;
  var PRICE = 29, CUR = '€', TRIAL = '1 month';
  /* Guru plans (owner, 2026-12-14). Prices per user per month after the free month. */
  var PLANS = { guru: { name: 'Guru', price: 0 }, plus: { name: 'Guru Plus', price: 29 }, ultra: { name: 'Guru Ultra', price: 69 } };
  var PAY_URL = ''; /* e.g. a Revolut Business payment link */

  var css = '' +
    '.sub-box{margin:56px 0 8px;padding:34px 32px;border:1px solid rgba(184,138,59,.38);border-radius:24px;background:linear-gradient(160deg,rgba(184,138,59,.10),rgba(255,255,255,.02))}' +
    '.sub-box .eyebrow{margin-bottom:12px!important;color:var(--bronze-soft,#d2aa68)!important;font-size:12px!important;line-height:1.4!important}' +
    '.sub-box h3{font-family:Manrope,Inter,Arial,sans-serif;font-size:clamp(24px,2.6vw,32px)!important;line-height:1.15;letter-spacing:-.03em;margin:0 0 10px!important;color:var(--text,#f1eee8)}' +
    '.sub-box p{color:var(--muted,#b5b7bd);font-size:16px!important;line-height:1.6!important;margin:0 0 18px!important}' +
    '.sub-price{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:0 0 16px}' +
    '.sub-price strong{font-family:Manrope,Inter,Arial,sans-serif;font-size:30px;color:var(--text,#f1eee8);letter-spacing:-.03em}' +
    '.sub-price span{color:var(--muted,#b5b7bd);font-size:15px}' +
    '.sub-tag{display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(184,138,59,.18);color:var(--bronze-soft,#d2aa68);font-size:13px;font-weight:800}' +
    '.sub-list{list-style:none;padding:0;margin:0 0 22px;display:grid;gap:8px}' +
    '.sub-list li{color:var(--text,#f1eee8);font-size:15px;line-height:1.5;padding-left:24px;position:relative}' +
    '.sub-list li:before{content:"✓";position:absolute;left:0;color:var(--bronze-soft,#d2aa68);font-weight:800}' +
    '.sub-list em{color:var(--quiet,#747780);font-style:normal;font-size:13px}' +
    '.sub-form{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '.sub-form input{width:100%;background:rgba(255,255,255,.04);border:1px solid var(--line,rgba(255,255,255,.11));color:var(--text,#f1eee8);padding:14px 16px;border-radius:14px;font:inherit;font-size:16px}' +
    '.sub-form input:focus{outline:none;border-color:rgba(184,138,59,.75)}' +
    '.sub-seats{display:flex;align-items:center;gap:10px;color:var(--muted,#b5b7bd);font-size:14px}.sub-seats input{width:90px}.sub-seats select{background:rgba(255,255,255,.04);border:1px solid var(--line,rgba(255,255,255,.11));color:var(--text,#f1eee8);padding:14px 12px;border-radius:14px;font:inherit;font-size:15px}.sub-seats select option{background:#141518}' +
    '.sub-total{align-self:center;color:var(--text,#f1eee8);font-size:14px}' +
    '.sub-form button{grid-column:1/-1;cursor:pointer;min-height:52px}.sub-form button[disabled]{opacity:.6;cursor:wait}' +
    '.sub-box small{display:block;margin-top:12px;color:var(--quiet,#747780);font-size:13px;line-height:1.5}' +
    '.sub-done{color:var(--bronze-soft,#d2aa68)!important;font-weight:700;margin:0!important}' +
    '.sub-wrap{padding:0 0 90px}' +
    '@media(max-width:600px){.sub-box{padding:26px 20px}.sub-form{grid-template-columns:1fr}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var page = document.title.replace(/\s*\|\s*Firas Baklouti\s*$/, '') || location.pathname;
  var next = location.origin + location.pathname + '?subscribed=1';

  var box = document.createElement('section');
  box.className = 'sub-box';
  box.id = 'membership';
  box.setAttribute('aria-label', 'Membership');
  box.innerHTML =
    '<p class="eyebrow">Membership</p>' +
    '<h3>Subscribe for leadership and sales growth</h3>' +
    '<div class="sub-price"><span class="sub-tag">' + TRIAL + ' free</span><strong>' + CUR + PRICE + '</strong><span>per user / month after the trial</span></div>' +
    '<ul class="sub-list">' +
      '<li>New articles on leadership, growth and execution, sent to your inbox</li>' +
      '<li>Access to <a href="guru.html" style="color:var(--bronze-soft,#d2aa68);font-weight:700">Guru</a>, the sales growth platform <em>(launching soon, members get early access)</em></li>' +
      '<li>One licence per user: add your whole team</li>' +
    '</ul>' +
    '<form class="sub-form" action="' + ACTION + '" method="POST">' +
      '<input type="hidden" name="_subject" value="New membership trial">' +
      '<input type="hidden" name="_template" value="table">' +
      '<input type="hidden" name="_captcha" value="false">' +
      '<input type="hidden" name="_next" value="' + next + '">' +
      '<input type="hidden" name="Plan" value="">' +
      '<input type="hidden" name="Signed up on" value="">' +
      '<input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">' +
      '<input type="text" name="Name" placeholder="Your name" autocomplete="name" required aria-label="Your name">' +
      '<input type="text" name="Company" placeholder="Company" autocomplete="organization" aria-label="Company">' +
      '<input type="email" name="Email" placeholder="Work email" autocomplete="email" required aria-label="Work email">' +
      '<label class="sub-seats">Plan <select name="Plan choice" aria-label="Plan"><option value="guru">Guru · free</option><option value="plus" selected>Guru Plus · ' + CUR + '29</option><option value="ultra">Guru Ultra · ' + CUR + '69</option></select></label>' +
      '<label class="sub-seats">Users <input type="number" name="Users" min="1" max="500" value="1" required></label>' +
      '<p class="sub-total" aria-live="polite"></p>' +
      '<button class="button primary" type="submit">Start ' + TRIAL + ' free</button>' +
    '</form>' +
    '<small>No payment now. Before your free month ends you will receive a secure Revolut payment link for your plan (Guru Plus ' + CUR + '29, Guru Ultra ' + CUR + '69 per user per month). Cancel any time before then and pay nothing.</small>';

  var form = box.querySelector('.sub-form');
  var seats = form.querySelector('[name=Users]'), total = form.querySelector('.sub-total');
  form.querySelector('[name="Signed up on"]').value = page;
  var pick = form.querySelector('[name="Plan choice"]'), btn0 = form.querySelector('button');
  function upd() {
    var n = Math.max(1, Math.min(500, parseInt(seats.value, 10) || 1)), pl = PLANS[pick.value] || PLANS.plus;
    var ps = box.querySelector('.sub-price strong'), pt = box.querySelector('.sub-tag'), pr = box.querySelector('.sub-price span:not(.sub-tag)');
    if (ps) ps.textContent = pl.price ? CUR + pl.price : 'Free';
    if (pt) pt.style.display = pl.price ? '' : 'none';
    if (pr) pr.textContent = pl.price ? pl.name + ', per user / month after the trial' : pl.name + ': articles and the Guru demo';
    if (pl.price === 0) {
      total.textContent = 'Free: articles and the Guru demo';
      form.querySelector('[name=Plan]').value = pl.name + ' (free)';
      btn0.textContent = 'Join for free';
    } else {
      total.textContent = 'After the trial: ' + CUR + (n * pl.price) + ' / month';
      form.querySelector('[name=Plan]').value = pl.name + ': ' + TRIAL + ' free, then ' + CUR + pl.price + ' x ' + n + ' users = ' + CUR + (n * pl.price) + '/month';
      btn0.textContent = 'Start ' + TRIAL + ' free';
    }
    form.querySelector('[name=_subject]').value = 'New ' + pl.name + ' sign-up: ' + n + ' user' + (n > 1 ? 's' : '');
  }
  pick.addEventListener('change', upd);
  /* links like <a data-plan="ultra" href="#membership"> pick the plan */
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-plan]'); if (a && PLANS[a.getAttribute('data-plan')]) { pick.value = a.getAttribute('data-plan'); upd(); } });
  seats.addEventListener('input', upd); upd();

  function done() {
    var f = box.querySelector('.sub-form'), s = box.querySelector('small');
    var msg = document.createElement('p'); msg.className = 'sub-done'; msg.setAttribute('role', 'status');
    msg.textContent = 'Thank you, your free month has started. Watch your inbox for new articles and your Guru invitation.';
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

  form.addEventListener('submit', function (e) {
    upd();
    if (!window.fetch || !window.FormData) return; /* plain form post */
    e.preventDefault();
    var btn = form.querySelector('button'); btn.disabled = true; btn.textContent = 'Sending…';
    fetch(AJAX, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) !== 'true') throw 0; }); })
      .then(function () {
        try { if (window.gtag) gtag('event', 'start_trial', { event_label: page, value: Number(seats.value) || 1 }); } catch (x) {}
        if (PAY_URL) { location.href = PAY_URL; return; }
        done();
      })
      .catch(function () { HTMLFormElement.prototype.submit.call(form); });
  });
})();
