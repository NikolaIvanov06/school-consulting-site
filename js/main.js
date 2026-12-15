// Мобилно меню
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('main-nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// Бутон „към началото“
const toTop = document.querySelector('.to-top');
const onScroll = () => toTop.classList.toggle('is-visible', window.scrollY > 600);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Галерия от проектите: преглед на снимките на дадено училище
const lightbox = document.querySelector('.lightbox');
if (lightbox && typeof lightbox.showModal === 'function') {
  const img = lightbox.querySelector('.lightbox__img');
  const title = lightbox.querySelector('.lightbox__title');
  const counter = lightbox.querySelector('.lightbox__counter');
  const prev = lightbox.querySelector('.lightbox__nav--prev');
  const next = lightbox.querySelector('.lightbox__nav--next');
  let photos = [];
  let index = 0;
  let opener = null;

  const show = (i) => {
    index = (i + photos.length) % photos.length;
    img.src = photos[index];
    img.alt = `${title.textContent} – снимка ${index + 1}`;
    counter.textContent = `${index + 1} / ${photos.length}`;
    // предварително зареждане на следващата снимка
    if (photos.length > 1) new Image().src = photos[(index + 1) % photos.length];
  };

  document.querySelectorAll('.gallery__card').forEach((card) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const dir = card.dataset.dir;
      const count = Number(card.dataset.count);
      photos = Array.from({ length: count }, (_, i) => `${dir}/${String(i + 1).padStart(2, '0')}.jpg`);
      title.textContent = card.dataset.title;
      prev.hidden = next.hidden = photos.length < 2;
      opener = card;
      show(0);
      lightbox.showModal();
      document.body.style.overflow = 'hidden';
    });
  });

  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  lightbox.querySelector('.lightbox__close').addEventListener('click', () => lightbox.close());

  // клик извън снимката и бутоните затваря прегледа
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox__figure')) lightbox.close();
  });

  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  // плъзгане с пръст на телефон
  let touchX = null;
  lightbox.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  lightbox.addEventListener('close', () => {
    document.body.style.overflow = '';
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
}

// Текуща година във футъра
document.getElementById('year').textContent = new Date().getFullYear();
