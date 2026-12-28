// One build serves two domains: products and checkout live on ecoturp.com,
// everything else on teknaspaints.com. Matching redirects are in vercel.json.
const MAIN_SITE = 'teknaspaints.com';
const PRODUCT_SITE = 'ecoturp.com';

// Returns the other domain's origin when `path` belongs there, or '' to stay put.
// Localhost and *.vercel.app always stay put, so the whole site works on one host.
export function otherSiteFor(path, hostname = window.location.hostname) {
  const host = hostname.replace(/^www\./, '');
  if (host !== MAIN_SITE && host !== PRODUCT_SITE) return '';
  const target = /^\/(products|checkout)(\/|$)/.test(path) ? PRODUCT_SITE : MAIN_SITE;
  return target === host ? '' : `https://${target}`;
}
