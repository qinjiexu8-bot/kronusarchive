import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Archivo, Barlow_Condensed } from "next/font/google";
import {
  AnalyticsConsentBanner,
  GoogleAnalytics,
} from "@/components/analytics-consent";
import { site } from "@/lib/site-data";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-YXLNLVJ1E8";
const ADSENSE_PUBLISHER_ID = "ca-pub-1642154997659311";

const archivo = Archivo({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kronus Archive — Dawn of War IV Field Guide",
    template: "%s | Kronus Archive",
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
  applicationName: site.name,
  keywords: [
    "Dawn of War IV",
    "Dawn of War 4 guide",
    "Dawn of War IV factions",
    "Warhammer 40,000 RTS",
    "Dawn of War IV release date",
  ],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    title: "Kronus Archive — Dawn of War IV Field Guide",
    description: site.description,
    siteName: site.name,
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Kronus Archive — Dawn of War IV Field Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kronus Archive — Dawn of War IV Field Guide",
    description: site.description,
    images: ["/og.png"],
  },
  authors: [{ name: "Kronus Archive Editorial Desk", url: "/about" }],
  creator: "Kronus Archive Editorial Desk",
  publisher: "Kronus Archive",
  other: {
    "google-adsense-account": ADSENSE_PUBLISHER_ID,
  },
};

export const viewport: Viewport = {
  themeColor: "#111310",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {process.env.NODE_ENV === "production" ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  region: [
    'AT','BE','BG','CH','CY','CZ','DE','DK','EE','ES','FI','FR','GB','GR',
    'HR','HU','IE','IS','IT','LI','LT','LU','LV','MT','NL','NO','PL','PT',
    'RO','SE','SI','SK'
  ],
  wait_for_update: 500
});`,
            }}
          />
        ) : null}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUBLISHER_ID}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${archivo.variable} ${barlowCondensed.variable}`}>
        {children}
        <Analytics />
        {process.env.NODE_ENV === "production" ? (
          <>
            <GoogleAnalytics measurementId={GA_MEASUREMENT_ID} />
            <AnalyticsConsentBanner />
          </>
        ) : null}
      </body>
    </html>
  );
}
