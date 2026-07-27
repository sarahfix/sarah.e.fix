import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";
import { Manrope } from "next/font/google";
import { Header } from "@/components/Header";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Sarah Fix | Narrative Portfolio",
  description:
    "Narrative-style interactive cover letter for Sarah Fix, Computer Science student at Georgia Tech focused on machine learning, systems, and practical problem-solving.",
  metadataBase: new URL("https://sarahfix.github.io/sarah.e.fix"),
  openGraph: {
    title: "Sarah Fix | Narrative Portfolio",
    description:
      "Narrative-style interactive cover letter for Sarah Fix, Computer Science student at Georgia Tech.",
    url: "https://sarahfix.github.io/sarah.e.fix",
    siteName: "Sarah Fix Portfolio",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} font-sans bg-background-light text-foreground-light dark:bg-background dark:text-foreground gradient-bg`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative min-h-screen">
            <Header />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

