import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-xl">{site.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">Digital growth for brands and authors.</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/80">
          {nav.map((n) => (<Link key={n.href} href={n.href} className="hover:underline">{n.label}</Link>))}
          <Link href="/privacy" className="hover:underline">Privacy</Link>
        </nav>
        <div className="flex gap-5 text-sm">
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
