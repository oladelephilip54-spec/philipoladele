import type { Metadata } from "next";
import { PageShell, PageHead } from "@/components/site/page-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy | Philip Oladele", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <PageShell>
      <PageHead eyebrow="Privacy" title="How we handle a brief" lede={`The form goes to ${site.email}. We use your details only to reply and plan the work you asked for. We do not sell lists.`} />
      <div className="pb-24" />
    </PageShell>
  );
}
