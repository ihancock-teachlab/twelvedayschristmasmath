(function () {
  var C = window.LEVEL, DATA = C.data, SUPER_HINTS = C.superHints;
  function parseAns(v) { var t = String(v == null ? '' : v).replace(/[$,\s]/g, ''); return t === '' ? NaN : Number(t); }
  function filled(v) { return !isNaN(parseAns(v)); }
  function bad(v) { return String(v || '').trim() !== '' && !filled(v); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hintBlock(list, n) { return list.slice(0, n).map(function (t, k) { return '<p class="hint"><strong>Hint ' + (k + 1) + ':</strong> ' + esc(t) + '</p>'; }).join(''); }
  function view(r, kind) { return { d: r.d, ordinal: r.ordinal, gift: r.gift, giftLower: r.giftLower, price: r.price,
    qtyId: (kind === 'card' ? 'qty-' : 'sq-') + r.d, costId: (kind === 'card' ? 'cost-' : 'sc-') + r.d }; }
  var grid = document.getElementById('grid');
  grid.innerHTML = DATA.map(function (r) { return C.card(view(r, 'card'), esc); }).join('');
  document.getElementById('superBody').innerHTML = DATA.map(function (r) { return C.srow(view(r, 'super'), esc); }).join('');
  var cards = Array.prototype.slice.call(grid.children);
  function wireHints(box, next, hide, list) {
    var n = 0;
    function draw() { box.innerHTML = hintBlock(list, n); next.hidden = n >= list.length; next.textContent = n === 0 ? 'Need a hint?' : 'Another hint'; hide.hidden = n === 0; }
    next.addEventListener('click', function () { n = Math.min(n + 1, list.length); draw(); });
    hide.addEventListener('click', function () { n = 0; draw(); next.focus(); });
    return function () { n = 0; draw(); };
  }
  var resets = [];
  cards.forEach(function (el, i) {
    var q = el.querySelector('[data-role="qty"]'), c = el.querySelector('[data-role="cost"]');
    function upd() {
      el.className = filled(c.value) ? 'card done' : 'card';
      el.querySelector('[data-show="notNumber"]').hidden = !(bad(c.value) || bad(q.value));
      progress();
    }
    q.addEventListener('input', upd); c.addEventListener('input', upd);
    var r = wireHints(el.querySelector('[data-role="hints"]'), el.querySelector('[data-act="next"]'), el.querySelector('[data-act="hide"]'), DATA[i].hints);
    resets.push(function () { q.value = ''; c.value = ''; r(); upd(); });
  });
  resets.push(wireHints(document.getElementById('superHints'), document.getElementById('superNext'), document.getElementById('superHide'), SUPER_HINTS));
  var tin = document.getElementById('grand'), sin = document.getElementById('superGrand');
  tin.addEventListener('input', progress); sin.addEventListener('input', progress);
  function progress() {
    var n = cards.filter(function (el) { return filled(el.querySelector('[data-role="cost"]').value); }).length;
    var tOk = filled(tin.value), sOk = filled(sin.value);
    document.getElementById('totalSec').className = tOk ? 'total done' : 'total';
    document.getElementById('superSec').className = sOk ? 'super done' : 'super';
    document.getElementById('answered').textContent = n;
    document.getElementById('barfill').style.width = Math.round(n / 12 * 100) + '%';
    document.getElementById('bar').setAttribute('aria-label', n + ' of 12 days answered');
    document.querySelector('[data-show="allDone"]').hidden = !(n === 12 && tOk);
    document.querySelector('[data-show="superDone"]').hidden = !sOk;
  }
  document.querySelector('[data-act="reset"]').addEventListener('click', function () {
    resets.forEach(function (f) { f(); });
    Array.prototype.forEach.call(document.querySelectorAll('#superBody input'), function (x) { x.value = ''; });
    tin.value = ''; sin.value = ''; progress(); window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  progress();
})();
