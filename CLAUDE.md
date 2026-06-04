# Infolytics Tech Hub — Website Development Spec
**Product:** Infolytics Tech Hub Limited — Company Website  
**Domain target:** GitHub Pages (free hosting) → custom domain later  
**Stack:** Pure HTML + CSS + JS — no frameworks, no build tools, no npm  
**Version:** 1.0  

---

## Project Context

Infolytics Tech Hub Limited is a Nigerian-registered technology company founded by **Olumide Johnson** — Senior SAP Analytics Consultant at Deloitte Consulting GmbH (Munich), enrolled in M.Sc. International Information Systems at FAU Erlangen-Nürnberg. The company is a side business focused on SME digitalisation in Africa.

The flagship product is **BizLedgr** — a Google Sheets + AppSheet sales and inventory management system for African trading SMEs. The first live client is **Big Mike Options**, an International Breweries liquor distributor in Lagos, Nigeria.

The website is the company's public face — used to acquire new SME clients in Lagos, demonstrate credibility, and showcase BizLedgr.

---

## File Structure

```
infolytics/
├── index.html          ← Main page (already built — see below)
├── css/
│   └── style.css       ← All styles (already built)
├── js/
│   └── main.js         ← All JavaScript (already built)
├── assets/
│   ├── images/         ← Screenshots, OG image (to be added)
│   └── favicon/        ← Favicon files (to be generated)
└── CLAUDE_SPEC.md      ← This file
```

**What exists:** `index.html`, `css/style.css`, `js/main.js` are fully built and working. Claude Code reads these files as the starting point — do NOT rebuild from scratch.

---

## Brand & Design System

```css
/* Core palette — already in style.css */
--ink:      #0A0F1E;   /* primary text */
--ink2:     #2D3451;   /* secondary text */
--ink3:     #5C6589;   /* muted text */
--accent:   #1246F0;   /* brand blue */
--accent2:  #0A34C0;   /* blue hover */
--green:    #0D9E6E;   /* success / paid */
--amber:    #D97706;   /* warning / partial */
--red:      #DC2626;   /* danger / unpaid */
```

**Fonts:**
- Headings: `Syne` (Google Fonts) — weight 800
- Body: `DM Sans` (Google Fonts) — weights 300, 400, 500

**DO NOT use:** Inter, Roboto, Arial, system fonts, purple gradients on white

---

## Current Page Sections

The `index.html` already has these sections in order:

1. **Nav** — fixed, blur backdrop, scrolled state via JS
2. **Hero** — headline, subtext, CTA buttons, hero card (BizLedgr dashboard mock)
3. **Trust bar** — technology stack logos as text
4. **About** — founder bio, certifications, stats, profile card
5. **Services** — 3 service cards on dark background
6. **How it works** — 4-step process with connecting line
7. **Product (BizLedgr)** — dark screen mock + feature list
8. **Case Study** — Big Mike Options (anonymised as "International Breweries Distributor")
9. **Pricing** — 3-tier pricing cards (₦ naira)
10. **Contact** — WhatsApp/Email/LinkedIn + contact form
11. **Footer** — logo, copyright, links

---

## Tasks for Claude Code

### Task 1 — Contact Form Integration (PRIORITY)

The contact form in `index.html` currently only shows a success message in the DOM. It needs to actually send submissions somewhere.

**Recommended approach: Formspree (free, no backend)**

Steps:
1. Go to formspree.io → create free account → create new form
2. Get the form endpoint URL (format: `https://formspree.io/f/XXXXXXXX`)
3. Update `js/main.js` `handleFormSubmit()` function — replace the TODO comment with:

```javascript
async function handleFormSubmit() {
  const name     = document.getElementById('field-name').value.trim();
  const phone    = document.getElementById('field-phone').value.trim();
  const business = document.getElementById('field-business').value.trim();
  const message  = document.getElementById('field-message').value.trim();

  if (!name || !phone || !business || !message) {
    showFormError('Please fill in all fields');
    return;
  }

  formBtn.disabled = true;
  formBtn.textContent = 'Sending...';

  try {
    const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name, phone, business, message })
    });

    if (res.ok) {
      document.getElementById('form-success').style.display = 'block';
      formBtn.textContent = '✓ Sent!';
      formBtn.style.background = '#0D9E6E';
    } else {
      showFormError('Something went wrong. Please WhatsApp us directly.');
      formBtn.disabled = false;
      formBtn.textContent = 'Send message →';
    }
  } catch (err) {
    // Fallback: open WhatsApp with pre-filled message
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
```

**Alternative: WhatsApp redirect only (even simpler)**
If Formspree setup is delayed, replace the button with a direct WhatsApp link that pre-fills the message from the form fields.

---

### Task 2 — Favicon

