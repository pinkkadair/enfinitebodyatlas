/**
 * Site configuration — analytics and deployment settings.
 * Set analytics.enabled to true and fill in your provider details before marketing.
 */
window.ATLAS_CONFIG = {
  siteUrl: 'https://pinkkadair.github.io/enfinitebodyatlas/',
  clinicUrl: 'https://adairclinic.com',
  analytics: {
    enabled: false,
    provider: 'plausible', // 'plausible' | 'ga4'
    plausibleDomain: '', // e.g. 'atlas.adairclinic.com'
    ga4MeasurementId: '' // e.g. 'G-XXXXXXXXXX'
  }
};

function initAtlasAnalytics() {
  const cfg = window.ATLAS_CONFIG && window.ATLAS_CONFIG.analytics;
  if (!cfg || !cfg.enabled) return;

  if (cfg.provider === 'plausible' && cfg.plausibleDomain) {
    const s = document.createElement('script');
    s.defer = true;
    s.dataset.domain = cfg.plausibleDomain;
    s.src = 'https://plausible.io/js/script.js';
    document.head.appendChild(s);
    return;
  }

  if (cfg.provider === 'ga4' && cfg.ga4MeasurementId) {
    const g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4MeasurementId);
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', cfg.ga4MeasurementId);
  }
}

/** Fire custom events when analytics is enabled (e.g. appointment CTA clicks). */
function trackAtlasEvent(name, props) {
  const cfg = window.ATLAS_CONFIG && window.ATLAS_CONFIG.analytics;
  if (!cfg || !cfg.enabled) return;
  if (cfg.provider === 'plausible' && window.plausible) {
    window.plausible(name, props ? { props: props } : undefined);
  } else if (cfg.provider === 'ga4' && window.gtag) {
    window.gtag('event', name, props || {});
  }
}
