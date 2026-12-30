import type { Metadata, Viewport } from "next";
import { Stack_Sans_Headline, Stack_Sans_Text } from "next/font/google";
import "./globals.css";

const text = Stack_Sans_Text({ subsets: ["latin"], variable: "--font-text" });
const headline = Stack_Sans_Headline({
  subsets: ["latin"],
  variable: "--font-headline",
});

const title = "Henry Absalom Chanzu, 1989–2026";
const description =
  "In loving memory of Achanza, footballer from Ondiek Estate, Kisumu. Farewell dates and his story.";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, type: "profile", locale: "en_KE", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <html lang="en-KE" className={`${text.variable} ${headline.variable}`}>
      <body>{children}</body>
    </html>
  );
}
