const loader = document.querySelector('.loader');
const cursorGlow = document.querySelector('.cursor-glow');
const themeToggle = document.getElementById('theme-toggle');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');
const searchInput = document.getElementById('site-search');
const backToTop = document.getElementById('back-to-top');
const form = document.getElementById('contact-form');
const formMessage = document.querySelector('.form-message');
const tabs = document.querySelectorAll('.tab');
const tabPanels = document.querySelectorAll('.tab-panel');
const filterButtons = document.querySelectorAll('.filter-btn');
const newsCards = document.querySelectorAll('.news-card');
const facultyFilters = document.querySelectorAll('.faculty-filter');
const facultyCards = document.querySelectorAll('.faculty-card');
const galleryFilters = document.querySelectorAll('.gallery-filter');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxClose = document.getElementById('lightbox-close');
const revealItems = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('[data-counter]');
const heroImages = [
  'de_la_salle_john_bosco_college_cover.jpg'
];
let heroIndex = 0;

document.body.classList.add('loading');

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 500);
});

document.addEventListener('mousemove', (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
  cursorGlow.classList.add('active');
});

document.addEventListener('mouseleave', () => {
  cursorGlow.classList.remove('active');
});

const storedTheme = localStorage.getItem('dlsjbc-theme');
if (storedTheme === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☾';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggle.textContent = isDark ? '☾' : '☀︎';
  localStorage.setItem('dlsjbc-theme', isDark ? 'dark' : 'light');
});

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navMenu.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

searchInput.addEventListener('input', (event) => {
  const query = event.target.value.toLowerCase();
  const searchable = document.querySelectorAll('.program-card, .news-card, .faculty-card, .event-card, .info-card, .hero-card, .about-main, .portal-card');
  searchable.forEach((item) => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(query) ? '' : 'none';
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => observer.observe(item));

const runCounters = () => {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.counter);
    const duration = 1200;
    const startTime = performance.now();
    const step = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      counter.textContent = Math.floor(progress * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
};

const countersObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      runCounters();
      countersObserver.disconnect();
    }
  });
}, { threshold: 0.6 });

const statsSection = document.querySelector('.hero-stats');
if (statsSection) countersObserver.observe(statsSection);

setInterval(() => {
  heroIndex = (heroIndex + 1) % heroImages.length;
  const heroBackdrop = document.querySelector('.hero-backdrop');
  heroBackdrop.style.backgroundImage = `linear-gradient(rgba(18, 18, 18, 0.45), rgba(18, 18, 18, 0.7)), url('${heroImages[heroIndex]}')`;
}, 5000);

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((btn) => btn.classList.remove('active'));
    tabPanels.forEach((panel) => panel.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    newsCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? '' : 'none';
    });
  });
});

facultyFilters.forEach((button) => {
  button.addEventListener('click', () => {
    facultyFilters.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const dept = button.dataset.dept;
    facultyCards.forEach((card) => {
      const match = dept === 'all' || card.dataset.dept === dept;
      card.style.display = match ? '' : 'none';
    });
  });
});

galleryFilters.forEach((button) => {
  button.addEventListener('click', () => {
    galleryFilters.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.category;
    galleryItems.forEach((item) => {
      const match = category === 'all' || item.dataset.category === category;
      item.style.display = match ? '' : 'none';
    });
  });
});

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    lightboxImage.src = img.src;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
};

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', closeLightbox);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeLightbox();
});

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 700);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const countdownDate = new Date('2026-11-15T00:00:00');
const updateCountdown = () => {
  const now = new Date();
  const diff = countdownDate - now;
  if (diff <= 0) return;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
};

updateCountdown();
setInterval(updateCountdown, 1000);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name')?.toString().trim();
  const email = data.get('email')?.toString().trim();
  const subject = data.get('subject')?.toString().trim();
  const message = data.get('message')?.toString().trim();

  if (!name || !email || !subject || !message) {
    formMessage.textContent = 'Please complete every field before sending your message.';
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formMessage.textContent = 'Please enter a valid email address.';
    return;
  }

  formMessage.textContent = 'Thank you — your message has been received.';
  form.reset();
});

document.querySelectorAll('img[data-src]').forEach((img) => {
  const lazyObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });
  lazyObserver.observe(img);
});
