import { useEffect, useState } from "react";
import { APP_CONFIG } from "@/lib/config";

export type Platform = "ios" | "android" | "desktop";

/** Where on the site a download link sits, sent as utm_campaign. */
export type Placement = "nav" | "hero" | "download_section" | "footer" | "shared_profile";

export function detectPlatform(userAgent = navigator.userAgent): Platform {
  if (/Android/i.test(userAgent)) return "android";
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "ios";
  // iPadOS reports itself as a Mac with touch.
  if (/Macintosh/i.test(userAgent) && navigator.maxTouchPoints > 1) return "ios";
  return "desktop";
}

/** The visitor's platform; "desktop" until the page has mounted. */
export function usePlatform(): Platform {
  const [platform, setPlatform] = useState<Platform>(() =>
    typeof navigator === "undefined" ? "desktop" : detectPlatform(),
  );
  useEffect(() => setPlatform(detectPlatform()), []);
  return platform;
}

function utm(placement: Placement, platform: Platform): URLSearchParams {
  return new URLSearchParams({
    utm_source: "meantgo.com",
    utm_medium: "website",
    utm_campaign: placement,
    utm_content: platform,
  });
}

/** The 1link smart link, tagged with where the click came from. */
export function smartDownloadUrl(placement: Placement, platform: Platform): string {
  return `${APP_CONFIG.smartDownloadUrl}?${utm(placement, platform)}`;
}

/**
 * A store badge's link. On a phone it goes through the smart link, so the
 * visit is counted with its UTM tags. On a computer the smart link would send
 * people back to this site, so it opens the store page itself (Google Play
 * keeps the tags as the install referrer).
 */
export function storeUrl(store: "ios" | "android", placement: Placement, platform: Platform) {
  if (platform !== "desktop") return smartDownloadUrl(placement, platform);
  if (store === "ios") return APP_CONFIG.appStoreUrl;
  const play = new URL(APP_CONFIG.googlePlayUrl);
  play.searchParams.set("referrer", utm(placement, platform).toString());
  return play.toString();
}

/**
 * Where a generic "Download" / "Get the App" link goes: the smart link on a
 * phone, the download section (with the QR code) on a computer.
 */
export function useDownloadHref(placement: Placement): string {
  const platform = usePlatform();
  return platform === "desktop" ? "/#download" : smartDownloadUrl(placement, platform);
}
