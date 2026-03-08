import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  description: string;
  align?: "left" | "center";
  invert?: boolean;
};

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  invert = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "mb-4 inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em]",
          invert
            ? "bg-white/10 text-white/80 ring-1 ring-white/15"
            : "bg-[color:var(--color-sand-strong)] text-[color:var(--color-navy)] ring-1 ring-[color:var(--color-line)]",
        )}
      >
        {kicker}
      </p>
      <h2
        className={cn(
          "font-display text-3xl leading-tight sm:text-4xl lg:text-5xl",
          invert ? "text-white" : "text-[color:var(--color-navy)]",
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mt-5 max-w-2xl text-base leading-7 sm:text-lg",
          align === "center" && "mx-auto",
          invert ? "text-white/72" : "text-slate-600",
        )}
      >
        {description}
      </p>
    </div>
  );
}
