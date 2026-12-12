import { Reveal, SplitWords } from "@/components/motion";
import { cn } from "@/lib/utils";

export function Eyebrow({
  index,
  children,
  light = false,
  className,
}: {
  index?: string;
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.22em] uppercase",
        light ? "text-amber-300" : "text-amber-700",
        className
      )}
    >
      {index ? (
        <>
          <span>{index}</span>
          <span
            aria-hidden
            className={cn("h-px w-8", light ? "bg-amber/60" : "bg-amber")}
          />
        </>
      ) : (
        <span aria-hidden className="h-px w-8 bg-amber" />
      )}
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  light = false,
  align = "left",
  className,
  aside,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
  className?: string;
  aside?: React.ReactNode;
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "grid gap-6",
        aside ? "lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14" : "",
        centered ? "mx-auto max-w-3xl text-center" : "",
        className
      )}
    >
      <div className={cn(centered ? "flex flex-col items-center" : "")}>
        <Reveal>
          <Eyebrow index={index} light={light}>
            {eyebrow}
          </Eyebrow>
        </Reveal>
        <h2
          className={cn(
            "mt-4 max-w-3xl font-display text-[1.8rem] leading-[1.02] font-semibold tracking-tight text-balance sm:text-[2.15rem] lg:text-[2.5rem]",
            light ? "text-white" : "text-navy-900"
          )}
        >
          <SplitWords text={title} />
        </h2>
        {description && !aside ? (
          <Reveal delay={0.1}>
            <p
              className={cn(
                "mt-4 max-w-2xl text-[14px] leading-relaxed sm:text-[15px]",
                light ? "text-white/70" : "text-steel-600"
              )}
            >
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
      {aside ? (
        <Reveal delay={0.1}>
          <div
            className={cn(
              "text-[14px] leading-relaxed sm:text-[15px]",
              light ? "text-white/70" : "text-steel-600"
            )}
          >
            {description ? <p>{description}</p> : null}
            {aside}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}
