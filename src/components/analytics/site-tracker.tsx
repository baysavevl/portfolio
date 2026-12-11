"use client";

import {usePathname} from "next/navigation";
import {useEffect} from "react";
import {sendBeacon, sendBeaconOncePerSession} from "@/lib/track/beacon";

/**
 * Site-wide, privacy-light traffic signals for the owner's Telegram.
 * - One "arrival" ping per session (not per page) so visits aren't spammy.
 * - One "fde_view" ping per session when the FDE page is reached.
 * - High-intent clicks: résumé/CV opened, contact link clicked.
 * No personal data is sent; the server adds only coarse country/device.
 */
export function SiteTracker() {
  const pathname = usePathname();

  // Arrival — once per session.
  useEffect(() => {
    let ref = "direct";
    try {
      if (document.referrer && !document.referrer.includes(location.host)) {
        ref = new URL(document.referrer).hostname;
      }
    } catch {
      /* ignore malformed referrer */
    }
    sendBeaconOncePerSession("vt_arrival", "arrival", {path: pathname, ref});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // FDE page reached — once per session.
  useEffect(() => {
    if (/\/work\/fde\/?$/.test(pathname)) {
      sendBeaconOncePerSession("vt_fde", "fde_view", {path: pathname});
    }
  }, [pathname]);

  // High-intent clicks via event delegation.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (/\.pdf($|\?)/i.test(href)) {
        sendBeacon("resume_download", {path: pathname, detail: "cv"});
      } else if (href.startsWith("mailto:")) {
        sendBeacon("contact_click", {path: pathname, detail: "email"});
      } else if (/linkedin\.com/i.test(href)) {
        sendBeacon("contact_click", {path: pathname, detail: "linkedin"});
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return null;
}
