import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Geist_Mono, Newsreader } from "next/font/google";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SkimProvider } from "@/components/skim-mode";
import { ThemeProvider } from "@/components/theme-provider";
import { getAllNotes } from "@/lib/markdown";
import { SITE } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  weight: "400 600",
  display: "swap",
  variable: "--font-sans",
});

const description =
  "Satyajit Sriram is a software engineer in New York building production full-stack apps and agentic AI systems in Python, TypeScript, React, Node.js and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE.name}, Software Engineer`,
    template: `%s · ${SITE.name}`,
  },
  description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: getSiteUrl() }],
  creator: SITE.name,
  keywords: [
    "Satyajit Sriram",
    "Software Engineer",
    "Full-stack",
    "Agentic AI",
    "TypeScript",
    "Python",
    "React",
    "Next.js",
    "Django",
    "PostgreSQL",
    "New York",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    title: `${SITE.name}, Software Engineer`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name}, Software Engineer`,
    description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#18181a" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const notes = getAllNotes().map(({ slug, title }) => ({ slug, title }));

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${mono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SkimProvider>
            <SiteHeader notes={notes} />
            <main id="main" className="flex-1">
              {children}
            </main>
          </SkimProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}