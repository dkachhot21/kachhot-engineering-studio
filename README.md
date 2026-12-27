# Kachhot Engineering Studio (KES)

Modern, zero-backend static website for **Kachhot Engineering Studio (KES)** — a principal-led structural steel consultancy and detailing studio (4+ years' hands-on experience across planning, design, detailing, and manual checking, supported by a small dedicated team in Rajasthan, India) serving **US, India, Australia, and UK** clients.

Built with **HTML5 + Vanilla CSS + Vanilla ES Modules** (no build step, no backend) and deployed automatically via **GitHub Pages**.

---

## 1. Industry Website Benchmark Summary

Before designing this site, three established India-based structural steel detailing, CAD, and BIM service websites were benchmarked anonymously for content, UX, trust signals, and visual polish:

| Benchmark | Positioning & Palette | Effective Patterns Kept | Outdated Pitfalls Avoided |
| :--- | :--- | :--- | :--- |
| **Firm A — Global CAD/BIM Outsourcing** | Multi-region structural CAD, BIM, and steel detailing; dark charcoal, green, and white. | Clear buyer-role framing (engineers, fabricators, erectors, GCs, architects); concise experience metrics; transparent commercial overview of billing models and payment methods. | Broken raw CMS shortcodes on the homepage; hero copy placed over busy 3D steel with no contrast scrim or CTA; overlapping floating buttons; 35-dot carousels and raw slug captions; generic placeholder avatars; bloated SEO blogs. |
| **Firm B — Boutique Multi-Region Detailing** | Steel detailing, estimation, BIM, and connection engineering; off-white canvas, warm orange-red gradient, charcoal bars. | Clear international contact framing; prominent **Request a Quote** action; explicit technical deliverables (`Tekla`, `ABM`, `DSTV/CNC/DXF/KSS/IFC/CIS2/VRML`); standards & software strip. | Broken staging links/images causing blank slides; empty dropdowns; outdated copyright year; grammar issues and leaked image filenames; repeated watermarked logos. |
| **Firm C — Established Single-Page Detailing** | Single-page steel detailing and connection design studio; deep navy, bright blue, and light gray. | Sample drawing deliverables; strong QA differentiator (**manual checking** of shop drawings); code compliance (`AISC`, `OSHA`), RFI tracking (`Tekla EPM`), and connection design positioning; authentic workspace imagery. | Clipped hero animations; stale experience stats flashing `0+`; unlabeled sample download links with no context; heavy modal-only `#` links; missing direct phone/location info. |

### Common Industry Expectations
1. **Core value proposition:** accurate, fabrication-ready shop and erection drawings, fast turnaround, code compliance, and CNC/BIM-ready deliverables.
2. **Primary buyers:** steel fabricators, erectors, general contractors, structural engineering firms, and architects.
3. **Key trust pillars:** software proficiency (`Tekla`, `SDS/2`, `Revit`, `AutoCAD`), international code fluency (`AISC`, `OSHA`, `AS 4100`, `BS EN 1993`, `IS 800`), sample project dossiers, and quick response SLAs.
4. **Tailored for a Principal + Small Team:** emphasizes single-point accountability — one engineer planning, designing, modeling, detailing, and personally checking alongside a nimble production team, with clear timezone overlap across India, US, Australia, and UK.

---

## 2. Design System — Option A: Corten & Vellum (Light & Dark)

- **Light Mode:** Warm cotton-vellum paper canvas (`#F3EFE7` / `#ECE5D8` contrast bands / `#FAF7F1` lifted sheets), dark slate ink (`#181B20`), weathered terracotta primer accent (`#B44F3E`).
- **Dark Mode:** Deep forged charcoal canvas (`#13161B` / `#0E1116` contrast bands / `#21262F` lifted sheets), warm ivory ink (`#F0EAE0`), softened terracotta accent (`#E28370`).
- **Procedural Textures:** Inline SVG `feTurbulence` cotton-paper and matte-slate grain overlays (zero external texture files).
- **Typography:** `Space Grotesk` (display/headings), `Plus Jakarta Sans` (body), `JetBrains Mono` (codes, tonnage, file formats, metadata) with fluid `clamp()` sizing (`max <= 2.5× min`).
- **Fluid Scrolling:** Pure native browser scrolling (zero magnetic snapping), paired with a subtle top scroll-progress datum bar, shrinking sticky header, and lightweight `requestAnimationFrame` chapter-rail tracking.
- **Interactive Curtain:** Drag, tap, or use arrow keys directly on the **Model-to-Sheet** image plate (no cluttered range slider chrome).

---

## 3. File Structure

```text
kachhot-dnd/
├── index.html                      # Semantic HTML5 entry, theme meta/FOUC guard, native <dialog> drawers
├── README.md                       # Benchmark summary, customization & GitHub Pages guide
├── scripts/
│   └── validate.py                 # Static CI audit (HTML, a11y, theme, 5-field form, assets)
├── .github/workflows/pages.yml     # Test → Deploy → Weekly Keep-Alive health check
└── assets/
    ├── css/
    │   ├── tokens.css              # Light/Dark Corten & Vellum tokens, textures, scrollbar colors
    │   ├── layout.css              # Fluid scrolling, responsive header, theme toggle, chapter rail
    │   └── components.css          # Interactive components, dialogs, curtain plate, email form
    ├── js/
    │   ├── site-config.js          # Single place to edit brand, contact, WhatsApp, email, endpoint
    │   ├── data.js                 # Regions, services, workflow, project dossiers, timezones
    │   └── app.js                  # Theme switcher, fluid rail sync, dialogs, filters, email enquiry
    └── images/                     # Cohesive generated structural steel visuals
```

---

## 4. Customizing Before Going Live

Open `assets/js/site-config.js` and update the placeholder values:

```js
export const SITE_CONFIG = {
  brandName: 'Kachhot Engineering Studio',
  shortName: 'KES',
  tagline: 'Kachhot Designers & Detailers',
  foundedYear: 2022,                  // Automatically computes "4+ Years"
  principalName: 'Your Full Name',    // Replace with your name
  city: 'Rajasthan, India',           // Studio location
  whatsappNumber: '919000000000',     // Digits only, with country code (no + or spaces)
  email: 'hello@kachhotengineering.example',
  formEndpoint: '',                   // Optional: FormSubmit / Web3Forms URL for silent email submit
  // ...
};
```

### Theme Switcher & Scrollbar
- Initial theme follows the visitor's OS preference (`prefers-color-scheme`), with zero flash of wrong theme.
- Both the **hero** and every inner band visibly switch between **Light** (cotton vellum) and **Dark** (cast matte slate).
- Manual toggles persist in `localStorage` (`color-scheme`); switching back to match the OS clears the stored key so the site tracks OS changes again.
- Root scrollbars match the active theme via `scrollbar-color` / `scrollbar-width: thin` (plus a legacy `::-webkit-scrollbar` fallback and high-contrast `@media (prefers-contrast: more)` support).

### Email-Only Enquiry Form & Separate WhatsApp Button
- The enquiry form asks for only **5 fields**: **Name**, **Email**, **Company**, **Region**, and **Details for enquiry**.
- Submitting sends to **email only**:
  - **Default (Zero Setup):** opens the visitor's email client (`mailto:`) pre-addressed with subject and formatted enquiry.
  - **FormSubmit + reCAPTCHA (Built-In, Free):** once `CONTACT_EMAIL` is set in Repository Variables (or `email` in `site-config.js`), the form automatically submits to `https://formsubmit.co/<email>` via standard POST with **Google reCAPTCHA enabled (`_captcha="true"`)**, a clean table email layout, honeypot (`_honey`), and automatic return confirmation banner (`?enquiry=sent`). On the first submission, FormSubmit sends a 1-time activation email — click Confirm and optionally replace `FORM_ENDPOINT` with the hashed alias URL they email you so your address stays hidden in markup.
  - **Custom SMTP (Private Server-Side Credentials):** static GitHub Pages sites **cannot** open SMTP connections or hide passwords — **never** inject SMTP credentials from GitHub Secrets into client JS. For custom SMTP (`Gmail` / `Brevo` / `Resend` / `SMTP2GO`), deploy a tiny free serverless relay (e.g., Cloudflare Worker or Vercel Function) and set `FORM_ENDPOINT` to that relay's HTTPS URL.
- **WhatsApp** is handled separately via standalone **Chat on WhatsApp** redirect buttons (inside the direct contact card and docked bottom-right) opening `https://wa.me/<whatsappNumber>`.

### Configuring Contact Info via GitHub Repository Variables (Recommended)
To keep your real phone/email out of Git commits, set **Variables** (not Secrets, since these values are intentionally public on the website) under **Settings → Secrets and variables → Actions → Variables**. The deploy workflow automatically injects any set variable into `assets/js/site-config.js`:

| Repository Variable | Maps To | Example |
| :--- | :--- | :--- |
| `CONTACT_EMAIL` | `email` | `hello@yourdomain.com` *(auto-enables FormSubmit + reCAPTCHA)* |
| `WHATSAPP_NUMBER` | `whatsappNumber` | `919876543210` *(digits only)* |
| `DISPLAY_PHONE` | `displayPhone` | `+91 98765 43210` |
| `SITE_CITY` | `city` | `Rajasthan, India` |
| `FORM_ENDPOINT` | `formEndpoint` | `https://formsubmit.co/<hashed-alias>` *(optional override)* |

> **Tip on Attachments:** Static sites cannot store binary CAD files directly. Visitors can paste a Google Drive / WeTransfer / Dropbox link in the enquiry details or attach PDFs/DWGs directly inside the opened email draft.

---

## 5. Automated Testing, Deployment & Keep-Alive (GitHub Pages)

The included `.github/workflows/pages.yml` runs three stages automatically:
1. **`test`:** runs `node --check` on all JS modules, executes `python3 scripts/validate.py`, and smoke-tests local HTTP `200` responses for core files. Runs on every push, PR, manual trigger, and weekly schedule.
2. **`deploy`:** deploys to GitHub Pages from `main` **only after `test` passes** so broken changes never overwrite the live site.
3. **`healthcheck`:** verifies the live GitHub Pages URL returns `HTTP 200` (with 3 retries) after each deploy and every Monday at `04:17 UTC` via cron. *(If using a custom domain, set repository variable `SITE_URL` under **Settings → Secrets and variables → Actions → Variables**.)*

> **Note on "never goes down":** GitHub Pages static hosting is always on via GitHub's CDN — it does not sleep or spin down. GitHub automatically pauses scheduled cron workflows after **60 days with zero repository activity**; any commit or clicking *Enable workflow* in the **Actions** tab restores the weekly check.

### Local Verification & Preview
```bash
cd kachhot-dnd
node --check assets/js/site-config.js assets/js/data.js assets/js/app.js
python3 scripts/validate.py
python3 -m http.server 8080
```
