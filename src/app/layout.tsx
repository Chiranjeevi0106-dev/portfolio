import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import ProfileCard from "@/components/profile-card";
import { profile } from "@/data/profile";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font" });

const title = `${profile.name} | ${profile.title.join(" ")}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.intro,
  alternates: { canonical: "./" },
  openGraph: { title, description: profile.intro, type: "website", images: [{ url: "/images/share.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#151312" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable} data-scroll-behavior="smooth">
      <body id="top">
        <Nav />
        <div className="layout">
          <ProfileCard />
          <main>{children}</main>
        </div>
        <footer>
          Design based on <a href="https://www.framer.com/marketplace/templates/sawad/" target="_blank" rel="noopener">Sawad</a> by Mejed Alkoutaini
        </footer>
      </body>
    </html>
  );
}
