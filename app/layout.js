import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://aurenusa.com"),
  title: {
    default: "Auren Distribution | Private Label, Product Development & Export",
    template: "%s | Auren Distribution",
  },
  description:
    "Auren Distribution partners with brands worldwide for private label product development, international sourcing and export-ready solutions—from concept to market.",
  keywords: [
    "private label",
    "product development",
    "international sourcing",
    "export",
    "Auren Distribution",
    "global distribution",
  ],
  openGraph: {
    url: "https://aurenusa.com",
    title: "Auren Distribution | Private Label & Global Export",
    description:
      "Private label, product development and export solutions for companies ready to scale globally.",
    type: "website",
    locale: "en_US",
    siteName: "Auren Distribution",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${cormorant.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
