import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  eyebrowClassName?: string;
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  eyebrowClassName,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto mb-16 max-w-xl text-center", className)}>
      <div
        className={cn(
          "font-display text-[13px] font-bold tracking-wide text-primary uppercase",
          light && "text-accent",
          eyebrowClassName
        )}
      >
        {eyebrow}
      </div>
      <h2
        className={cn(
          "font-display mt-3.5 mb-4 text-[clamp(30px,4vw,42px)] font-extrabold tracking-tight",
          light ? "text-white" : "text-secondary"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-[17px]", light ? "text-white/60" : "text-muted")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
