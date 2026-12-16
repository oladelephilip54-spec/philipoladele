import Link from "next/link";
import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { Section } from "@/components/site/section";
import { CountUp } from "@/components/site/count-up";
import { Footer } from "@/components/site/footer";
import { clients, metrics, projects, quotes, team } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <OrbitHero
        brand="Philip Oladele"
        titleLine1="Turn attention into"
        titleLine2="trust and clients."
        subtitle={"I build the system behind the posts: strategy, content,\nwebsites, search and book campaigns for brands and authors."}
        primaryCta="Discuss your project"
        primaryHref="/contact"
        secondaryCta="See the work"
        secondaryHref="/projects"
        navLinks={[
          { label: "Services", href: "/services" },
          { label: "Work", href: "/projects" },
          { label: "Pricing", href: "/pricing" },
          { label: "Reviews", href: "/reviews" },
        ]}
        appLabel="Begin"
        appHref="/contact"
        leftCard={{ title: "Strategy, content,\nsystems.", text: "Built to turn attention\ninto clients." }}
        rightCard={{ title: "The team behind\nthe work.", text: "Strategy, design\nand video." }}
        trustedText={"5+ years. 100+ projects\nfor authors and brands."}
        calmText={"Social, web, SEO\nand book campaigns."}
        badgeText="DIGITAL GROWTH STRATEGIST • WEB & UI/UX •"
      />

      <Section eyebrow="Proof in numbers" title="Analytics from live work" lede="Figures taken from campaign dashboards in the written portfolio. Not estimates." tinted>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-3xl border border-border bg-card p-6">
              <p className="font-serif text-4xl"><CountUp value={m.value} decimals={m.decimals} suffix={m.suffix} /></p>
              <p className="mt-2 text-sm text-foreground/80">{m.label}</p>
              <p className="mt-1 text-xs font-medium text-accent">{m.delta}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Selected work" title="Projects in motion">
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.title} className="overflow-hidden rounded-3xl border border-border bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.alt} className="h-64 w-full object-cover" />
              <div className="p-6">
                <span className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground">{p.tag}</span>
                <h3 className="mt-4 font-serif text-2xl">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
        <Link href="/projects" className="mt-8 inline-block rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium">View all work</Link>
      </Section>

      <Section eyebrow="Proof" title="Do not take my word for it" tinted>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {quotes.map((q) => (
            <blockquote key={q.by} className="rounded-3xl border border-border bg-card p-8">
              <p className="font-serif text-2xl leading-snug">“{q.text}”</p>
              <cite className="mt-4 block text-sm not-italic text-muted-foreground">{q.by}</cite>
            </blockquote>
          ))}
        </div>
        <Link href="/reviews" className="mt-8 inline-block rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium">Read all reviews</Link>
      </Section>

      <Section eyebrow="Roster" title={<>People I have <em>worked with</em></>} lede="Authors, operators and storytellers. Click a card to open the work.">
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {clients.map((c, i) => (
            <Link key={c.name} href={c.href} className="group flex min-h-48 flex-col rounded-3xl border border-border bg-card p-5 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="text-xs uppercase tracking-[0.16em] text-accent">{String(i + 1).padStart(2, "0")} / 10</span>
              <h3 className="mt-4 font-serif text-xl leading-tight">{c.name}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{c.role}</p>
              <span className="mt-4 text-xs uppercase tracking-wider">{c.work} <span className="transition group-hover:translate-x-1 inline-block">→</span></span>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Studio" title="The team behind the work" tinted>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {team.map((t) => (
            <article key={t.name} className="overflow-hidden rounded-3xl border border-border bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.image} alt={t.name} style={{ objectPosition: t.position }} className="h-80 w-full object-cover" />
              <div className="p-6">
                <h3 className="font-serif text-2xl">{t.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.role}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Start here</p>
        <h2 className="mt-3 font-serif text-4xl md:text-5xl">A free scorecard. Fifteen minutes.</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">We map what is working, where attention is leaking, and what to do first. Trust should be earned, not requested.</p>
        <Link href="/contact" className="mt-8 inline-block rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground">Begin</Link>
      </Section>

      <Footer />
    </main>
  );
}
