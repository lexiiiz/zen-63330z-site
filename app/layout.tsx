import type { Metadata } from "next";
import { Press_Start_2P, Space_Grotesk } from "next/font/google";
import "./globals.css";
import CursorSparkles from "@/components/CursorSparkles";

const pixel = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pixel",
});

const ui = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ui",
});

export const metadata: Metadata = {
  title: "63330Z ZEN | VEX IQ Team",
  description: "Team site for VEX IQ 63330Z ZEN (Next.js + Tailwind)",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${pixel.variable} ${ui.variable}`}>
      <body className="antialiased">
        {/* Cute pixel sparkles for interactivity */}
        <CursorSparkles />
        {children}
      </body>
    </html>
  );
}
