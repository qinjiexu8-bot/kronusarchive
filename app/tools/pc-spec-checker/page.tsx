import type { Metadata } from "next";
import Link from "next/link";
import { PcSpecChecker } from "@/components/pc-spec-checker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Can My PC Run Dawn of War 4? Interactive Spec Checker",
  description:
    "Check your CPU, GPU, RAM (16 GB / 32 GB), SSD, and OS against official Dawn of War IV Steam requirements and get tailored in-game graphics settings.",
  alternates: { canonical: "/tools/pc-spec-checker" },
};

export default function PcSpecCheckerPage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Dawn of War 4 PC Spec Checker & Settings Generator",
    url: `${site.url}/tools/pc-spec-checker`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    description:
      "Interactive hardware compatibility checker and tailored graphics settings generator for Warhammer 40,000: Dawn of War IV.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "PC Spec Checker",
        item: `${site.url}/tools/pc-spec-checker`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteHeader />
      <main className="subpage">
        <section className="subpage-hero">
          <div className="shell">
            <div className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Archive Index</Link>
              <span>/</span>
              <span>Tools</span>
              <span>/</span>
              <span>PC Spec Checker</span>
            </div>
            <p className="kicker">
              Interactive Utility <span aria-hidden="true">{"//"}</span> Official Steam Spec Baseline
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(34px, 5vw, 58px)",
                textTransform: "uppercase",
                margin: "8px 0 16px",
                lineHeight: 1.05,
              }}
            >
              Can My PC Run Dawn of War 4?
            </h1>
            <p style={{ color: "var(--ink-muted)", fontSize: "18px", maxWidth: "740px" }}>
              Select your hardware below to compare against the official Steam requirements (Windows 11 64-bit, 16 GB minimum / 32 GB recommended RAM, 125 GB storage) and generate tailored launch graphics settings.
            </p>
          </div>
        </section>

        <section className="shell" style={{ paddingBlock: "48px 100px" }}>
          <PcSpecChecker />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
