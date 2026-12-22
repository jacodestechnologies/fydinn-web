import qrCode from "@/assets/qr-get-meantgo.png";
import { AppStoreBadges } from "./ui";

export function DownloadCta() {
  return (
    <section
      id="download"
      className="relative overflow-hidden bg-[#0B0A12] px-5 py-28 text-center sm:px-6 lg:py-36"
    >
      {/* Large soft arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-48%] aspect-square w-[130%] max-w-[64rem] -translate-x-1/2 rounded-full bg-white/[0.04]"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <h2 className="reveal-heading text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.05] tracking-tight text-[#E9E2FB]">
          The connection you have been looking for is already here.
        </h2>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <AppStoreBadges placement="download_section" align="center" />
        </div>

        {/* Computers can't install the app: scan to get it on your phone. */}
        <div className="mx-auto mt-12 hidden w-fit items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 pr-7 text-left md:flex">
          <img
            src={qrCode}
            alt="QR code that opens the MeantGo app download"
            width={112}
            height={112}
            className="size-28 rounded-xl bg-white p-2.5"
          />
          <div>
            <p className="text-base font-semibold text-white">On your computer?</p>
            <p className="mt-1 max-w-[15rem] text-sm leading-relaxed text-white/55">
              Scan with your phone camera to get MeantGo for iPhone or Android.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
