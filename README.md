# Kachhot Engineering Studio (KES)

Modern, zero-backend static website for **Kachhot Engineering Studio (KES)** — a principal-led structural steel consultancy and detailing studio (4+ years' hands-on experience across planning, design, detailing, and manual checking, supported by a small dedicated team in India) serving **US, India, Australia, and UK** clients.

Built with **HTML5 + Vanilla CSS + Vanilla ES Modules** (no build step, no backend) and ready to host directly on **GitHub Pages**.

---

## 1. Competitive Website Analysis

Before designing this site, three established India-based structural steel detailing / CAD / BIM firms were audited for content, UX, trust signals, and visual polish:

- [7ces.com](https://7ces.com/) — *7Continents Engineering Solutions* (Ahmedabad + NSW, Australia)
- [amsiman.com](https://amsiman.com/) — *Amsiman Engineering Services* (Hyderabad + Austin, TX LLC)
- [pdeindia.in](https://pdeindia.in/) — *Precision Design & Engineering (P) Ltd. India* (Jaipur, est. 2008)

### Individual Summaries

| Website | Positioning & Palette | What Works Well | Dated / Broken Issues Found |
| :--- | :--- | :--- | :--- |
| **[7ces.com](https://7ces.com/)** | Global CAD, BIM & steel detailing outsourcing; dark charcoal (`#1e1e1e`), bright green (`#4caf50`), white. | Clear buyer-role cards (*To Whom We Serve*: engineers, fabricators, erectors, GCs, architects); upfront stats (`20+ yrs`, `500+ projects`, `18+ countries`); transparent `/pricing/` page covering hourly vs. man-month billing and payment methods. | Raw WordPress shortcode leaking in *Latest News* (`[recent_post_carousel design="design-1" limit="20"]`); hero text directly over busy 3D steel with no scrim or CTA; overlapping floating `"Get A Quote"` button + red scroll-top + WhatsApp pill; 35 pagination dots and slugified captions (`Steel-Shop-Drawings`, `Industry-Structure-Aus`); identical cartoon testimonial avatars; typos (`"7Continets"`); spammy blog comment counts. |
| **[amsiman.com](https://amsiman.com/)** | Boutique steel detailing, BIM, CAD & PE-stamped engineering; off-white, burnt-orange-to-maroon gradient (`#e85d2a` → `#b72b2b`), charcoal (`#111`). | High-trust North American framing (Austin TX address, US phone `+1-281-936-1406`, `"24/7 SUPPORT"`); prominent **Request For Quote** link; detailed technical deliverables (`Tekla`, `ABM`, `DSTV/CNC/DXF/KSS/IFC/CIS2/VRML`); *Standards & Softwares* logo bar; split-screen hero with clean 3D Tekla model. | Broken staging URLs (`t4s.62e.myftpupload.com`) causing `ERR_CONNECTION_CLOSED` and blank gray hero slides after slide 1; empty `Samples ▾` dropdown (`#`); outdated `Copyright © 2021`; grammar/copy issues (`"We specialized in..."`, `"PREPERATION OF MASTERS"`); raw image filenames shown as captions (`WhatsApp Image 2021-07-20...`, `10-shutterstock_...`); repeated logo 3× + watermark. |
| **[pdeindia.in](https://pdeindia.in/)** | Established steel detailing & connection design (est. 2008); deep navy (`#04132a`), cyan-blue (`#0095eb`), light gray (`#f4f7fa`), single-page modal layout. | Strongest technical trust signal: 6 downloadable sample PDFs (`/PDF/1.pdf`–`6.pdf`); clear QA differentiator (**manual checking** of shop drawings); AISC/OSHA, Tekla EPM RFI tracking, and Descon/SDS/2 connection design; real team/office photos (*Life at PDE India*). | Hero slide 2 animated headline clipped on left (`"ngineering"`); stale stats (`"10+ Years"` despite operating since 2008; `0+` pre-animation flash) and `Copyright © 2025`; generic sample labels (`Download PDF 1`–`6`) with no project context; `#` modal links with weak SEO/shareability; no phone/address in header or footer; typos (`"Life atPDE India"`, `"We At PDE has"`, `"an exceptional deliverables"`). |

### Common Patterns Across All Three
1. **Same core value proposition:** accurate, fabrication-ready shop and erection drawings, fast turnaround, code compliance, and CNC/BIM-ready output packages.
2. **Same target buyers:** steel fabricators, erectors, general contractors, structural engineering firms, and architects.
3. **Same trust pillars:** years of experience, software proficiency (`Tekla`, `SDS/2`, `Revit`, `AutoCAD`), international code fluency (`AISC`, `OSHA`, `NISD`, `AS 4100`, `BS EN`, `IS 800`), sample drawings/portfolio, and quick response promises.
4. **Same outdated web habits:** auto-playing carousels, cluttered floating widgets, dense walls of text instead of scannable deliverables, broken/abandoned sections, raw filenames/slugs, uncropped stock imagery, and stale copyrights.

### Modern Blueprint Applied Here
- **Kept & upgraded:** Sample drawings transformed into textured vellum cards opening a native `<dialog>` dossier; monochrome software/code strip paired with an interactive `US / IN / AU / UK` region switcher; manual QA checking elevated into a dedicated lifecycle step; clear engagement models (*Per-Ton*, *Lump-Sum*, *Hourly*, *Dedicated Seat*); WhatsApp & email inquiry access without intrusive overlapping buttons.
- **Removed:** Auto-playing carousels, `0+` static counters (experience and copyright year compute dynamically), bloated SEO blog clutter, stock hard-hat clichés, broken `#` dead links, and backend dependencies.
- **Tailored for a Principal + Small Team:** Emphasizes single-point accountability — one engineer planning, designing, modeling, detailing, and personally checking alongside a nimble production team, with clear timezone overlap across India, US, Australia, and UK.

---

## 2. Design System — Option A: Corten & Vellum

- **Paper Canvas:** `#F3EFE7` (warm cotton-vellum with inline SVG `feTurbulence` grain overlay)
- **Elevated Sheet:** `#FAF7F1`
- **Cast Slate Anchor:** `#181B20` (matte steel dark sections with radial `in oklab` wash + micro grain)
- **Rustic Primer Accent:** `#B44F3E` on paper (`#DF7E6B` on dark slate for WCAG AA contrast)
- **Typography:** `Space Grotesk` (display/headings), `Plus Jakarta Sans` (body), `JetBrains Mono` (codes, tonnage, file formats, metadata) with fluid `clamp()` sizing (`max <= 2.5× min`).
- **Scroll Capture:** `scroll-snap-type: y proximity` on the root scroller (`html`) with native `scroll-padding-top`, `min-block-size: 100svh`, `overflow-x: clip`, CSS scroll-driven progress bar and shrinking header, `scrollsnapchanging` / `scrollsnapchange` chapter rail sync (with `rAF` + `scrollend` fallbacks for Safari/Firefox), and full `@media (prefers-reduced-motion)` compliance.

### Alternative Brand Names Considered
If you decide to rename later (edit one field in `assets/js/site-config.js`):
- **Founder-led:** `Kachhot Structural`, `Kachhot D&D`, `Kachhot Steel Studio`
- **Precision craft:** `Plumbline Steel`, `Datum Detailing`, `Miter & Node`
- **Global & scalable:** `Kachhot Engineering Studio (KES)`, `Oxide & Beam`, `AnchorPoint Detailing`
- **Industrial-rustic:** `RedSteel Drafting`, `Corten & Line`, `ForgeLine Structural`

---

## 3. File Structure

```text
kachhot-dnd/
├── index.html                      # Semantic HTML5 entry, theme meta/FOUC guard, native <dialog> drawers
├── README.md                       # Analysis, customization & GitHub Pages guide
├── scripts/
│   └── validate.py                 # Static CI audit (HTML, a11y, theme, 5-field form, assets)
├── .github/workflows/pages.yml     # Test → Deploy → Weekly Keep-Alive health check
└── assets/
    ├── css/
    │   ├── tokens.css              # Light/Dark Corten & Vellum tokens, textures, scrollbar colors
    │   ├── layout.css              # Root scroll-snap, shrinking header, theme toggle, chapter rail
    │   └── components.css          # Interactive components, dialogs, curtain slider, email form
    ├── js/
    │   ├── site-config.js          # Single place to edit brand, contact, WhatsApp, email, endpoint
    │   ├── data.js                 # Regions, services, workflow, project dossiers, timezones
    │   └── app.js                  # Theme switcher, scroll sync, dialogs, filters, email enquiry logic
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
  city: 'Ahmedabad, Gujarat, India',  // Replace with your city
  whatsappNumber: '919000000000',     // Digits only, with country code (no + or spaces)
  email: 'hello@kachhotengineering.example',
  formEndpoint: '',                   // Optional: FormSubmit / Web3Forms URL for silent email submit
  // ...
};
```

### Theme Switcher & Scrollbar
- Initial theme follows the visitor's OS preference (`prefers-color-scheme`), with zero flash of wrong theme.
- The header toggle switches between **Light** and **Dark** modes and persists manual overrides in `localStorage` (`color-scheme`). Returning to the system setting clears the stored key so the site tracks OS changes again.
- Root scrollbars match the active theme via `scrollbar-color` / `scrollbar-width: thin` (plus a legacy `::-webkit-scrollbar` fallback and high-contrast `@media (prefers-contrast: more)` support).

### Email-Only Enquiry Form & Separate WhatsApp Button
- The enquiry form asks for only **5 fields**: **Name**, **Email**, **Company**, **Region**, and **Details for enquiry**.
- Submitting sends to **email only**:
  - **Default (Zero Setup):** opens the visitor's email client (`mailto:`) pre-addressed with subject and formatted enquiry.
  - **Optional Silent Delivery (Still Zero Backend):** paste a free [FormSubmit](https://formsubmit.co/) (`https://formsubmit.co/ajax/your@email.com`) or [Web3Forms](https://web3forms.com/) URL into `formEndpoint` in `assets/js/site-config.js`.
- **WhatsApp** is handled separately via standalone **Chat on WhatsApp** redirect buttons (inside the direct contact card and docked bottom-right) opening `https://wa.me/<whatsappNumber>`.

> **Tip on Attachments:** Static sites cannot store binary CAD files directly. Visitors can paste a Google Drive / WeTransfer / Dropbox link in the enquiry details or attach PDFs/DWGs directly inside the opened email draft.

---

## 5. Automated Testing, Deployment & Keep-Alive (GitHub Pages)

The included `.github/workflows/pages.yml` runs three stages automatically:
1. **`test`:** runs `node --check` on all JS modules, executes `python3 scripts/validate.py`, and smoke-tests local HTTP `200` responses for core files. Runs on every push, PR, manual trigger, and weekly schedule.
2. **`deploy`:** deploys to GitHub Pages from `main` **only after `test` passes** so broken changes never overwrite the live site.
3. **`healthcheck`:** verifies the live GitHub Pages URL returns `HTTP 200` (with 3 retries) after each deploy and every Monday at `04:17 UTC` via cron. *(If using a custom domain, set repository variable `SITE_URL` under **Settings → Secrets and variables → Actions → Variables**.)*

> **Note on "never goes down":** GitHub Pages static hosting is always on via GitHub's CDN — it does not sleep or spin down. The only GitHub limitation is that scheduled cron workflows pause automatically after **60 days with zero repository activity**; any commit or clicking *Enable workflow* in the **Actions** tab restores the weekly check.

### Local Verification & Preview
```bash
cd kachhot-dnd
node --check assets/js/site-config.js assets/js/data.js assets/js/app.js
python3 scripts/validate.py
python3 -m http.server 8080
```
