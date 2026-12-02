import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// the phone's status bar takes the café's yellow when the site is installed
export const viewport: Viewport = { themeColor: "#f7c948" };

export const metadata: Metadata = {
  title: "Kōwhai – Learn Business",
  description: "Learn business, one course at a time: accounting through a year in a small New Zealand café, then economics, management and business finance, with law on the way.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NZ" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only z-50 rounded-lg bg-ink px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
        {/* each course's layout (and the home page) brings its own header, <main id="main"> and footer */}
        {children}
      </body>
    </html>
  );
}
