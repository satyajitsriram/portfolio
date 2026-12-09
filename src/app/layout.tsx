import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Geist_Mono, Newsreader } from "next/font/google";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SkimProvider } from "@/components/skim-mode";
import { ThemeProvider } from "@/components/theme-provider";
import { getAllCaseStudies, getAllNotes } from "@/lib/markdown";
import { PROFILE } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  weight: "400 600",
  display: "swap",
  variable: "--font-sans",
});

const description = PROFILE.description;
const defaultTitle = `${PROFILE.name}, ${PROFILE.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: defaultTitle,
    template: `%s · ${PROFILE.name}`,
  },
  description,
  applicationName: PROFILE.name,
  authors: [{ name: PROFILE.name, url: getSiteUrl() }],
  creator: PROFILE.name,
  keywords: [...PROFILE.keywords],
  openGraph: {
    type: "website",
    siteName: PROFILE.name,
    locale: "en_US",
    title: defaultTitle,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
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
  const projects = getAllCaseStudies().map(({ slug, name, tagline }) => ({ slug, name, tagline }));

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${mono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SkimProvider>
            <SiteHeader notes={notes} projects={projects} />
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