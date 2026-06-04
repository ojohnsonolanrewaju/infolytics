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

async function handleFormSubmit() {
  const name     = document.getElementById('field-name').value.trim();
  const phone    = document.getElementById('field-phone').value.trim();
  const business = document.getElementById('field-business').value.trim();
  const message  = document.getElementById('field-message').value.trim();

  if (!name || !phone || !business || !message) {
    showFormError('Please fill in all fields');
    return;
  }

  const errEl = document.getElementById('form-error');
  if (errEl) errEl.style.display = 'none';

  formBtn.disabled = true;
  formBtn.textContent = 'Sending...';

  try {
    const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name, phone, business, message })
    });

    if (res.ok) {
      formSuccess.style.display = 'block';
      formBtn.textContent = '✓ Sent!';
      formBtn.style.background = '#0D9E6E';
    } else {
      showFormError('Something went wrong. Please WhatsApp us directly.');
      formBtn.disabled = false;
      formBtn.textContent = 'Send message →';
    }
  } catch (err) {
    const wa = `https://wa.me/2347066691211?text=${encodeURIComponent(
      `Hi, I'm ${name}. Business: ${business}. Phone: ${phone}. ${message}`
    )}`;
    window.open(wa, '_blank');
    formBtn.disabled = false;
    formBtn.textContent = 'Send message →';
  }
}

function showFormError(msg) {
  const err = document.getElementById('form-error') || (() => {
    const el = document.createElement('div');
    el.id = 'form-error';
    el.style.cssText = 'margin-top:10px;padding:10px 14px;background:rgba(220,38,38,0.15);border-radius:8px;color:#F87171;font-size:13px;font-weight:600';
    document.querySelector('.form-btn').after(el);
    return el;
  })();
  err.textContent = msg;
  err.style.display = 'block';
}

window.handleFormSubmit = handleFormSubmit;

/* ── WHATSAPP FLOAT BUTTON ── */
const waFloat = document.createElement('a');
waFloat.href = 'https://wa.me/2347066691211';
waFloat.target = '_blank';
waFloat.rel = 'noopener';
waFloat.setAttribute('aria-label', 'Chat on WhatsApp');
waFloat.className = 'wa-float';
waFloat.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="28" height="28" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;
document.body.appendChild(waFloat);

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
