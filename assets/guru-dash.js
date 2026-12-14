// Guru dashboard preview. All numbers are SAMPLE data for illustration (EUR thousands).
(() => {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const fact = [110,118,131,128,142,151,149,163,170,181,192,205];
  const plan = [120,125,130,135,140,145,150,155,160,165,170,175];
  const stages = [["Lead",820],["Qualified",560],["Test OK",410],["Opportunity",300],["1st order",190],["Repeat order",140]];
  const fmt = (v) => "€" + v.toLocaleString("en") + "K";

  // line chart
  const host = document.getElementById("gd-line");
  if (host) {
    const small = host.clientWidth < 500, W = small ? 360 : 640, H = small ? 240 : 260, L = 34, R = 52, T = 14, B = 28, max = 220;
    const x = (i) => L + (i * (W - L - R)) / (months.length - 1), y = (v) => T + (1 - v / max) * (H - T - B);
    const path = (a) => a.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
    let g = "";
    for (const v of [0, 50, 100, 150, 200]) g += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="axis" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    months.forEach((m, i) => { if ((small ? i % 3 === 0 : i % 2 === 0) || i === 11) g += `<text class="axis" x="${x(i)}" y="${H - 8}" text-anchor="middle">${m}</text>`; });
    const area = path(fact) + ` L${x(11)} ${y(0)} L${x(0)} ${y(0)} Z`;
    host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly revenue 2026, fact rising from 110 to 205 thousand euro against a plan of 120 to 175">
      <defs><linearGradient id="gdfill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#b88a3b" stop-opacity=".45"/><stop offset="1" stop-color="#b88a3b" stop-opacity="0"/></linearGradient></defs>
      ${g}<path d="${area}" fill="url(#gdfill)"/><path class="plan" d="${path(plan)}"/><path class="fact" d="${path(fact)}" id="gd-fact"/>
      <circle class="dot" cx="${x(11)}" cy="${y(205)}" r="5"/><text class="end" x="${x(11) + 9}" y="${y(205) + 4}">€205K</text>
      <text class="axis" x="${x(11) + 9}" y="${y(175) + 4}">Plan</text>
      <line class="xh" id="gd-xh" x1="0" x2="0" y1="${T}" y2="${H - B}" opacity="0"/><circle class="dot" id="gd-hd" r="5" opacity="0"/>
      <rect id="gd-hit" x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="transparent"/></svg><div class="gd-tip" id="gd-tip"></div>`;
    const svg = host.querySelector("svg"), tip = host.querySelector("#gd-tip"), xh = host.querySelector("#gd-xh"), hd = host.querySelector("#gd-hd");
    const show = (clientX) => {
      const r = svg.getBoundingClientRect(), sx = ((clientX - r.left) / r.width) * W;
      const i = Math.max(0, Math.min(11, Math.round(((sx - L) / (W - L - R)) * 11)));
      xh.setAttribute("x1", x(i)); xh.setAttribute("x2", x(i)); xh.setAttribute("opacity", 1);
      hd.setAttribute("cx", x(i)); hd.setAttribute("cy", y(fact[i])); hd.setAttribute("opacity", 1);
      const d = fact[i] - plan[i];
      tip.innerHTML = `<b>${months[i]} 2026</b>Fact ${fmt(fact[i])} · Plan ${fmt(plan[i])}<br>${d >= 0 ? "▲" : "▼"} ${fmt(Math.abs(d))} ${d >= 0 ? "above" : "below"} plan`;
      tip.style.left = (x(i) / W) * 100 + "%"; tip.style.top = (y(fact[i]) / H) * 100 + "%"; tip.style.opacity = 1;
    };
    const hide = () => { tip.style.opacity = 0; xh.setAttribute("opacity", 0); hd.setAttribute("opacity", 0); };
    svg.addEventListener("pointermove", (e) => show(e.clientX)); svg.addEventListener("pointerleave", hide);
    // draw-in animation
    const f = host.querySelector("#gd-fact"), len = f.getTotalLength();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      f.style.strokeDasharray = len; f.style.strokeDashoffset = len;
      requestAnimationFrame(() => { f.style.transition = "stroke-dashoffset 1.6s ease"; f.style.strokeDashoffset = 0; });
    }
  }

  // pipeline bars
  const bars = document.getElementById("gd-bars");
  if (bars) {
    const max = stages[0][1];
    bars.innerHTML = stages.map(([n, v]) => `<div class="gd-barrow" title="${n}: ${fmt(v)}"><span>${n}</span><div class="gd-track"><div class="gd-fill" data-w="${(v / max) * 100}"></div></div><b>${v}</b></div>`).join("");
    requestAnimationFrame(() => bars.querySelectorAll(".gd-fill").forEach((el) => { el.style.width = el.dataset.w + "%"; }));
  }

  // table view
  const t = document.getElementById("gd-table");
  if (t) t.innerHTML = `<table><thead><tr><th>Month</th><th>Fact €K</th><th>Plan €K</th><th>vs plan</th></tr></thead><tbody>${months.map((m, i) => `<tr><td>${m}</td><td>${fact[i]}</td><td>${plan[i]}</td><td>${fact[i] - plan[i] >= 0 ? "+" : ""}${fact[i] - plan[i]}</td></tr>`).join("")}</tbody></table>`;

  // count-up on the tiles
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) document.querySelectorAll(".gd-tile strong[data-count]").forEach((el) => {
    const end = Number(el.dataset.count), pre = el.dataset.prefix || "", suf = el.dataset.suffix || "", t0 = performance.now();
    const step = (now) => { const k = Math.min(1, (now - t0) / 1200), v = Math.round(end * (1 - Math.pow(1 - k, 3))); el.textContent = pre + v.toLocaleString("en") + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
})();
