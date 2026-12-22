import appleLogo from "@/assets/stores/apple-logo.svg";
import googlePlayLogo from "@/assets/stores/google-play-logo.svg";
import { storeUrl, usePlatform, type Placement } from "@/lib/download";

type Props = {
  placement: Placement;
  align?: "start" | "center";
  className?: string;
};

const buttonClass =
  "group inline-flex h-12 min-w-[10.5rem] items-center gap-3 rounded-xl border border-white/15 bg-[#0B0A12] px-4 text-left text-white shadow-[0_6px_20px_rgba(11,10,18,0.22)] transition hover:-translate-y-px hover:border-white/30 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";

/**
 * Store buttons for the visitor's device: App Store on iPhone, Google Play on
 * Android, both on a computer.
 */
export function DownloadAppButton({ placement, align = "start", className = "" }: Props) {
  const platform = usePlatform();
  const showIos = platform !== "android";
  const showAndroid = platform !== "ios";

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${
        align === "center" ? "justify-center" : "justify-start"
      } ${className}`}
    >
      {showIos && (
        <a
          href={storeUrl("ios", placement, platform)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download MeantGo on the App Store"
          className={buttonClass}
        >
          <img src={appleLogo} alt="" aria-hidden="true" className="h-6 w-auto" />
          <span className="flex flex-col leading-none">
            <span className="text-[0.6875rem] font-medium text-white/70">Download on the</span>
            <span className="mt-0.5 text-[1.0625rem] font-semibold tracking-tight">App Store</span>
          </span>
        </a>
      )}
      {showAndroid && (
        <a
          href={storeUrl("android", placement, platform)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get MeantGo on Google Play"
          className={buttonClass}
        >
          <img src={googlePlayLogo} alt="" aria-hidden="true" className="h-6 w-auto" />
          <span className="flex flex-col leading-none">
            <span className="text-[0.6875rem] font-medium uppercase tracking-wide text-white/70">
              Get it on
            </span>
            <span className="mt-0.5 text-[1.0625rem] font-semibold tracking-tight">
              Google Play
            </span>
          </span>
        </a>
      )}
    </div>
  );
}
