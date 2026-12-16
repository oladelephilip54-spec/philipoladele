import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader" });

const title = "Philip Oladele | Social Media Strategist and Manager, Web Designer, Book Marketing";
const description =
  "Philip Oladele builds social media systems, websites, SEO and book campaigns that turn attention into clients. Strategy for brands and authors.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: ["Philip Oladele", "social media strategist", "social media manager", "website designer", "UI UX designer", "book marketing", "SEO", "author promotion"],
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png" },
  openGraph: {
    type: "website",
    url: site.url,
    title: "Philip Oladele — Digital Growth Strategist",
    description: "Social media strategist and manager. Web and UI/UX design. Author and book marketing.",
    images: [{ url: "/philip-oladele.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fbfaf7" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url + "/",
  image: site.url + "/philip-oladele.jpg",
  jobTitle: "Social Media Strategist and Manager",
  email: "mailto:" + site.email,
  telephone: site.phone,
  sameAs: [site.linkedin, site.facebook, "https://philipoladele.my.canva.site/"],
  knowsAbout: ["Social media strategy", "Social media management", "Website design", "UI/UX design", "SEO", "Book marketing", "Influencer marketing"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
