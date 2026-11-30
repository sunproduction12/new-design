/* Sun Production: GA4 + Meta Pixel, shared by sunpd.app, /profile/ and /media-kit/.
 * Paste the two IDs below. While an ID is empty, that tag does not load.
 * Tags only load on sunpd.app, so local previews and tests don't count as real visits.
 *
 * Events sent:
 *   - page view on every page (GA4 page_view, Meta PageView)
 *   - every successful form: GA4 "generate_lead" (with form_type) + Meta "Lead" (with content_name)
 *   - "Book a consultation" opens the calendar: GA4 "consult_booking_click" + Meta "Schedule"
 */
(function () {
  var CONFIG = {
    ga4: 'G-391HN34Q30',    // GA4 Measurement ID (Sun Production – sunpd.app)
    pixel: '1764739538551582'   // Meta Pixel ID, e.g. '123456789012345'
  };

  var live = /(^|\.)sunpd\.app$/.test(location.hostname);

  if (live && CONFIG.ga4) {
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.ga4);
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', CONFIG.ga4);
  }

  if (live && CONFIG.pixel) {
    /* Meta Pixel base code */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', CONFIG.pixel);
    window.fbq('track', 'PageView');
  }

  // Call after the Google Sheet confirms the lead was saved ({ok: true}).
  window.spLead = function (form) {
    try {
      if (window.gtag) window.gtag('event', 'generate_lead', { form_type: form || 'unknown' });
      if (window.fbq) window.fbq('track', 'Lead', { content_name: form || 'unknown' });
    } catch (e) {}
  };

  window.spEvent = function (name, params) {
    try {
      if (window.gtag) window.gtag('event', name, params || {});
      if (window.fbq && name === 'consult_booking_click') window.fbq('track', 'Schedule');
    } catch (e) {}
  };
})();
