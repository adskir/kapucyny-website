// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
if (reveals.length) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  reveals.forEach(r => obs.observe(r));
}

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');
if (navToggle && navList) {
  navToggle.addEventListener('click', () => navList.classList.toggle('open'));
}

// Dropdown tap-to-open on mobile: the caret button toggles the submenu,
// the link itself always navigates normally (both on mobile and desktop) —
// keeps behavior predictable instead of overloading one tap target with two jobs.
document.querySelectorAll('.nav-item').forEach(item => {
  const caret = item.querySelector('.nav-caret');
  if (!caret) return;
  caret.setAttribute('aria-expanded', 'false');
  caret.addEventListener('click', (e) => {
    e.preventDefault();
    const willOpen = !item.classList.contains('open');
    // close any other open submenu so only one is expanded at a time
    document.querySelectorAll('.nav-item.open').forEach(other => {
      if (other !== item) {
        other.classList.remove('open');
        const c = other.querySelector('.nav-caret');
        if (c) c.setAttribute('aria-expanded', 'false');
      }
    });
    item.classList.toggle('open', willOpen);
    caret.setAttribute('aria-expanded', String(willOpen));
    caret.blur();
  });
});

// Netlify Forms success handling (progressive enhancement)
const vocForm = document.getElementById('vocForm');
if (vocForm) {
  vocForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const data = new FormData(vocForm);
    fetch('/', { method: 'POST', body: data })
      .then(() => {
        vocForm.style.display = 'none';
        const success = document.getElementById('successMsg');
        if (success) success.classList.add('show');
      })
      .catch(() => { vocForm.submit(); });
  });
}

// Lightbox для фотагалерэй навін: націск на мініяцюру — буйнае фота,
// стрэлкі / свайп — гартанне, Esc або націск па фоне — закрыць.
(function () {
  const links = Array.from(document.querySelectorAll('a[data-lightbox]'));
  if (!links.length) return;
  const box = document.createElement('div');
  box.className = 'lb'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Прагляд фота');
  box.innerHTML = '<img alt=""><button class="lb-prev" aria-label="Папярэдняе фота">‹</button><button class="lb-next" aria-label="Наступнае фота">›</button><button class="lb-close" aria-label="Закрыць">×</button><div class="lb-count"></div>';
  document.body.appendChild(box);
  const img = box.querySelector('img'), count = box.querySelector('.lb-count');
  let i = 0, lastFocus = null;
  function show(n) {
    i = (n + links.length) % links.length;
    img.src = links[i].getAttribute('href');
    const t = links[i].querySelector('img'); img.alt = t ? t.alt : '';
    count.textContent = (i + 1) + ' / ' + links.length;
    // загадзя падгрузіць суседнія фота
    [i + 1, i - 1].forEach(k => { const l = links[(k + links.length) % links.length]; if (l) { const p = new Image(); p.src = l.getAttribute('href'); } });
  }
  function open(n) { lastFocus = document.activeElement; show(n); box.hidden = false; document.body.style.overflow = 'hidden'; box.querySelector('.lb-close').focus(); }
  function close() { box.hidden = true; img.src = ''; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  links.forEach((a, n) => a.addEventListener('click', e => { e.preventDefault(); open(n); }));
  box.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); show(i - 1); });
  box.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); show(i + 1); });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  let x0 = null;
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
  });
})();
