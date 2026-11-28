import Image from "next/image";

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function PhoneFrame({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "240px",
}: PhoneFrameProps) {
  return (
    <div data-phone-frame className={`relative ${className}`}>
      {/* Hardware buttons remain outside the display. */}
      <div className="absolute -left-[2px] top-[15%] h-6 w-[3px] rounded-full bg-[#3b3f48]" aria-hidden="true" />
      <div className="absolute -left-[2px] top-[23%] h-11 w-[3px] rounded-full bg-[#3b3f48]" aria-hidden="true" />
      <div className="absolute -left-[2px] top-[32%] h-11 w-[3px] rounded-full bg-[#3b3f48]" aria-hidden="true" />
      <div className="absolute -right-[2px] top-[24%] h-16 w-[3px] rounded-full bg-[#3b3f48]" aria-hidden="true" />

      {/* Device shell */}
      <div className="relative rounded-[2.75rem] bg-gradient-to-b from-white/20 via-white/[0.06] to-white/10 p-[2px] shadow-[0_34px_80px_-28px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.22)]">
        <div className="relative rounded-[2.62rem] bg-black px-[10px] pb-[11px] pt-[12px]">
          {/* Speaker and camera sit in the bezel, not over the screenshot. */}
          <div className="absolute left-1/2 top-[3px] z-10 flex -translate-x-1/2 items-center gap-1.5" aria-hidden="true">
            <span className="h-[5px] w-12 rounded-full bg-[#2b2e36]" />
            <span className="h-[5px] w-[5px] rounded-full bg-[#101218] ring-1 ring-white/10" />
          </div>

          {/* Full screenshot, preserved without cropping. */}
          <div className="relative aspect-[1080/2337] overflow-hidden rounded-[1.9rem] bg-black ring-1 ring-inset ring-white/10">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-contain"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.08),transparent_30%)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}