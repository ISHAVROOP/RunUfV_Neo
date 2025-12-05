
// ---------------------------------------------------------
// MOBILE NAV TOGGLE
// ---------------------------------------------------------
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav when clicking a link
navLinks.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    navLinks.classList.remove('open');
  }
});

// ---------------------------------------------------------
// LIGHT/DARK MODE TOGGLE
// ---------------------------------------------------------
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const rootHtml = document.documentElement;

const storedTheme = localStorage.getItem('runufv-theme');
if (storedTheme) {
  rootHtml.setAttribute('data-theme', storedTheme);
  updateThemeIcon(storedTheme);
}

function updateThemeIcon(theme) {
  if (theme === 'light') {
    themeIcon.innerHTML = `
      <path d="M21 12.8A9 9 0 0 1 11.2 3 7 7 0 1 0 21 12.8z"></path>
    `;
  } else {
    themeIcon.innerHTML = `
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2.5M12 19.5V22M4.22 4.22 5.64 5.64M18.36 18.36l1.42 1.42M2 12h2.5M19.5 12H22M4.22 19.78 5.64 18.36M18.36 5.64l1.42-1.42"></path>
    `;
  }
}

themeToggle.addEventListener('click', () => {
  const currentTheme = rootHtml.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  rootHtml.setAttribute('data-theme', newTheme);
  localStorage.setItem('runufv-theme', newTheme);
  updateThemeIcon(newTheme);
});

// ---------------------------------------------------------
// SCROLL-TRIGGERED ANIMATIONS
// ---------------------------------------------------------
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach(el => observer.observe(el));

// Staggered reveal for feature cards
function staggerReveal(containerSelector, itemSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const items = container.querySelectorAll(itemSelector);
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          items.forEach((card, index) => {
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0) scale(1)';
            }, index * 90);
          });
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 }
  );
  io.observe(container);
}

staggerReveal('#features-grid', '.feature-card');

// ---------------------------------------------------------
// FAQ ACCORDION
// ---------------------------------------------------------
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const header = item.querySelector('.faq-header');
  header.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    faqItems.forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ---------------------------------------------------------
// CONTACT FORM VALIDATION
// ---------------------------------------------------------
function attachFormValidation(formId, successId, fieldIds) {
  const form = document.getElementById(formId);
  const successMessage = document.getElementById(successId);
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    if (successMessage) successMessage.style.display = 'none';

    fieldIds.forEach(id => {
      const field = form.querySelector('#' + id);
      if (!field) return;
      const wrapper = field.closest('.form-field');
      wrapper.classList.remove('error');

      if (!field.value.trim()) {
        wrapper.classList.add('error');
        isValid = false;
      } else if (id.includes('email') && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(field.value.trim())) {
        wrapper.classList.add('error');
        isValid = false;
      }
    });

    if (isValid) {
      form.reset();
      if (successMessage) successMessage.style.display = 'block';
    }
  });
}

attachFormValidation('contact-form', 'form-success', ['name', 'email', 'type', 'message']);
attachFormValidation('signup-form', 'signup-success', ['signup-name', 'signup-email', 'signup-role']);

// ---------------------------------------------------------
// BACK TO TOP BUTTON
// ---------------------------------------------------------
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  const shouldShow = window.scrollY > 380;
  backToTop.classList.toggle('visible', shouldShow);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------------------------------------------------------
// ACTIVE NAV LINK ON SCROLL
// ---------------------------------------------------------
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let currentId = '';
  const offset = 120;

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= offset && rect.bottom >= offset) {
      currentId = section.id;
    }
  });

  navAnchors.forEach(a => {
    const hrefId = a.getAttribute('href').replace('#', '');
    a.classList.toggle('active', hrefId === currentId);
  });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();
