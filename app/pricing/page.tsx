import type { Metadata } from "next";
import { PageShell, PageHead } from "@/components/site/page-shell";

export const metadata: Metadata = { title: "Pricing | Philip Oladele", alternates: { canonical: "/pricing" } };

type Plan = { tag: string; price: string; text: string; items: string[]; cta: string; hot?: boolean };
const tone = { book: "text-amber-600", web: "text-teal-600", soc: "text-orange-600" } as const;

const books: Plan[] = [
  { tag: "Trailer", price: "$100", text: "One book trailer cut.", items: ["15 to 45 seconds", "Square and landscape", "One revision"], cta: "Book a trailer" },
  { tag: "Sprint", price: "$500", text: "Two week launch push.", items: ["Scorecard", "Trailer or 8 posts", "Bio rewrite"], cta: "Start sprint" },
  { tag: "Launch month", price: "$1,000", text: "Thirty days around one book.", items: ["Trailer plus 16 posts", "Calendar", "Weekly report"], cta: "Launch" },
  { tag: "Author system", price: "$2,000", text: "Sixty days. Presence plus page.", items: ["Two months posting", "Page + SEO basics", "Monthly scorecard"], cta: "Build the author", hot: true },
];
const web: Plan[] = [
  { tag: "Landing", price: "$800", text: "One page for a book or offer.", items: ["Mobile first", "Form to Gmail or WhatsApp", "One revision"], cta: "Build a landing" },
  { tag: "Author site", price: "$1,500", text: "Home, about, work, contact.", items: ["Up to 5 pages", "SEO titles", "Contact form"], cta: "Build the site" },
  { tag: "Business site", price: "$3,500", text: "Services, proof, begin path.", items: ["Up to 8 pages", "UI/UX map", "Two revisions"], cta: "Brand site", hot: true },
  { tag: "Full UI/UX + build", price: "$6,000", text: "Research, wireframes, design system, built site.", items: ["Sitemap", "High fidelity UI", "30 days of fixes"], cta: "Start UI/UX", hot: true },
];
const social: Plan[] = [
  { tag: "Manage", price: "$500 / mo", text: "One platform.", items: ["8 to 12 posts", "Scheduling", "Month-end note"], cta: "Start manage" },
  { tag: "Grow", price: "$1,000 / mo", text: "Two platforms.", items: ["16 posts", "Replies", "Weekly check in"], cta: "Start grow" },
  { tag: "Lead", price: "$2,000 / mo", text: "Three platforms.", items: ["20 to 24 posts", "Daily replies", "Monthly scorecard"], cta: "Start lead", hot: true },
];

function Group({ eyebrow, title, plans, color }: { eyebrow: string; title: string; plans: Plan[]; color: keyof typeof tone }) {
  return (
    <section className="mt-16 first:mt-0">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-3xl md:text-4xl">{title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <article key={p.tag} className={`flex flex-col rounded-3xl border bg-card p-6 ${p.hot ? "border-foreground" : "border-border"}`}>
            <p className={`text-xs font-medium uppercase tracking-[0.16em] ${tone[color]}`}>{p.tag}{p.hot && " · Popular"}</p>
            <h3 className="mt-3 font-serif text-4xl">{p.price}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            <ul className="mt-4 flex-1 space-y-1.5 text-sm">
              {p.items.map((i) => (<li key={i} className="flex gap-2"><span className={tone[color]}>✓</span>{i}</li>))}
            </ul>
            <a href="/contact" className="mt-6 block rounded-full bg-primary px-5 py-2.5 text-center text-sm font-medium text-primary-foreground">{p.cta}</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Pricing() {
  return (
    <PageShell>
      <PageHead eyebrow="Pricing" title="Three practices. Honest prices." lede="Gold for books. Teal for web. Ember for social." />
      <div className="mx-auto max-w-6xl px-5 pb-20">
        <Group eyebrow="01 / Book promotion" title="Trailers from $100." plans={books} color="book" />
        <Group eyebrow="02 / UI/UX and websites" title="Pages that ask for the next step." plans={web} color="web" />
        <Group eyebrow="03 / Social media management" title="Monthly retainers." plans={social} color="soc" />
      </div>
    </PageShell>
  );
}
