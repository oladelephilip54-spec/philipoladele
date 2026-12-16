import type { Metadata } from "next";
import { PageShell, PageHead, Pill, Card } from "@/components/site/page-shell";

export const metadata: Metadata = { title: "Services | Philip Oladele", alternates: { canonical: "/services" } };

const practices = [
  ["01 / Social", "Social media management", "Discover the buyer. Define pillars. Develop the calendar. Deliver posts and replies."],
  ["02 / Web", "Website design and UI/UX", "Discover the leak. Define the job of the site. Develop wireframes then UI. Deliver a live page."],
  ["03 / Search", "SEO", "Discover queries. Define pages. Develop titles and structure. Deliver and watch Search Console."],
  ["04 / Books", "Book promotion", "Discover the hook. Define one platform. Develop trailer and calendar. Deliver to the book link."],
];
const attribution = [
  ["First touch", "Who made the stranger notice."], ["Last touch", "What closed the sale or the form."],
  ["Linear", "Every post in the path counts."], ["UTM mix", "Tagged links so platforms can be compared."],
];
const creators = [
  ["Seed", "Nano and micro voices with real comments."], ["Launch", "A tight window around a book or offer."],
  ["Reuse", "License the post that worked for ads."], ["Fit", "Audience match before spend."],
];

function Group({ eyebrow, title, items }: { eyebrow: string; title: string; items: string[][] }) {
  return (
    <section className="mt-16">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-3xl md:text-4xl">{title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([s, t]) => (<Card key={s} small={s}>{t}</Card>))}
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <PageShell>
      <PageHead eyebrow="Services" title="Four practices. One Double Diamond." lede="Discover and define the problem. Develop and deliver the work. Measure after." />
      <div className="mx-auto max-w-6xl px-5 pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          <Card small="Diamond 1 · Problem" title="Discover then Define">Audit the pages, the audience and the drop-off. Then one sentence: who, what job, what next step.</Card>
          <Card small="Diamond 2 · Solution" title="Develop then Deliver">Drafts, wireframes, trailers, calendars. Then publish, launch, reply.</Card>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {practices.map(([s, t, d]) => (<Card key={s} small={s} title={t}>{d}</Card>))}
        </div>
        <Group eyebrow="Measurement" title="Attribution, not vanity." items={attribution} />
        <Group eyebrow="Creators" title="Influencers as media." items={creators} />
        <div className="mt-12"><Pill href="/contact">Begin a conversation</Pill></div>
      </div>
    </PageShell>
  );
}
