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

  const faqs = [
    {
      question: "Can my PC run Dawn of War 4 with 16 GB RAM?",
      answer:
        "Yes. 16 GB RAM meets the official Steam minimum requirement. For heavy 3v3/4v4 skirmishes or late-game Last Stand waves, closing background browsers and overlays helps avoid memory paging—while 32 GB RAM is the official recommended target.",
    },
    {
      question: "How much SSD space does Dawn of War 4 need?",
      answer:
        "Steam officially requires 125 GB of available storage. Keep 135–150 GB free on an NVMe or SATA SSD to leave room for patches like Patch 1 and Patch 2.",
    },
    {
      question: "Does Dawn of War 4 work on Windows 10 or Steam Deck?",
      answer:
        "Windows 11 (64-bit) is the official Steam target for both tiers. Windows 10 and Linux/Proton are not officially supported; player reports describe them working with current DirectX 12 drivers, but this archive has not tested them. Valve lists SteamOS as Unsupported out of the box.",
    },
    {
      question: "Which graphics setting gives the biggest FPS boost in Dawn of War 4?",
      answer:
        "In this archive's synthesis from cited reporting — not our own benchmarks, as the author has not run the game — lowering Shadow Quality and Effects/Particles to Medium and capping frame rate in the GPU driver are the most commonly reported FPS and frame-pacing improvements.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
              Select your hardware below to compare against the official Steam requirements (Windows 11 64-bit, 16 GB minimum / 32 GB recommended RAM, 125 GB storage) and generate suggested starting graphics settings (labeled synthesis, not measured benchmarks).
            </p>
          </div>
        </section>

        <section className="shell" style={{ paddingBlock: "48px 100px" }}>
          <PcSpecChecker />
          <article className="record-block blog-post-content" style={{ marginTop: "36px" }}>
            <p className="kicker">Quick Answers</p>
            <h2>Dawn of War 4 PC Compatibility FAQ</h2>
            {faqs.map((faq) => (
              <section key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </section>
            ))}
          </article>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
