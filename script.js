// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// FAQ Accordion
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const content = btn.nextElementSibling;
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.accordion-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.accordion-content').style.maxHeight = null;
    });

    // Open clicked if it was closed
    if (!isOpen) {
      item.classList.add('open');
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
});

// Initialize first FAQ item as open
const firstAccordion = document.querySelector('.accordion-item.open .accordion-content');
if (firstAccordion) firstAccordion.style.maxHeight = firstAccordion.scrollHeight + 'px';

// Manufacturing Process Tabs
document.querySelectorAll('.process-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const tabIndex = tab.dataset.tab;

    document.querySelectorAll('.process-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    document.querySelectorAll('.process-panel').forEach(panel => {
      panel.classList.remove('active');
      if (panel.dataset.panel === tabIndex) panel.classList.add('active');
    });
  });
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Hero thumbnail active state and image change
const heroThumbs = document.querySelectorAll('.hero-thumb');
const heroMainImg = document.querySelector('.hero-image-main img');
const imagePrevBtn = document.querySelector('.image-nav.prev');
const imageNextBtn = document.querySelector('.image-nav.next');

let currentImageIndex = 0;

imagePrevBtn.addEventListener('click', () => {
  currentImageIndex = (currentImageIndex - 1 + heroThumbs.length) % heroThumbs.length;
  const thumb = heroThumbs[currentImageIndex];
  thumb.click();
});

imageNextBtn.addEventListener('click', () => {
  currentImageIndex = (currentImageIndex + 1) % heroThumbs.length;
  const thumb = heroThumbs[currentImageIndex];
  thumb.click();
});

// Hero image zoom preview
const heroImageMain = document.querySelector('.hero-image-main');
const heroImageZoom = document.querySelector('.hero-image-zoom');
const heroImageZoomImg = heroImageZoom ? heroImageZoom.querySelector('img') : null;
const heroSection = document.querySelector('.hero');
const stickyHeader = document.getElementById('stickyHeader');
const mainNavbar = document.getElementById('mainNavbar');

function setZoomImage(src) {
  if (heroImageZoomImg) heroImageZoomImg.src = src;
}

if (heroMainImg && heroImageZoomImg) {
  setZoomImage(heroMainImg.src);
}

heroThumbs.forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    document.querySelectorAll('.hero-thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    const src = thumb.getAttribute('data-src') || thumb.querySelector('img').src;
    heroMainImg.src = src;
    setZoomImage(src);
    currentImageIndex = index;
  });
});

if (heroImageMain && heroImageZoom && heroImageZoomImg) {
  heroImageMain.addEventListener('mousemove', event => {
    const rect = heroImageMain.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    heroImageZoomImg.style.transform = `translate(-${x}%, -${y}%) scale(2)`;
  });

  heroImageMain.addEventListener('mouseenter', () => {
    heroImageZoom.classList.add('active');
  });

  heroImageMain.addEventListener('mouseleave', () => {
    heroImageZoom.classList.remove('active');
  });
}

function updateStickyHeader() {
  if (!stickyHeader || !heroSection || !mainNavbar) return;
  const threshold = Math.min(heroSection.offsetHeight, window.innerHeight) * 0.6;
  const shouldShow = window.scrollY > threshold;
  stickyHeader.classList.toggle('visible', shouldShow);
  mainNavbar.classList.toggle('with-header', shouldShow);
}

window.addEventListener('scroll', updateStickyHeader);
window.addEventListener('resize', updateStickyHeader);
updateStickyHeader();

// Request modal behavior
const requestButtons = document.querySelectorAll('.btn-primary, .btn-catalogue, .btn-expert');
const requestModalOverlay = document.getElementById('requestModalOverlay');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalSubmitBtn = document.querySelector('.modal-submit');

requestButtons.forEach(button => {
  button.addEventListener('click', () => {
    requestModalOverlay.classList.add('open');
    requestModalOverlay.setAttribute('aria-hidden', 'false');
  });
});

modalCloseBtn.addEventListener('click', () => {
  requestModalOverlay.classList.remove('open');
  requestModalOverlay.setAttribute('aria-hidden', 'true');
});

requestModalOverlay.addEventListener('click', event => {
  if (event.target === requestModalOverlay) {
    requestModalOverlay.classList.remove('open');
    requestModalOverlay.setAttribute('aria-hidden', 'true');
  }
});

if (modalSubmitBtn) {
  modalSubmitBtn.addEventListener('click', () => {
    requestModalOverlay.classList.remove('open');
    requestModalOverlay.setAttribute('aria-hidden', 'true');
  });
}

const numericOnlyInputs = document.querySelectorAll('input[data-only-digits]');
const textOnlyInputs = document.querySelectorAll('input[data-no-digits]');

numericOnlyInputs.forEach(input => {
  input.addEventListener('input', () => {
    input.value = input.value.replace(/[^0-9]/g, '');
  });
});

textOnlyInputs.forEach(input => {
  input.addEventListener('input', () => {
    input.value = input.value.replace(/[0-9]/g, '');
  });
});

// Testimonial navigation
const testimonialScroll = document.querySelector('.testimonial-scroll');
const prevBtn = document.querySelector('.testimonial-nav .prev');
const nextBtn = document.querySelector('.testimonial-nav .next');

if (prevBtn && nextBtn && testimonialScroll) {
  prevBtn.addEventListener('click', () => {
    testimonialScroll.scrollBy({ left: -400, behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', () => {
    testimonialScroll.scrollBy({ left: 400, behavior: 'smooth' });
  });
}

// Applications navigation
const appScroll = document.querySelector('.app-scroll');
const appPrevBtn = document.querySelector('.applications .testimonial-nav .prev');
const appNextBtn = document.querySelector('.applications .testimonial-nav .next');

if (appPrevBtn && appNextBtn && appScroll) {
  appPrevBtn.addEventListener('click', () => {
    appScroll.scrollBy({ left: -400, behavior: 'smooth' });
  });
  appNextBtn.addEventListener('click', () => {
    appScroll.scrollBy({ left: 400, behavior: 'smooth' });
  });
}