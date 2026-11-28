import PhoneFrame from "@/components/projects/PhoneFrame";

interface Screen {
  src: string;
  alt: string;
}

interface ScreenTrioProps {
  screens: Screen[];
  className?: string;
  priority?: boolean;
}

/*
 * Primary product composition: three complete iPhone devices on a shared
 * baseline. Side devices tuck slightly behind the primary device while staying
 * inside their grid column.
 */
export default function ScreenTrio({
  screens,
  className = "",
  priority = false,
}: ScreenTrioProps) {
  const primary = screens[0];
  const left = screens[1];
  const right = screens[2];

  if (!primary) return null;

  return (
    <div
      className={`mx-auto flex w-full max-w-[560px] items-end justify-center ${className}`}
    >
      {left ? (
        <div className="relative z-0 hidden w-[150px] shrink-0 md:-mr-9 md:block xl:w-[160px] xl:-mr-10">
          <PhoneFrame
            src={left.src}
            alt={left.alt}
            sizes="170px"
            className="w-full origin-bottom -rotate-[4deg]"
          />
        </div>
      ) : (
        <div className="hidden w-[150px] shrink-0 md:-mr-9 md:block xl:w-[160px] xl:-mr-10" aria-hidden="true" />
      )}

      <PhoneFrame
        src={primary.src}
        alt={primary.alt}
        priority={priority}
        sizes="(min-width: 1280px) 250px, (min-width: 640px) 240px, 220px"
        className="relative z-10 w-[220px] shrink-0 sm:w-[240px] xl:w-[250px]"
      />

      {right ? (
        <div className="relative z-0 hidden w-[150px] shrink-0 md:-ml-9 md:block xl:w-[160px] xl:-ml-10">
          <PhoneFrame
            src={right.src}
            alt={right.alt}
            sizes="170px"
            className="w-full origin-bottom rotate-[4deg]"
          />
        </div>
      ) : (
        <div className="hidden w-[150px] shrink-0 md:-ml-9 md:block xl:w-[160px] xl:-ml-10" aria-hidden="true" />
      )}
    </div>
  );
}