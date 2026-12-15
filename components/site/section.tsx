import { cn } from "@/lib/utils";

export function Section({ eyebrow, title, lede, children, className, tinted }: {
  eyebrow?: string; title?: React.ReactNode; lede?: string; children?: React.ReactNode; className?: string; tinted?: boolean;
}) {
  return (
    <section className={cn("px-5 py-20", tinted && "bg-muted/60", className)}>
      <div className="mx-auto max-w-6xl">
        {eyebrow && <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">{eyebrow}</p>}
        {title && <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight md:text-5xl">{title}</h2>}
        {lede && <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
