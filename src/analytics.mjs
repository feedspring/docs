// Web Traffic (Rustrak): page views and events without cookies.
// The key is a public DSN key, meant to be in the page.
export const analyticsLoader = `
// Only the live site is counted, not localhost or preview deployments
if (location.hostname === 'docs.feedspring.com') {
  const script = document.createElement('script');
  script.defer = true;
  script.src = 'https://telemetry.feedspring.co/public/web-traffic/script.js';
  script.dataset.project = '3';
  script.dataset.key = '6efeb952f978454fb8648fd76183f5e4';
  document.head.append(script);
}
`;
