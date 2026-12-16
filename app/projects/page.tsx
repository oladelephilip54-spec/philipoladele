import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Pill } from "@/components/site/page-shell";

export const metadata: Metadata = { title: "Work | Philip Oladele", alternates: { canonical: "/projects" } };

const also = [
  ["B.G. Howard", "Fiction trailer for every platform.", "Trailer"],
  ["Teresa Michael", "Trailer updates on time.", "Trailer"],
  ["Benjamin Moe", "Author social and launch help.", "Campaign"],
  ["Jimmy Dennedy story", "Event publicity.", "Publicity"],
  ["Returning author", "Fall rewrite. Name withheld.", "Retainer talk"],
  ["Aryn Alyssabeth", "Author and personal brand.", "Social"],
  ["Meagan Poetschlag", "Author engagement.", "Social"],
  ["R.L. Corbit", "Author engagement.", "Social"],
  ["Jessica King", "Author engagement.", "Social"],
  ["Victoria Reiby", "Author engagement.", "Social"],
];

export default function Projects() {
  return (
    <PageShell>
      <div className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Selected work</p>
        <div className="relative mt-6 overflow-hidden rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hard-guys-cry.jpg" alt="Hard Guys Cry" className="h-[26rem] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-white">
            <p className="text-xs uppercase tracking-[0.2em] opacity-80">01 / Live campaign</p>
            <h1 className="mt-2 font-serif text-4xl md:text-5xl">Hard Guys Cry</h1>
            <p className="mt-2 max-w-md opacity-90">Michael Vecchione. The book was written. The public path was not.</p>
            <Link href="/case-hard-guys" className="mt-5 inline-block rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black">Open the case</Link>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[["109K+", "Facebook video views"], ["+74%", "in the tracked window"], ["3.7K", "3-second views"], ["Sold", "bookstore night"]].map(([a, b]) => (
            <div key={a} className="rounded-3xl border border-border bg-card p-5"><b className="block font-serif text-3xl">{a}</b><span className="text-sm text-muted-foreground">{b}</span></div>
          ))}
        </div>
        <p className="mt-14 text-xs font-medium uppercase tracking-[0.22em] text-accent">Also delivered</p>
        <div className="mt-4">
          {also.map(([n, d, t]) => (
            <div key={n} className="grid items-center gap-1 border-t border-border py-4 sm:grid-cols-[14rem_1fr_auto]">
              <b className="font-serif text-lg">{n}</b><span className="text-muted-foreground">{d}</span>
              <span className="w-fit rounded-full border border-border px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground">{t}</span>
            </div>
          ))}
        </div>
        <div className="mt-10"><Pill href="/contact">Brief the next one</Pill></div>
      </div>
    </PageShell>
  );
}
