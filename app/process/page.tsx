import type { Metadata } from "next";
import { PageShell, PageHead, Pill } from "@/components/site/page-shell";

export const metadata: Metadata = { title: "Process | Philip Oladele", alternates: { canonical: "/process" } };

const steps = [
  ["01", "Discover", "Learn who the buyer is and where they drop off. No posting yet.", ["Account audit", "Audience map", "Competitor scan", "Page walkthrough"]],
  ["02", "Define", "One problem sentence. One platform or page. One next step.", ["Problem statement", "Content pillars", "Sitemap", "Success metric"]],
  ["03", "Develop", "Drafts first. Captions, trailer cuts, wireframes. Clear beats busy.", ["Calendar", "Wireframes", "Trailer cuts", "Prototype"]],
  ["04", "Deliver", "Publish and launch. Everything points to the book, the page or WhatsApp.", ["Post", "Launch", "Replies", "Seeding"]],
  ["05", "Measure", "Read the numbers. Kill what is dead. Double what works.", ["Dashboard", "What to kill", "What to double", "Scorecard"]],
] as const;
const maps = [["Social", "Audit, pillars, calendar, replies, report"], ["Web", "Research, map, wireframe, UI, build"], ["Books", "Hook, trailer, distribution, proof"]];

export default function Process() {
  return (
    <PageShell>
      <PageHead eyebrow="Process" title="Find the real problem. Then build the thing that fixes it." lede="Double Diamond, then measure. Same spine for social, websites and book campaigns." />
      <div className="mx-auto max-w-6xl px-5 pb-20">
        {steps.map(([n, t, d, m]) => (
          <div key={n} className="grid gap-4 border-t border-border py-8 md:grid-cols-[6rem_1fr]">
            <b className="font-serif text-4xl text-accent">{n}</b>
            <div>
              <h3 className="font-serif text-2xl">{t}</h3>
              <p className="mt-1 text-muted-foreground">{d}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {m.map((x) => (<span key={x} className="rounded-full border border-border bg-card px-3 py-1 text-xs">{x}</span>))}
              </div>
            </div>
          </div>
        ))}
        <p className="mt-14 text-xs font-medium uppercase tracking-[0.22em] text-accent">How it maps</p>
        {maps.map(([a, b]) => (
          <div key={a} className="grid gap-2 border-t border-border py-5 md:grid-cols-[6rem_1fr]">
            <b className="font-serif text-2xl text-accent">{a}</b><h3 className="font-serif text-xl">{b}</h3>
          </div>
        ))}
        <div className="mt-10"><Pill href="/contact">Book the scorecard</Pill></div>
      </div>
    </PageShell>
  );
}
