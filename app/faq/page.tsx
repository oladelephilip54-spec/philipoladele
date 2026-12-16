import type { Metadata } from "next";
import { PageShell, PageHead, Pill } from "@/components/site/page-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "FAQ | Philip Oladele", alternates: { canonical: "/faq" } };

const faqs = [
  ["How long does it take?", "$500 is about two weeks. Author launch is 30 days. Growth is 90 days. Command is six months."],
  ["What do you need from me?", "Page access, brand notes, book or product files, and one decision maker."],
  ["Who is this for?", "Authors, personal brands and businesses that want a system."],
  ["Do you guarantee sales?", "No. We guarantee the system, the calendar and the reporting."],
  ["Where are you based?", "Nigeria. Clients are local and international. Work runs on WhatsApp and calls."],
  ["How do I pay?", "After the scorecard. Work starts when the first invoice is cleared."],
];

export default function FAQ() {
  return (
    <PageShell>
      <PageHead eyebrow="FAQ" title="Before we start." />
      <div className="mx-auto max-w-3xl px-5 pb-20">
        {faqs.map(([q, a]) => (
          <details key={q} className="group border-t border-border py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-serif text-xl">
              {q}<span className="text-accent transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-muted-foreground">{a}</p>
          </details>
        ))}
        <div className="mt-10 border-t border-border pt-10"><Pill href={`https://wa.me/${site.phone.replace("+", "")}`}>WhatsApp the studio</Pill></div>
      </div>
    </PageShell>
  );
}
