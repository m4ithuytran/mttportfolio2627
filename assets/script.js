(function () {
  var d = document, root = d.documentElement, $ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cuộn mượt chỉ bật sau khi trang tải xong, để mở link có #mục là tới ngay
  addEventListener('load', function () { setTimeout(function () { root.classList.add('smooth'); }, 300); });

  // Menu điện thoại
  var burger = d.querySelector('.burger'), menu = d.querySelector('.menu');
  function toggle(open) { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); }
  burger.addEventListener('click', function () { toggle(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) toggle(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  d.addEventListener('click', function (e) { if (!e.target.closest('.top')) toggle(false); });

  // Đánh dấu mục đang đọc
  function spy(links, offset) {
    var items = links.map(function (a) { return { a: a, el: d.getElementById(a.hash.slice(1)) }; }).filter(function (i) { return i.el; });
    var last;
    return function () {
      var cur = null;
      items.forEach(function (i) { if (i.el.getBoundingClientRect().top <= offset) cur = i; });
      if (innerHeight + scrollY >= root.scrollHeight - 4 && links === mainLinks) cur = items[items.length - 1];
      if (cur === last) return;
      if (last) last.a.removeAttribute('aria-current');
      if (cur) {
        cur.a.setAttribute('aria-current', 'true');
        var box = cur.a.parentNode;
        if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: cur.a.offsetLeft - box.clientWidth / 2 + cur.a.offsetWidth / 2, behavior: still ? 'auto' : 'smooth' });
      }
      last = cur;
    };
  }
  var mainLinks = $('.menu a'), spies = [spy(mainLinks, 140), spy($('.sub a'), 180)], tick = false;
  function run() { tick = false; spies.forEach(function (f) { f(); }); }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  run();

  // Đổi ngôn ngữ mà vẫn ở đúng mục đang đọc
  $('.lang a').forEach(function (a) {
    a.addEventListener('click', function () {
      var cur = $('.menu a[aria-current]')[0], sub = $('.sub a[aria-current]')[0];
      var h = cur ? cur.hash : ''; if (h === '#experience' && sub) h = sub.hash;
      a.href = a.getAttribute('href').split('#')[0] + h;
    });
  });

  // Trồi lên nhẹ khi cuộn tới
  if ('IntersectionObserver' in window && !still) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -7% 0px' });
    $('.hero .wrap>*,.sec>.wrap>*,.contact .wrap>*,.close').forEach(function (el) { el.classList.add('rise'); io.observe(el); });
  }

  // Xem ảnh lớn và phát video
  var box = d.querySelector('dialog'), slot = box.querySelector('div');
  function close() { box.close(); }
  $('a.ph').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!box.showModal || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); var el;
      if (a.classList.contains('vid')) {
        el = d.createElement('video'); el.controls = true; el.playsInline = true; el.autoplay = true; el.poster = a.querySelector('img').src; el.src = a.href;
      } else { el = d.createElement('img'); el.src = a.href; el.alt = a.querySelector('img').alt; }
      slot.replaceChildren(el); box.showModal(); d.body.style.overflow = 'hidden';
    });
  });
  box.querySelector('button').addEventListener('click', close);
  box.addEventListener('click', function (e) { if (!e.target.closest('video,img,button')) close(); });
  box.addEventListener('close', function () { slot.replaceChildren(); d.body.style.overflow = ''; });

  // Số đầy đủ khi rê chuột hoặc chạm vào biểu đồ
  var tip = d.createElement('div'); tip.className = 'tip'; tip.hidden = true; d.body.appendChild(tip);
  d.addEventListener('pointerover', function (e) {
    var t = e.target.closest('[data-tip]'); tip.hidden = !t; if (!t) return;
    tip.textContent = t.dataset.tip; var r = t.getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, r.left + r.width / 2 - tip.offsetWidth / 2)) + 'px';
    tip.style.top = Math.max(8, r.top - tip.offsetHeight - 30) + 'px';
  });
  addEventListener('scroll', function () { tip.hidden = true; }, { passive: true });
})();
