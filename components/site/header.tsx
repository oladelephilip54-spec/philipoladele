import Link from "next/link";
import { nav, site } from "@/lib/site";

/** Shared header for inner pages. The home page uses the nav built into the Orbit hero. */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="font-serif text-xl font-medium tracking-tight">{site.name}</Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-3 py-1.5 text-sm text-foreground/80 transition hover:bg-muted">{n.label}</Link>
          ))}
          <Link href="/contact" className="ml-2 rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground">Begin</Link>
        </nav>
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-border px-3 py-1.5 text-sm">Menu</summary>
          <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-border bg-card p-2 shadow-lg">
            {[...nav, { label: "Begin", href: "/contact" }].map((n) => (
              <Link key={n.href} href={n.href} className="block rounded-xl px-3 py-2 text-sm hover:bg-muted">{n.label}</Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
