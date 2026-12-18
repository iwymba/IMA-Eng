import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Sinhala, Plus_Jakarta_Sans } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { GA_ID } from "@/lib/analytics";
import { site } from "@/lib/site";
import "./globals.css";

const heading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "600"],
  variable: "--font-noto-sinhala",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} | Spoken English Classes in Sri Lanka`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Ruwan Wickramasinghe",
    "IMA English",
    "spoken English Sri Lanka",
    "English classes Malabe",
    "online English classes Sri Lanka",
    "English classes in Sinhala",
    "O/L English seminar",
    "IMA Campus",
    "IMA Academy Malabe",
  ],
  authors: [{ name: site.tutor }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: "/",
    siteName: site.fullName,
    title: `${site.fullName} — Speak English with confidence`,
    description: site.description,
    images: [{ url: "/images/ruwan-banner.jpg", width: 1600, height: 608, alt: site.fullName }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.fullName,
    description: site.description,
    images: ["/images/ruwan-banner.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#070b15" },
  ],
};

/** Runs before paint so the saved / system theme is applied with no flash. */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${heading.variable} ${body.variable} ${sinhala.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        <AnalyticsEvents />
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
