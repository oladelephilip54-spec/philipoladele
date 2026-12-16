import type { Metadata } from "next";
import { PageShell, PageHead, Pill, Card } from "@/components/site/page-shell";
import { BeforeAfter } from "@/components/site/before-after";

export const metadata: Metadata = { title: "Case: Hard Guys Cry | Philip Oladele", alternates: { canonical: "/case-hard-guys" } };

const pairs = [
  { before: "/hgc-before-views.jpg", after: "/hgc-after-views.jpg", b: { value: "1,247", note: "↓ 62%" }, a: { value: "109,026", note: "↑ 74%" } },
  { before: "/hgc-before-impressions.jpg", after: "/hgc-after-impressions.jpg", b: { value: "440", note: "impressions" }, a: { value: "12,743", note: "↑ 70%" } },
  { before: "/hgc-before-oct.jpg", after: "/hgc-after-sep.jpg", b: { value: "136", note: "↓ 76%" }, a: { value: "10,111", note: "↑ 64%" } },
];

export default function Case() {
  return (
    <PageShell>
      <PageHead eyebrow="Case" title="Hard Guys Cry" lede="Michael Vecchione. Make the book easier to notice, trust and buy." />
      <div className="mx-auto max-w-6xl px-5 pb-20">
        <article className="overflow-hidden rounded-3xl border border-border bg-card md:grid md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hard-guys-cry.jpg" alt="Hard Guys Cry" className="h-full max-h-96 w-full object-cover" />
          <div className="p-8">
            <span className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground">Live</span>
            <h2 className="mt-4 font-serif text-3xl">What we ran</h2>
            <p className="mt-2 text-muted-foreground">Social, launch support, event publicity, trailer distribution.</p>
          </div>
        </article>

        <p className="mt-16 text-xs font-medium uppercase tracking-[0.22em] text-accent">Case study</p>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl">Before and after</h2>
        <p className="mt-2 text-muted-foreground">Drag the slider on each screenshot. Michael Vecchione, true-crime book campaign.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {pairs.map((p) => (<BeforeAfter key={p.before} before={p.before} after={p.after} beforeStat={p.b} afterStat={p.a} />))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <Card small="Problem" title="Thin discovery">Strong book. Weak public path.</Card>
          <Card small="Work" title="Campaign system">Content, trailer cuts, event notes.</Card>
          <Card small="Proof" title="From the client">Bookstore night sold through. Ask to push ads next.</Card>
        </div>
        <div className="mt-10"><Pill href="/contact">Start a similar campaign</Pill></div>
      </div>
    </PageShell>
  );
}
