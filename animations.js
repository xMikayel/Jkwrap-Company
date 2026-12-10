/* JK Wrap Co. — animations. Load in <head> (no defer) so content never flashes before it is hidden. */
(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return; // no JS animation: site stays fully visible

  root.classList.add('js-anim');

  d.addEventListener('DOMContentLoaded', function () {
    /* ---- scroll reveal ---- */
    var sel = [
      '.eyebrow', 'section h2', 'section .lead', '.txt > p', '.txt > h3', '.list', '.tag', '.btns',
      '.ph', '.cell', 'details', '.cats span', '.ba', '.cap', 'form', '.contact strong', '.contact p',
      '.final h2', '.final p', '.fgrid > div', '.copy'
    ].join(',');

    var items = [].filter.call(d.querySelectorAll(sel), function (el) {
      return !el.closest('.hero') && !el.closest('header');
    });

    // stagger siblings (max 4 steps so nothing feels slow)
    var counts = new Map();
    items.forEach(function (el) {
      var p = el.parentNode, n = counts.get(p) || 0;
      counts.set(p, n + 1);
      el.style.setProperty('--d', Math.min(n, 4) * 0.09 + 's');
      el.classList.add('rv');
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        el.classList.add('in');
        if (el.id === 'ba') setTimeout(function () { el.classList.add('hint'); }, 700);
        // hand control back to normal hover transitions once the reveal has finished
        setTimeout(function () {
          el.classList.remove('rv', 'in');
          el.style.removeProperty('--d');
        }, 1400);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    items.forEach(function (el) { io.observe(el); });

    /* stop the slider hint as soon as the visitor grabs it */
    var ba = d.getElementById('ba');
    if (ba) ['pointerdown', 'touchstart', 'input'].forEach(function (ev) {
      ba.addEventListener(ev, function () { ba.classList.remove('hint'); }, { passive: true });
    });

    /* ---- header shrinks slightly after scrolling ---- */
    var header = d.querySelector('header'), ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        header.classList.toggle('scrolled', window.scrollY > 40);
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  });
})();