Create a simple favicon set in `assets/favicon/`. The favicon should be a stylised "I." (the brand mark from the nav logo) in navy blue (#0A0F1E) with accent blue (#1246F0).

Generate:
- `favicon.ico` (16x16, 32x32)
- `favicon-32x32.png`
- `favicon-16x16.png`
- `apple-touch-icon.png` (180x180)

Add to `<head>` in `index.html`:
```html
<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="assets/favicon/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="assets/favicon/apple-touch-icon.png">
```

---

### Task 3 — Open Graph / Social Preview Image

Create `assets/images/og-image.png` (1200×630px) for WhatsApp/LinkedIn link previews.

Content: Dark background (#0A0F1E), "Infolytics." logo top-left in white+blue, large headline "Turn your business data into real profit", BizLedgr tagline below, subtle grid pattern or gradient mesh in background.

Add to `<head>`:
```html
<meta property="og:image" content="https://[GITHUB-USERNAME].github.io/assets/images/og-image.png">
<meta property="og:url" content="https://[GITHUB-USERNAME].github.io">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://[GITHUB-USERNAME].github.io/assets/images/og-image.png">
```

---

### Task 4 — Floating WhatsApp Button

Uncomment and activate the WhatsApp float button code in `js/main.js`. It should:
- Appear only on mobile (screen width < 768px) OR always visible
- Be a green circle (WhatsApp green: #25D366) with a chat icon
- Fixed bottom-right, z-index 200
- Pulse animation to draw attention
- Link to `https://wa.me/2347066691211`

---

### Task 5 — BizLedgr Dedicated Page (Future)

Create `bizledgr.html` as a dedicated product page when ready. It should:
- Reuse `css/style.css` and `js/main.js`
- Deep-dive on BizLedgr features, screenshots, how it works
- Include the AppSheet mobile screenshots (to be provided)
- Have its own pricing section
- CTA linking to `index.html#contact`

Structure:
```
bizledgr/
  index.html  ← or just bizledgr.html at root
```

---

### Task 6 — Performance & SEO

Run these improvements on `index.html`:

1. **Font loading optimisation** — add `font-display: swap` to font imports
2. **Image lazy loading** — add `loading="lazy"` to any `<img>` tags added in future
3. **Structured data** — add JSON-LD for LocalBusiness:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Infolytics Tech Hub Limited",
  "description": "Business digitalisation and analytics for African SMEs",
  "telephone": "+2347066691211",
  "email": "ojohnsonolanrewaju@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "NG",
    "addressLocality": "Lagos"
  },
  "url": "https://ojohnsonolanrewaju.github.io",
  "sameAs": [
    "https://www.linkedin.com/in/olumidejohnsono/",
    "https://ojohnsonolanrewaju.github.io/"
  ]
}
</script>
```

4. **Meta robots** — add `<meta name="robots" content="index, follow">`

---

### Task 7 — GitHub Pages Deployment

Create `README.md` at root with deployment instructions:

````markdown
# Infolytics Tech Hub — Website

## Local Development

Open `index.html` directly in a browser. No build step required.

For a local server (avoids CORS issues with fonts):
```bash
python3 -m http.server 8000
# Then open http://localhost:8000
```

## GitHub Pages Deployment

1. Push all files to GitHub repository
2. Go to Settings → Pages
3. Source: Deploy from branch → main → / (root)
4. Save — site goes live at https://[username].github.io

## File Structure

- `index.html` — main page
- `css/style.css` — all styles
- `js/main.js` — all JavaScript
- `assets/` — images, favicons

## Updating Content

All content is in `index.html`. Search for section comments (e.g. `<!-- ── ABOUT ── -->`) to find the right place.

To update pricing: search for `₦` in index.html.
To update contact details: search for `2347066691211`.

## Contact Form

Currently wired to Formspree. To update the endpoint:
1. Open `js/main.js`
2. Find `formspree.io/f/YOUR_FORM_ID`
3. Replace with your actual Formspree form ID
````

---

## Constraints & Rules

1. **No build tools** — no webpack, vite, npm. Everything must work by opening `index.html` directly in a browser.
2. **No frameworks** — no React, Vue, Angular. Vanilla HTML/CSS/JS only.
3. **No external JS CDNs** — except Google Fonts (already loaded in `<head>`). Formspree is a fetch call, not a script tag.
4. **Preserve existing design system** — do not change fonts, colours, or layout structure without reason. The aesthetic is intentional.
5. **Mobile-first responsive** — test all changes at 375px, 768px, and 1200px widths.
6. **GitHub Pages compatible** — no server-side code, no `.htaccess` rewrites, no node.js.
7. **Nigerian Naira (₦)** — all pricing stays in ₦. Do not add USD.
8. **Contact details** — phone: +2347066691211, email: ojohnsonolanrewaju@gmail.com. Do not change these without instruction.
9. **Client name** — Big Mike Options is referenced in the hero card only. The case study section uses "International Breweries Distributor, Lagos" (anonymised). Maintain this distinction.
10. **Accessibility** — all form inputs must have associated `<label>` elements (already done). All external links must have `rel="noopener"`. Images must have `alt` attributes.

---

## How to Deploy to GitHub Pages (Reference)

```bash
# Option A — New repo
git init
git add .
git commit -m "Initial Infolytics website"
git remote add origin https://github.com/ojohnsonolanrewaju/infolytics.git
git push -u origin main
# Then enable Pages in repo Settings

# Option B — Add to existing ojohnsonolanrewaju.github.io repo
# Copy files into the repo, commit, and push
# The existing README.md becomes index.md — rename if needed
```

**Live URL after deployment:**
`https://ojohnsonolanrewaju.github.io` (if using the main GitHub Pages repo)  
or  
`https://ojohnsonolanrewaju.github.io/infolytics` (if using a sub-repo)

---

## Future Roadmap (Not in Scope Now)

- Custom domain: `infolyticstechhub.com` or `bizledgr.com` (~$12/year via Namecheap)
- Blog/articles section for SEO content
- BizLedgr dedicated landing page with app screenshots
- Testimonials section (once 2–3 clients are live)
- Nigerian language toggle (Yoruba/Igbo/Hausa) — Phase 3
- CMS integration (Netlify CMS or Decap) for easy content updates without touching HTML

---

*End of Infolytics Website Spec v1.0*  
*Prepared for: Infolytics Tech Hub Limited*  
*Contact: +2347066691211 · ojohnsonolanrewaju@gmail.com*
