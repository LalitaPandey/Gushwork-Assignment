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

// Hero thumbnail active state
document.querySelectorAll('.hero-thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    document.querySelectorAll('.hero-thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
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