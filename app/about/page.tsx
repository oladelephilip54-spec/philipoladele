import type { Metadata } from "next";
import { PageShell, Pill } from "@/components/site/page-shell";
import { TeamSlider } from "@/components/site/team-slider";

export const metadata: Metadata = { title: "About | Philip Oladele", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <PageShell>
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">About</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight md:text-6xl">The studio, one slide at a time.</h1>
            <p className="mt-4 max-w-md text-muted-foreground">Philip Oladele. Esthanova on UI/UX and service. Daniel on graphics and motion.</p>
          </div>
          <TeamSlider />
        </div>
        <div className="mt-16 grid border-y border-border sm:grid-cols-3">
          {[["Social", "Strategy and management"], ["Web", "UI/UX and sites"], ["Books", "Trailers and campaigns"]].map(([a, b]) => (
            <div key={a} className="border-b border-border p-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
              <b className="block font-serif text-3xl text-accent">{a}</b>{b}
            </div>
          ))}
        </div>
        <p className="mt-14 text-xs font-medium uppercase tracking-[0.22em] text-accent">Who I have served</p>
        <p className="mt-3 max-w-xl text-muted-foreground">Michael Vecchione, Jimmy Dennedy, Benjamin Moe, Teresa Michael, B.G. Howard, Aryn Alyssabeth, Meagan Poetschlag, R.L. Corbit, Jessica King and Victoria Reiby.</p>
        <div className="mt-10"><Pill href="/contact">Work with the studio</Pill></div>
      </div>
    </PageShell>
  );
}
