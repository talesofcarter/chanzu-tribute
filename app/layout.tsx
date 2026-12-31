import type { Metadata, Viewport } from "next";
import { Stack_Sans_Headline, Stack_Sans_Text } from "next/font/google";
import { nicknames } from "@/data/site";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const text = Stack_Sans_Text({ subsets: ["latin"], variable: "--font-text" });
const headline = Stack_Sans_Headline({
  subsets: ["latin"],
  variable: "--font-headline",
});

const url = "https://henryabsalomchanzu.vercel.app";
const name = "Henry Absalom Chanzu";
const title = `${name} (1989–2026) | In Loving Memory`;
const description =
  "Remembering Achanza, a striker from Ondiek Estate, Kisumu. Read his football journey and share your memory in the condolence book.";
const shareTitle = `In loving memory of ${name}`;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  applicationName: shareTitle,
  alternates: { canonical: "/" },
  openGraph: {
    title: shareTitle,
    description,
    siteName: shareTitle,
    type: "profile",
    firstName: "Henry",
    lastName: "Chanzu",
    locale: "en_KE",
    url: "/",
  },
  twitter: { card: "summary_large_image", title: shareTitle, description },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#123f4a",
};

// Structured data so search engines know the page is about a person.
const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url,
  mainEntity: {
    "@type": "Person",
    name,
    alternateName: nicknames,
    birthDate: "1989-12-29",
    deathDate: "2026-12-22",
    image: `${url}/portrait.jpg`,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <html lang="en-KE" className={`${text.variable} ${headline.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
