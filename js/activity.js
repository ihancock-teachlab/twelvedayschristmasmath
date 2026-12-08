(function () {
  var C = window.LEVEL, MODE = C.mode, DEC = C.dec, DATA = C.data;
  function fmt(n) {
    var s = DEC ? n.toFixed(2) : String(Math.round(n));
    var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return '$' + p.join('.');
  }
  function parseAns(v) { var t = String(v == null ? '' : v).replace(/[$,\s]/g, ''); return t === '' ? NaN : Number(t); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var grid = document.getElementById('grid');
  var inputs = [];
  function eqFor(i) {
    var r = DATA[i];
    if (MODE === 'add') {
      var pv = i > 0 ? parseAns(inputs[i - 1] && inputs[i - 1].value) : NaN;
      var prev = i === 0 ? '$0' : (!isNaN(pv) ? fmt(pv) : '(your Day ' + i + ' total)');
      return prev + ' + ' + fmt(r.cost) + ' = ?';
    }
    return r.d + ' × ' + fmt(r.price) + ' = ?';
  }
  grid.innerHTML = DATA.map(function (r, i) {
    var v = { d: r.d, gift: r.gift, priceLine: r.priceLine, eq: esc(eqFor(i)), inputId: 'ans-' + r.d,
      label: MODE === 'add' ? 'Your total after Day ' + r.d : 'Your answer for Day ' + r.d };
    return C.card(v, esc);
  }).join('');
  var cards = Array.prototype.slice.call(grid.children);
  cards.forEach(function (el) { inputs.push(el.querySelector('[data-role="input"]')); });
  function refresh(i) {
    var el = cards[i], raw = inputs[i].value, ok = !isNaN(parseAns(raw));
    el.className = ok ? 'card done' : 'card';
    el.querySelector('[data-show="notNumber"]').hidden = !(raw.trim() !== '' && !ok);
    if (MODE === 'add' && cards[i + 1]) cards[i + 1].querySelector('[data-role="eq"]').textContent = eqFor(i + 1);
  }
  cards.forEach(function (el, i) {
    var shown = 0, hints = DATA[i].hints;
    var box = el.querySelector('[data-role="hints"]'), next = el.querySelector('[data-act="next"]'), hide = el.querySelector('[data-act="hide"]');
    function draw() {
      box.innerHTML = hints.slice(0, shown).map(function (t, k) { return '<p class="hint"><strong>Hint ' + (k + 1) + ':</strong> ' + esc(t) + '</p>'; }).join('');
      next.hidden = shown >= hints.length; next.textContent = shown === 0 ? 'Need a hint?' : 'Another hint';
      hide.hidden = shown === 0;
    }
    next.addEventListener('click', function () { shown = Math.min(shown + 1, hints.length); draw(); });
    hide.addEventListener('click', function () { shown = 0; draw(); next.focus(); });
    inputs[i].addEventListener('input', function () { refresh(i); progress(); });
    el._reset = function () { shown = 0; draw(); };
  });
  var tin = document.getElementById('grand'), sec = document.getElementById('totalSec');
  tin.addEventListener('input', progress);
  function progress() {
    var n = inputs.filter(function (x) { return !isNaN(parseAns(x.value)); }).length;
    var tOk = !isNaN(parseAns(tin.value));
    sec.className = tOk ? 'total done' : 'total';
    document.getElementById('answered').textContent = n + ' of 12 days answered';
    document.getElementById('barfill').style.width = Math.round(n / 12 * 100) + '%';
    document.getElementById('bar').setAttribute('aria-label', n + ' of 12 days answered');
    document.querySelector('[data-show="allDone"]').hidden = !(n === 12 && tOk);
  }
  document.querySelector('[data-act="reset"]').addEventListener('click', function () {
    inputs.forEach(function (x, i) { x.value = ''; refresh(i); cards[i]._reset(); });
    tin.value = ''; progress(); window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  progress();
})();
