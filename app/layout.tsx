import type { Metadata } from "next";
import { Outfit, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", weight: ["300","400","500","600","700","800","900"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400","500","600","700"] });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["400","500","600"] });

export const metadata: Metadata = {
  title: "Marc Philippe GNANCADJA — Portfolio",
  description: "Data Engineer & Analyst — Pipelines, Data Architecture, Analytics",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning className={`${outfit.variable} ${inter.variable} ${plusJakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
