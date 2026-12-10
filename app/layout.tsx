import type { Metadata, Viewport } from "next";
import { Forum } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const forum = Forum({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-forum",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mana Lombok | Yoga retreat & eco stay in Kuta, Lombok",
    template: "%s | Mana Lombok",
  },
  description:
    "Yoga retreats, teacher trainings and garden accommodation in the heart of Kuta, Lombok. Unlimited yoga, breakfast, spa and a vegetarian restaurant.",
};

export const viewport: Viewport = {
  themeColor: "#fffaf2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${forum.variable} antialiased`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
