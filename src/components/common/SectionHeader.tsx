import { cn } from "@/lib/utils/cn";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeaderProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] sm:text-[13px]",
            dark ? "text-[#9fd3c0]" : "text-river",
          )}
        >
          <span className={cn("h-px w-6", dark ? "bg-[#9fd3c0]/70" : "bg-river/60")} aria-hidden />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-balance mt-3 font-serif text-[1.75rem] font-bold leading-[1.3] sm:text-4xl md:text-[2.6rem]",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn("mt-4 text-[15px] leading-7 sm:text-base sm:leading-8", dark ? "text-white/75" : "text-muted")}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
