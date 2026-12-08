# Fresh Law Firm India – Responsive Landing Page

React 18 + Vite 6 single-page landing page with CSS Modules. General information only; no backend, no data is sent or stored.

# Live Demo: <https://fresh-law-firm-landing-page.vercel.app/>

# GitHub Repository: <https://github.com/Sahaj379/Fresh-Law-Firm-Landing-Page>



## Setup
```bash
npm install
npm run dev       # development server
npm run build     # production build to dist/
npm run preview   # serve the production build
```
Requires Node.js 22 LTS. Deploy on Vercel or Netlify with build command `npm run build` and output directory `dist`.

## Component structure
```
src/
  main.jsx                    entry point, global reset (index.css)
  App.jsx                     page shell, skip link, <main> landmark
  components/
    Header.jsx                logo, nav, mobile Menu button (useState, aria-expanded)
    Hero.jsx                  eyebrow, H1, body, CTA, illustration
    Services.jsx              three service cards from a data array
    RegistrationForm.jsx      controlled form, validation, success message
    Footer.jsx
  *.module.css                one CSS Module per component
public/assets/                logo.svg, legal_illustration.svg (original SVGs, < 1 KB each)
```

## Behaviour
- **Layout**: mobile-first; breakpoints at 768px (inline nav, 2-column hero/form, 3-column cards) and 1024px (48px H1). Content max width 1160px; padding 20px mobile / 48px desktop.
- **Menu**: below 768px the Menu button toggles the nav and `aria-expanded`; it closes when a link is chosen or on Escape.
- **Form**: React state holds all inputs. Name trimmed 2–80 characters, basic email syntax, service area, contact method and consent required. Each invalid field shows an inline error linked with `aria-describedby` and `aria-invalid`; the first invalid field is focused; inputs are preserved. On success the message "Your interest form has passed validation. No information has been sent." is shown. Nothing is transmitted.
- **Accessibility**: semantic landmarks, skip link, visible focus rings, `role="status"` for success, WCAG AA colour contrast.

## Testing
See `TEST_CASES.csv` and the `screenshots/` folder for detailed test cases and evidence.

- T01–T12: PASS
- T13 (Production build): PASS — `npm run build` completed successfully.
- T14 (Console checks): PASS.
- T15 (Live deployment verification): PASS — The deployed Vercel website loads successfully, empty-form validation works, and submitting valid sample details displays the expected confirmation message. No information is transmitted or stored.

Tests were performed using Playwright (Chromium 158) against a production build. The form displays a local validation confirmation only; no information is transmitted or stored.

## Originality and sources
- All components, CSS Modules and validation logic were written from scratch for this brief. No templates, UI kits or copied code were used.
- Dependencies are limited to React 18.3.1, React DOM and Vite 6.4.1, as specified in the starter.
- `logo.svg` and `legal_illustration.svg` are the supplied original brand assets, used unchanged.
- Page text is taken from the supplied content brief; only the validation error messages were added.
- No stock images, icon packs or third-party fonts (Arial/system sans-serif).
