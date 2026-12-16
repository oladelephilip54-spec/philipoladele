import { Header } from "./header";
import { Footer } from "./footer";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export function PageHead({ eyebrow, title, lede }: { eyebrow: string; title: string; lede?: string }) {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-6 pt-16">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight tracking-tight md:text-6xl">{title}</h1>
      {lede && <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{lede}</p>}
    </div>
  );
}

export function Pill({ href, children, solid = true }: { href: string; children: React.ReactNode; solid?: boolean }) {
  return (
    <a
      href={href}
      className={
        solid
          ? "inline-block rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          : "inline-block rounded-full border border-border bg-card px-6 py-2.5 text-sm font-medium transition hover:bg-muted"
      }
    >
      {children}
    </a>
  );
}

export function Card({ small, title, children }: { small?: string; title?: string; children?: React.ReactNode }) {
  return (
    <article className="rounded-3xl border border-border bg-card p-6">
      {small && <p className="text-xs uppercase tracking-[0.16em] text-accent">{small}</p>}
      {title && <h3 className="mt-2 font-serif text-2xl leading-tight">{title}</h3>}
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </article>
  );
}
