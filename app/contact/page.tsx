import type { Metadata } from "next";
import { PageShell, PageHead } from "@/components/site/page-shell";
import { ChatDemo } from "@/components/site/chat-demo";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Begin | Philip Oladele", alternates: { canonical: "/contact" } };

const field = "mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-foreground";
const label = "mt-4 block text-sm font-medium";

export default function Contact() {
  return (
    <PageShell>
      <PageHead eyebrow="Begin" title="Send a link. Start the work." />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-accent">The conversation</p>
          <ChatDemo />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Get started</p>
          <h2 className="mt-2 font-serif text-3xl">Your brief.</h2>
          <form action={`https://formsubmit.co/${site.email}`} method="POST" className="mt-2">
            <input type="hidden" name="_subject" value="New project enquiry from philipoladele.com" />
            <input type="hidden" name="_captcha" value="false" />
            <label className={label} htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required className={field} />
            <label className={label} htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required className={field} />
            <label className={label} htmlFor="service">Service</label>
            <select id="service" name="service" className={field}>
              <option>Social media management</option><option>Book trailer $100</option><option>Book campaign</option>
              <option>Website / UI UX</option><option>Not sure yet</option>
            </select>
            <label className={label} htmlFor="timeline">Project timeline</label>
            <select id="timeline" name="timeline" required className={field} defaultValue="">
              <option value="">Select a timeline</option><option>As soon as possible</option><option>Within 2 weeks</option>
              <option>30 days</option><option>60 days</option><option>Ongoing retainer</option>
            </select>
            <label className={label} htmlFor="message">What should this work do</label>
            <textarea id="message" name="message" required className={`${field} min-h-32`} />
            <button type="submit" className="mt-6 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground">Get started</button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
