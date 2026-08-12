import type { Metadata } from "next";
import { Playfair_Display, EB_Garamond, Caveat } from "next/font/google";
import "./globals.css";
import { PlayerProvider } from "@/components/PlayerProvider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "inu ❤️",
  description: "15 songs. One little story.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${garamond.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#100a06] text-[var(--color-paper)]">
        <PlayerProvider>{children}</PlayerProvider>
      </body>
    </html>
  );
}
