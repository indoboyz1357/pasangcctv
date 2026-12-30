"use client";

import Script from "next/script";
import { useEffect } from "react";
import { GTM_ID } from "@/content/site";
import { trackEvent } from "@/content/analytics";

// Memuat Google Tag Manager dan mencatat klik kontak.
// Hanya aktif di hasil build, tidak di npm run dev.
export function Analytics() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const button = link.id || "tautan-teks";
      if (href.startsWith("https://wa.me/")) trackEvent("klik_whatsapp", button);
      else if (href.startsWith("tel:")) trackEvent("klik_telepon", button);
      else if (href.startsWith("https://www.google.com/maps/")) trackEvent("klik_peta", button);
    }
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  if (process.env.NODE_ENV !== "production") return null;

  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
window.gtag('js', new Date());`}
      </Script>
      <Script
        id="gtm-src"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
      />
    </>
  );
}
