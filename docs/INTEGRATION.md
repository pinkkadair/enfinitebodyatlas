# Clinic site integration

Steps to connect the Hormone Dynamics Atlas to [adairclinic.com](https://adairclinic.com) for patient education and lead generation.

## Option A — Subdomain (recommended)

**Example:** `atlas.adairclinic.com` → GitHub Pages or Netlify

### 1. Deploy the atlas

- **GitHub Pages:** Push this repo; enable Pages via GitHub Actions (see README).
- **Custom domain on GitHub Pages:** Repo → Settings → Pages → Custom domain → `atlas.adairclinic.com`.

### 2. DNS (at your domain registrar or Cloudflare)

| Type  | Name   | Value                              |
|-------|--------|------------------------------------|
| CNAME | atlas  | `pinkkadair.github.io` (GitHub Pages) |

If using Netlify/Cloudflare Pages, use the hostname they provide instead.

### 3. Update site config

In `assets/site-config.js`, set:

```javascript
siteUrl: 'https://atlas.adairclinic.com',
analytics: {
  enabled: true,
  provider: 'plausible',
  plausibleDomain: 'atlas.adairclinic.com'
}
```

Update `og:url` and `canonical` in `index.html` to match.

---

## Option B — Link from main clinic site

Add a prominent navigation or hero link on adairclinic.com:

**Suggested label:** “Explore the Hormone Symptom Atlas” or “Map Your Symptoms”

**URL:** Your deployed atlas URL (GitHub Pages or subdomain).

### WordPress / Squarespace / Wix

Add a **Custom Link** or **Button** block pointing to the atlas URL. Open in the same tab for a seamless handoff, or a new tab if you prefer keeping the main site open.

### Embed (iframe) — use sparingly

The atlas is designed full-screen. If embedding:

```html
<iframe
  src="https://atlas.adairclinic.com/"
  title="Hormone Dynamics Atlas — Adair Clinic"
  width="100%"
  height="900"
  style="border:0;border-radius:12px;min-height:80vh"
  loading="lazy"
></iframe>
```

Test on mobile; prefer a direct link over iframe for best UX.

---

## Option C — Appointment page deep link

The in-app CTA opens `https://adairclinic.com` (configurable in `assets/site-config.js` → `clinicUrl`).

If Adair Clinic has a dedicated booking URL, set:

```javascript
clinicUrl: 'https://adairclinic.com/appointments'  // your real booking path
```

---

## Social / email sharing

`index.html` includes Open Graph meta tags. When sharing the atlas link, preview title and description should populate automatically. Add an `og:image` later if you want a custom preview card (screenshot or branded graphic, ~1200×630).

---

## Checklist before promoting

- [ ] Atlas loads over HTTPS
- [ ] Custom domain (if used) has valid SSL
- [ ] Link added on adairclinic.com (nav, services page, or BHRT landing page)
- [ ] `clinicUrl` points to the correct booking/contact page
- [ ] Analytics enabled (optional) in `site-config.js`
- [ ] Clinician content review completed (`docs/CLINICAL_REVIEW.md`)
