// Besucherstatistik mit Umami Cloud (ohne Cookies).
// Die Website-ID aus Umami hier eintragen. Solange sie leer ist, wird nichts geladen.
// Beim Einschalten auch den Abschnitt zur Besucherstatistik in datenschutz/index.html wieder ergänzen.
const UMAMI_WEBSITE_ID = '';

if (UMAMI_WEBSITE_ID && location.hostname === 'pscheerer-gif.github.io') {
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://cloud.umami.is/script.js';
  s.dataset.websiteId = UMAMI_WEBSITE_ID;
  s.dataset.doNotTrack = 'true';
  document.head.appendChild(s);
}
