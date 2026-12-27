/**
 * Central site configuration — edit ONLY this file to rebrand or update
 * contact details before deploying to GitHub Pages.
 */
export const SITE_CONFIG = {
  brandName: 'Kachhot Engineering Studio',
  shortName: 'KES',
  tagline: 'Kachhot Designers & Detailers',
  foundedYear: 2022, // Dynamically calculates years of experience (e.g. 4+ Years)
  principalName: 'Principal Structural Engineer',
  teamSummary: 'Principal-led with a dedicated small production team',
  city: 'Rajasthan, India',
  timezoneLabel: 'IST (UTC+5:30)',

  // Contact — replace with your real details before launch
  // whatsappNumber: digits only, include country code (no +, spaces, or dashes)
  whatsappNumber: '919000000000',
  displayPhone: '+91 90000 00000 (placeholder)',
  email: 'hello@kachhotengineering.example',

  // FormSubmit free email endpoint (reCAPTCHA enabled by default).
  // When CONTACT_EMAIL is set in GitHub Repo Variables, app.js automatically
  // posts to https://formsubmit.co/<email> with _captcha="true".
  // Set formEndpoint explicitly to override (e.g. FormSubmit hashed alias URL).
  useFormSubmit: true,
  formEndpoint: '',

  responseSla: 'Reply & fixed quote within 24 business hours',
  availability: 'Accepting Q1 / Q2 fabrication packages',
};
