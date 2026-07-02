# Hormone Dynamics Atlas

Patient-facing educational tool for **Adair Clinic** — maps common hormone-related symptoms to illustrative body systems and condition patterns. Built for clarity and appointment preparation, **not diagnosis**.

**Live site:** [pinkkadair.github.io/enfinitebodyatlas](https://pinkkadair.github.io/enfinitebodyatlas/) (after GitHub Pages deploy)

## What it does

1. Symptom picker (gender-filtered, 28 symptoms)
2. Educational condition pattern ranking (perimenopause, menopause, andropause, PCOS, thyroid, adrenal, PMDD)
3. Interactive anterior body atlas with organ hotspots, zoom, and pelvic focus
4. Hormone deep-dive panels and BHRT overview copy
5. Appointment prep checklist with CTA to [adairclinic.com](https://adairclinic.com)

## Run locally

From the project root:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/) (or `index.html`).

No build step, package manager, or backend required. Google Fonts load from CDN.

## Project structure

```
index.html              # Main app (HTML + CSS + JS)
assets/
  atlas-data.js         # Symptoms, conditions, organ copy (edit content here)
  site-config.js        # Clinic URL, analytics settings
  female-atlas.png      # Female body illustration
  male-atlas.png        # Male body illustration
docs/
  INTEGRATION.md        # Link from adairclinic.com / subdomain setup
  CLINICAL_REVIEW.md    # Clinician content review checklist
```

## Deploy (GitHub Pages)

This repo includes `.github/workflows/pages.yml`. After pushing to `main`:

1. GitHub → **Settings** → **Pages** → Source: **GitHub Actions**
2. The workflow publishes the static site on each push to `main`

Alternative: Netlify / Cloudflare Pages — drag the repo root or connect the GitHub repo (no build command).

## Analytics (optional)

Edit `assets/site-config.js`:

```javascript
analytics: {
  enabled: true,
  provider: 'plausible', // or 'ga4'
  plausibleDomain: 'atlas.adairclinic.com',
  ga4MeasurementId: ''
}
```

Appointment CTA clicks fire `appointment_cta_click` when analytics is enabled.

## Disclaimer

Educational visualization only. Does not replace medical advice, examination, or laboratory testing. Symptom-to-pattern matching is overlap-based, not diagnostic. See `docs/CLINICAL_REVIEW.md` before heavy marketing.

## License

Proprietary — Adair Clinic. All rights reserved unless otherwise specified.
