'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';

function scrollToDestination() {
  const hash = window.location.hash.slice(1);
  if (hash) {
    let id = hash;
    try { id = decodeURIComponent(hash); } catch { /* Use a literal malformed fragment. */ }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
      return;
    }
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

export default function RouteScroll() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    // Routes share the same catch-all page, so reset the retained scroll position
    // after the new page's content has mounted.
    scrollToDestination();
    const frame = requestAnimationFrame(scrollToDestination);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    let frame = 0;
    const click = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
    };
    document.addEventListener('click', click);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('click', click);
    };
  }, []);

  return null;
}
