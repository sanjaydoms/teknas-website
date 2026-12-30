const PAGE_URLS = { '#hero': '/', '#about': '/about', '#collection': '/products', '#privacy': '/privacy' };

// Real addresses for menu links, so they can be opened in a new tab or crawled.
// A normal click is still handled in the app without reloading.
export function navLinkProps(href, onNavigate) {
  return {
    href: PAGE_URLS[href] ?? `/${href}`,
    onClick: (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      onNavigate(href);
    },
  };
}
