import type { Metadata } from "next";
import { Geist_Mono, Newsreader } from "next/font/google";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SkimProvider } from "@/components/skim-mode";
import { ThemeProvider } from "@/components/theme-provider";
import { getAllNotes } from "@/lib/markdown";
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

export const metadata: Metadata = {
  title: {
    default: "Satyajit Sriram",
    template: "%s · Satyajit Sriram",
  },
  description:
    "Software engineer building full-stack apps and agentic AI systems. Based in New York, NY.",
  metadataBase: new URL("https://satyajitsriram.vercel.app"),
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
      </body>
    </html>
  );
}