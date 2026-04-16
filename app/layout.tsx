import type { Metadata } from "next";
import { Outfit, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Background from "@/components/Background";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", weight: ["300","400","500","600","700","800","900"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400","500","600","700"] });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["400","500","600"] });

export const metadata: Metadata = {
  title: "Marc Philipe GNANCADJA — Portfolio",
  description: "Data Engineer & Analyste — Pipelines, Architecture data, Analytics",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${outfit.variable} ${inter.variable} ${plusJakarta.variable}`}>
      <body>
        <Background />
        <Nav />
        <main style={{ position: "relative", zIndex: 1, paddingTop: "100px" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
