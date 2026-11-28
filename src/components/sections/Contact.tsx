"use client";

import { ArrowUpRight, FileDown } from "lucide-react";
import { GithubIcon, LinkedinIcon, } from "@/components/icons";
import { Mail } from "lucide-react";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/data/siteConfig";

const channels = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    external: false,
    Icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/bhoomikabhatt05",
    href: siteConfig.githubUrl,
    external: true,
    Icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    value: "Bhoomika Bhatt",
    href: siteConfig.linkedinUrl,
    external: true,
    Icon: LinkedinIcon,
  },
  {
    label: "Resume",
    value: "PDF",
    href: siteConfig.resumeUrl,
    external: true,
    Icon: FileDown,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-36 overflow-hidden">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(200,162,255,0.07) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="index-label">05</span>
              <span className="hairline-bg h-px w-10 shrink-0" aria-hidden="true" />
              <span className="kicker">Contact</span>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <h2 className="display mt-6 text-4xl sm:text-5xl md:text-[3.6rem]">
              I&apos;d like to build something useful.
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="lede mt-6 text-base sm:text-lg">
              I&apos;m based in Dehradun, India and open to internships, graduate roles,
              software/iOS development opportunities, and product-focused engineering work.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <dl className="mt-10 grid gap-4 border-t hairline pt-8 sm:grid-cols-3">
              {[
                { term: "Location", detail: "Dehradun, India" },
                { term: "Focus", detail: "iOS · Software · Product" },
                { term: "Availability", detail: "Internships and graduate roles" },
              ].map((item) => (
                <div key={item.term}>
                  <dt className="meta">{item.term}</dt>
                  <dd className="mt-2 text-sm text-text-secondary">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={140} className="lg:col-span-5">
          <aside aria-label="Direct contact channels" className="border-t hairline lg:mt-2">
            {channels.map((channel) => {
              const Icon = channel.Icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-6 border-b hairline py-5"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <Icon size={16} className="shrink-0 text-text-tertiary transition-colors group-hover:text-nebula-lilac" />
                    <span className="min-w-0">
                      <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-text-tertiary">
                        {channel.label}
                      </span>
                      <span className="mt-1 block truncate text-sm text-text-secondary group-hover:text-text-primary">
                        {channel.value}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-text-tertiary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-nebula-lilac"
                  />
                </a>
              );
            })}
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
