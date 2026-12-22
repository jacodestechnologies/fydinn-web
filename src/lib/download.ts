import { useEffect, useState } from "react";
import { APP_CONFIG } from "@/lib/config";

/** Phones and tablets that can install the app straight from a store. */
export function isMobileDevice(userAgent = navigator.userAgent): boolean {
  return (
    /Android|iPhone|iPad|iPod/i.test(userAgent) ||
    // iPadOS reports itself as a Mac with touch.
    (/Macintosh/i.test(userAgent) && navigator.maxTouchPoints > 1)
  );
}

/**
 * Where a generic "Download" / "Get the App" link goes: the smart link on a
 * phone (straight to the right store), the download section on a computer,
 * where the QR code is.
 */
export function useDownloadHref(): string {
  const [href, setHref] = useState("/#download");
  useEffect(() => {
    if (isMobileDevice()) setHref(APP_CONFIG.smartDownloadUrl);
  }, []);
  return href;
}
