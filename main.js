// ─── Pixiedust Canvas ────────────────────────────────────
const canvas = document.getElementById('dustCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
let animFrame;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() { this.reset(true); }
  reset(init = false) {
    this.x = Math.random() * canvas.width;
    this.y = init ? Math.random() * canvas.height : canvas.height + 10;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedY = -(Math.random() * 0.6 + 0.2);
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.6 + 0.2;
    this.decay = Math.random() * 0.003 + 0.001;
    this.twinkle = Math.random() * Math.PI * 2;
    this.twinkleSpeed = Math.random() * 0.04 + 0.01;
    // gold or rose tint
    this.hue = Math.random() > 0.5 ? '201,169,110' : '232,196,196';
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.twinkle += this.twinkleSpeed;
    this.opacity -= this.decay;
    if (this.opacity <= 0 || this.y < -10) this.reset();
  }
  draw() {
    const alpha = this.opacity * (0.7 + 0.3 * Math.sin(this.twinkle));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.hue},${alpha})`;
    ctx.fill();
  }
}

function initParticles(count = 90) {
  particles = Array.from({ length: count }, () => new Particle());
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  animFrame = requestAnimationFrame(animate);
}

resize();
initParticles();
animate();

window.addEventListener('resize', () => {
  resize();
  particles.forEach(p => { p.x = Math.random() * canvas.width; });
});

// Stop animating when hero leaves viewport (perf)
const heroObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      if (!animFrame) { animate(); }
    } else {
      cancelAnimationFrame(animFrame);
      animFrame = null;
    }
  });
}, { threshold: 0 });
heroObserver.observe(document.querySelector('.hero'));


// ─── Nav scroll effect ────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


// ─── Mobile menu ─────────────────────────────────────────
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// ─── Scroll-triggered fade-up for sections ────────────────
const revealEls = document.querySelectorAll(
  '.service-card, .review-card, .about__text, .about__visual, .contact__info, .contact__map'
);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.animationDelay = `${i * 0.07}s`;
      e.target.classList.add('fade-up');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));


// ─── Hero content animation on load ──────────────────────
window.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.hero__eyebrow, .hero__title, .hero__sub, .hero__actions, .hero__rating');
  items.forEach((el, i) => {
    el.classList.add('fade-up');
    el.style.animationDelay = `${0.1 + i * 0.15}s`;
  });
});
