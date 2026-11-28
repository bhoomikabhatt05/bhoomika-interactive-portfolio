"use client";

import Reveal from "@/components/Reveal";

interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  index,
  kicker,
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "text-center" : ""}>
      <Reveal>
        <div
          className={`flex items-center gap-4 ${centered ? "justify-center" : ""}`}
        >
          <span className="index-label">{index}</span>
          <span className="hairline-bg h-px w-10 shrink-0" />
          <span className="kicker">{kicker}</span>
          <span className={`hairline-bg h-px ${centered ? "w-24" : "flex-1"} hidden sm:block`} />
        </div>
      </Reveal>

      <Reveal delay={80}>
        <h2 className="mt-6 text-4xl sm:text-5xl md:text-[3.4rem] font-semibold tracking-[-0.03em] leading-[1.04] text-text-primary text-balance">
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={140}>
          <p
            className={`mt-5 max-w-2xl text-base sm:text-lg text-text-secondary leading-relaxed font-light ${
              centered ? "mx-auto" : ""
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}