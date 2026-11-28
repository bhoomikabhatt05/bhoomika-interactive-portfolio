import Reveal from "@/components/Reveal";
import PhoneFrame from "@/components/projects/PhoneFrame";
import type { ProjectScreenshot } from "@/data/projects";

interface ProjectGalleryProps {
  screenshots: ProjectScreenshot[];
  sectionNumber: string;
  title: string;
  intro?: string;
}

/*
 * Horizontal, scroll-snapped product gallery for the screens not already
 * shown in the case-study hero. Devices sit directly on the page background —
 * no container box — with a lead device followed by supporting devices.
 * Hovering (or keyboard-focusing) a device lifts it slightly with a soft glow.
 */
export default function ProjectGallery({
  screenshots,
  sectionNumber,
  title,
  intro,
}: ProjectGalleryProps) {
  if (screenshots.length === 0) return null;

  const [lead, ...rest] = screenshots;

  return (
    <section aria-label={title} className="py-20 sm:py-24 border-b hairline">
      <div className="flex items-center gap-4">
        <span className="index-label">{sectionNumber}</span>
        <span className="hairline-bg h-px w-10" aria-hidden="true" />
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-text-tertiary">
          {title}
        </h2>
        <span className="hairline-bg h-px flex-1" aria-hidden="true" />
      </div>

      {intro && (
        <div className="mt-8 grid lg:grid-cols-12 gap-8">
          <p className="lede text-base sm:text-lg lg:col-span-7 lg:col-start-6">
            {intro}
          </p>
        </div>
      )}

      <Reveal className="mt-14">
        <div
          role="region"
          aria-label={`${title} — scroll horizontally to see more screens`}
          tabIndex={0}
          className="no-scrollbar -mx-5 overflow-x-auto px-5 pb-8 focus-visible:outline-none sm:-mx-8 sm:px-8"
        >
          <div className="flex w-max items-end gap-8 pr-5 sm:gap-12 sm:pr-8">
            <div className="gallery-device shrink-0 snap-center">
              <PhoneFrame
                src={lead.src}
                alt={lead.alt}
                sizes="(min-width: 640px) 300px, 260px"
                className="w-[260px] sm:w-[300px]"
              />
            </div>

            {rest.map((screen) => (
              <div key={screen.src} className="gallery-device shrink-0 snap-center">
                <PhoneFrame
                  src={screen.src}
                  alt={screen.alt}
                  sizes="(min-width: 640px) 230px, 200px"
                  className="w-[200px] sm:w-[230px]"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-end gap-3" aria-hidden="true">
          <span className="meta">Scroll</span>
          <span className="text-nebula-lilac">→</span>
        </div>
      </Reveal>
    </section>
  );
}
