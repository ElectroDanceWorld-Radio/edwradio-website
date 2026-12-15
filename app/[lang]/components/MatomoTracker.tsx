'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

declare global {
  interface Window {
    _paq?: [string, ...unknown[]][];
  }
}

export default function MatomoTracker() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;

    previousPathname.current = pathname;
    window._paq?.push(['setCustomUrl', window.location.href]);
    window._paq?.push(['setDocumentTitle', document.title]);
    window._paq?.push(['trackPageView']);
  }, [pathname]);

  return (
    <Script id="matomo-tracker" strategy="afterInteractive">
      {`var _paq = window._paq = window._paq || [];
var u = 'https://m.edwradio.com/';
_paq.push(['setTrackerUrl', u + 'matomo.php']);
_paq.push(['setSiteId', '3']);
_paq.push(['trackPageView']);
_paq.push(['enableLinkTracking']);
(function() {
  var d = document, g = d.createElement('script'), s = d.getElementsByTagName('script')[0];
  g.async = true;
  g.src = u + 'matomo.js';
  s.parentNode.insertBefore(g, s);
})();`}
    </Script>
  );
}