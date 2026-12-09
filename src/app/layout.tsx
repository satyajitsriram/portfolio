import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SkimProvider } from "@/components/skim-mode";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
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
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SkimProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
          </SkimProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}