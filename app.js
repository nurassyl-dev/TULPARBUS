// Активная ссылка в сайдбаре по секции
const links = Array.from(document.querySelectorAll(".side-link"));
const sections = links
  .map(a => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

const setActive = (id) => {
  links.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
};

const io = new IntersectionObserver((entries) => {
  // выбираем самую "видимую" секцию
  const visible = entries
    .filter(e => e.isIntersecting)
    .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];

  if (visible?.target?.id) setActive(visible.target.id);
}, { threshold: [0.2, 0.35, 0.5, 0.65] });

sections.forEach(s => io.observe(s));

// Плавный переход при клике (если надо точнее контролировать)
links.forEach(a => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", id);
  });
});

const toggle = document.querySelector('.menu-toggle');
const side = document.querySelector('.side');

toggle.addEventListener('click', () => {
  toggle.classList.toggle('active');
  side.classList.toggle('open');
});

// закрытие по клику на пункт меню
document.querySelectorAll('.side-link').forEach(link => {
  link.addEventListener('click', () => {
    toggle.classList.remove('active');
    side.classList.remove('open');
  });
});

const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  });
},{threshold:.2});

cards.forEach(card=>observer.observe(card));

document.body.classList.toggle('menu-open', side.classList.contains('open'));

let lastScroll = 0;
window.addEventListener("scroll", () => {
  const current = window.scrollY;
  document.body.classList.toggle("scroll-down", current > lastScroll);
  lastScroll = current;
});

document.querySelectorAll('.btn').forEach(btn=>{
    btn.addEventListener('mousemove', e=>{
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--x', `${e.clientX - r.left}px`);
      btn.style.setProperty('--y', `${e.clientY - r.top}px`);
    });
  });

  const sectionsAll = document.querySelectorAll('.section');

const secObserver = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if (e.isIntersecting) {
      e.target.classList.add('active', 'is-visible');
      return;
    }
    e.target.classList.remove('active');
  });
},{threshold:.2});

sectionsAll.forEach(s=>secObserver.observe(s));



const wa = document.createElement('a');
wa.href = "https://wa.me/77027730006";
wa.target = "_blank";
wa.className = "whatsapp-float";
wa.setAttribute("aria-label", "Написать в WhatsApp");

wa.innerHTML = `
<svg viewBox="0 0 32 32" aria-hidden="true">
  <path d="M19.11 17.53c-.27-.14-1.61-.8-1.86-.89-.25-.09-.43-.14-.61.14-.18.27-.7.89-.86 1.07-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.33-.81-.72-1.36-1.6-1.52-1.87-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.54-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27 0 1.34.98 2.64 1.11 2.82.14.18 1.93 2.95 4.69 4.13.66.28 1.17.45 1.57.57.66.21 1.26.18 1.73.11.53-.08 1.61-.66 1.84-1.29.23-.63.23-1.17.16-1.29-.07-.12-.25-.2-.52-.34zM16 3C8.83 3 3 8.83 3 16c0 2.82.93 5.43 2.49 7.53L3 29l5.63-2.46C10.67 27.07 13.27 28 16 28c7.17 0 13-5.83 13-13S23.17 3 16 3zm0 23.5c-2.39 0-4.6-.77-6.41-2.06l-.46-.32-3.34 1.46 1.43-3.25-.3-.47C5.74 20.02 5 18.07 5 16c0-6.08 4.92-11 11-11s11 4.92 11 11-4.92 11-11 11z"/>
</svg>
`;

document.body.appendChild(wa);
