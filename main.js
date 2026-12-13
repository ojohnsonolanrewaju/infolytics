/* ═══════════════════════════════════════════════════════════
   Infolytics Tech Hub Limited — Main JavaScript
   Version: 1.0
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ── NAV SCROLL STATE ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── SMOOTH ACTIVE NAV ── */
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

/* ── CONTACT FORM ── */
const formBtn = document.querySelector('.form-btn');
const formSuccess = document.getElementById('form-success');

function handleFormSubmit() {
  const name     = document.querySelector('.form-input[placeholder*="name"]')?.value?.trim();
  const phone    = document.querySelector('.form-input[placeholder*="234"]')?.value?.trim();
  const business = document.querySelector('.form-input[placeholder*="FMCG"]')?.value?.trim();
  const message  = document.querySelector('.form-textarea')?.value?.trim();

  // Basic validation — all fields required
  if (!name || !phone || !business || !message) {
    formBtn.textContent = 'Please fill all fields';
    formBtn.style.background = '#D97706';
    setTimeout(() => {
      formBtn.textContent = 'Send message →';
      formBtn.style.background = '';
    }, 2000);
    return;
  }

  // Open WhatsApp with the message pre-filled (no backend or email needed)
  const wa = `https://wa.me/2347066691211?text=${encodeURIComponent(
    `Hi, I'm ${name}. Business: ${business}. Phone: ${phone}. ${message}`
  )}`;
  window.open(wa, '_blank', 'noopener');

  formSuccess.style.display = 'block';
  formBtn.textContent = '✓ Opening WhatsApp...';
  formBtn.style.background = '#0D9E6E';
  setTimeout(() => {
    formBtn.textContent = 'Send message →';
    formBtn.style.background = '';
  }, 4000);
}

// Attach to global scope so onclick="handleFormSubmit()" in HTML works
window.handleFormSubmit = handleFormSubmit;

/* ── WHATSAPP FLOAT BUTTON (optional — add button in HTML if desired) ──
   Uncomment to add a floating WhatsApp CTA button on mobile.

const waFloat = document.createElement('a');
waFloat.href = 'https://wa.me/2347066691211';
waFloat.target = '_blank';
waFloat.innerHTML = '💬';
waFloat.style.cssText = `
  position: fixed; bottom: 24px; right: 24px; z-index: 200;
  width: 52px; height: 52px; border-radius: 50%;
  background: #25D366; color: white;
  display: flex; align-items: center; justify-content: center;
  font-size: 24px; text-decoration: none;
  box-shadow: 0 4px 20px rgba(37,211,102,0.4);
  transition: transform 0.2s;
`;
waFloat.addEventListener('mouseenter', () => waFloat.style.transform = 'scale(1.1)');
waFloat.addEventListener('mouseleave', () => waFloat.style.transform = 'scale(1)');
document.body.appendChild(waFloat);
*/

/* ── ANALYTICS PLACEHOLDER ──
   When you add Google Analytics or Plausible, replace this block.

// Google Analytics 4:
// window.dataLayer = window.dataLayer || [];
// function gtag(){dataLayer.push(arguments);}
// gtag('js', new Date());
// gtag('config', 'G-XXXXXXXXXX');

// Plausible (privacy-friendly, free self-host option):
// Add to <head>: <script defer data-domain="infolytics.com.ng" src="https://plausible.io/js/script.js"></script>
*/
