(function () {
  var base = document.currentScript.src;
  var root = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var size = parseInt(get('pea-size'), 10) || 100;
  var contrast = get('pea-contrast') === '1';

  function apply() {
    root.style.fontSize = size + '%';
    if (contrast) root.setAttribute('data-contrast', ''); else root.removeAttribute('data-contrast');
  }
  apply();

  document.addEventListener('DOMContentLoaded', function () {
    var box = document.querySelector('.tools');
    if (!box) return;
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Ajustes de leitura');
    function add(text, label, onClick) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = text; b.setAttribute('aria-label', label);
      b.addEventListener('click', function () { onClick(b); apply(); });
      box.appendChild(b); return b;
    }
    add('A−', 'Diminuir texto', function () { size = Math.max(100, size - 12); put('pea-size', size); });
    add('A+', 'Aumentar texto', function () { size = Math.min(160, size + 12); put('pea-size', size); });
    var c = add('Contraste', 'Alto contraste', function (b) {
      contrast = !contrast; put('pea-contrast', contrast ? '1' : '0');
      b.setAttribute('aria-pressed', contrast);
    });
    c.setAttribute('aria-pressed', contrast);
  });

  // Atalhos: I início, S sobre nós, E reportar erros, A ajuda
  var pages = { i: '../main/main.html', s: '../about/about.html', e: '../report/report.html', a: '../help/help.html' };
  document.addEventListener('keydown', function (ev) {
    var t = ev.target, tag = t.tagName;
    if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable) return;
    var dest = pages[ev.key.toLowerCase()];
    if (dest) window.location.href = new URL(dest, base).href;
  });
})();
