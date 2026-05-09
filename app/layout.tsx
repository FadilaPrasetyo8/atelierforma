import type { Metadata } from "next";
import { Inter_Tight, Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/provider/theme-provider";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const headingFont = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Forma",
  description: "Luxury architecture and interior studio focused on timeless modern spaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "scroll-smooth",
        headingFont.variable,
        bodyFont.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body
        className="
          min-h-full
          bg-background
          text-foreground
          antialiased
          font-[var(--font-body)]
        "
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
