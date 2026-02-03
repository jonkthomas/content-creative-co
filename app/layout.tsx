import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://contentcreativeco.com"),
  title: "Content Creative Co | Where Ideas Become Stories That Inspire",
  description:
    "We craft compelling content that educates, engages, and elevates your brand. From technical deep-dives to lifestyle pieces, our diverse team of writers transforms complex topics into captivating narratives.",
  keywords: [
    "content agency",
    "content writing",
    "blog writing",
    "SEO content",
    "brand storytelling",
    "technical content",
    "content marketing",
    "creative content",
  ],
  authors: [{ name: "Content Creative Co" }],
  creator: "Content Creative Co",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://contentcreativeco.com",
    siteName: "Content Creative Co",
    title: "Content Creative Co | Where Ideas Become Stories That Inspire",
    description:
      "We craft compelling content that educates, engages, and elevates your brand. From technical deep-dives to lifestyle pieces, our diverse team of writers transforms complex topics into captivating narratives.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Content Creative Co - Where Ideas Become Stories That Inspire",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Content Creative Co | Where Ideas Become Stories That Inspire",
    description:
      "We craft compelling content that educates, engages, and elevates your brand.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  other: {
    "msapplication-TileColor": "#8B5CF6",
    "theme-color": "#8B5CF6",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
