import type { Metadata } from "next";
import { PageShell, PageHead, Pill } from "@/components/site/page-shell";

export const metadata: Metadata = { title: "Reviews | Philip Oladele", alternates: { canonical: "/reviews" } };

const rail = [
  ["I saw the post on Facebook, it's terrific.", "Confidential client"],
  ["Great night. The bookstore sold a lot of books.", "Michael Vecchione"],
  ["The trailer is terrific. Please post it today.", "Client note"],
  ["I have no problem paying for quality work.", "Confidential client"],
  ["I'll give your number to my wife.", "Client note"],
  ["Dedicated, skilled, trustworthy.", "Michael Vecchione"],
];

// [quote parts (odd indexes are bold), name, role, initials, wide]
const reviews: [string[], string, string, string, boolean?][] = [
  [["I hired Oladele to help market my books. He was ", "dedicated, skilled, trustworthy", " and did a remarkable job. I highly recommend him."], "Michael Vecchione", "Author, Hard Guys Cry", "MV"],
  [["", "Great night.", " The bookstore sold a lot of books. Now we need to advertise."], "Michael Vecchione", "Event note", "MV"],
  [["He proved a ", "very easy social media manager", ". Professional trailer across all social media platforms."], "B.G. Howard", "Award-winning columnist and novelist", "BH", true],
  [["Suggested updates made ", "in a timely manner", "."], "Teresa Michael", "Author", "TM"],
  [["Working with him for well over a year. Ads, posts and trailers. ", "I highly recommend him.", ""], "Long-term author", "Name withheld", "AU"],
  [["I saw the post on Facebook, it's ", "terrific", "."], "Confidential client", "Facebook note", "••"],
  [["I have no problem paying for quality work, and ", "your work is terrific", "."], "Confidential client", "Distribution note", "••"],
  [["The trailer is ", "terrific", ". Please post it today. I'll give your number to my wife."], "Client note", "After trailer delivery", "••"],
  [["That time of season again. When I self publish this fall, I want you involved again. Also republishing my mother's book."], "Returning author", "Name withheld", "••"],
  [["You are ", "trustworthy", " and not just another person looking for a quick buck. Let this be the beginning of a long partnership. I will hire you for more of your brilliant service."], "Benjamin Moe", "Author", "BM", true],
];

export default function Reviews() {
  return (
    <PageShell>
      <PageHead eyebrow="Reviews" title="Don't take Philip's word for it." lede="Full notes from the written portfolio. Some names stay private because the client asked." />
      <div className="marquee overflow-hidden py-6" aria-hidden="true">
        <div className="marquee-track flex w-max gap-3">
          {[...rail, ...rail, ...rail, ...rail].map(([q, w], i) => (
            <div key={i} className="w-72 shrink-0 rounded-2xl border border-border bg-card p-4 text-sm">{q}<small className="mt-2 block text-xs text-muted-foreground">{w}</small></div>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-20">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map(([parts, name, role, ini, wide]) => (
            <article key={name + role} className={`flex flex-col justify-between rounded-3xl border border-border bg-card p-6 ${wide ? "lg:col-span-2" : ""}`}>
              <p className="leading-relaxed">{parts.map((p, i) => (i % 2 ? <strong key={i} className="font-semibold">{p}</strong> : p))}</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-xs font-medium text-primary-foreground">{ini}</div>
                <div><h3 className="text-sm font-medium">{name}</h3><small className="text-muted-foreground">{role}</small></div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10"><Pill href="/contact">Begin a conversation</Pill></div>
      </div>
    </PageShell>
  );
}
