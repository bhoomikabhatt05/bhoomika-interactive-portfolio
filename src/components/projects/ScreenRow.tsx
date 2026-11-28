import PhoneFrame from "@/components/projects/PhoneFrame";

interface Screen {
  src: string;
  alt: string;
}

interface ScreenRowProps {
  screens: Screen[];
  className?: string;
}

/*
 * A centered grid of complete iPhone devices at equal scale. All devices share
 * the same baseline; no rotation, stagger, or text captions are used.
 */
export default function ScreenRow({ screens, className = "" }: ScreenRowProps) {
  if (screens.length === 0) return null;

  return (
    <div
      className={`mx-auto grid w-full max-w-4xl grid-cols-1 items-end justify-items-center gap-12 sm:grid-cols-3 sm:gap-8 lg:gap-12 ${className}`}
    >
      {screens.map((screen) => (
        <PhoneFrame
          key={screen.src}
          src={screen.src}
          alt={screen.alt}
          sizes="(min-width: 1024px) 240px, (min-width: 640px) 220px, 210px"
          className="w-[210px] sm:w-full sm:max-w-[240px]"
        />
      ))}
    </div>
  );
}