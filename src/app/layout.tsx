import type { Metadata } from "next";
import { Wix_Madefor_Display, Inter } from "next/font/google";
import "./globals.css";

const wixMadeforDisplay = Wix_Madefor_Display({
  variable: "--font-wix-madefor-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const BASE_URL = "https://nafcon.co.id";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "PT Nafcon | Jasa Konstruksi & Renovasi Terpercaya di Indonesia",
    template: "%s | PT Nafcon",
  },
  description:
    "PT Nafcon adalah perusahaan jasa konstruksi dan renovasi profesional di Indonesia. Kami menyediakan layanan Design & Build, Manajemen Konstruksi, dan Renovasi dengan kualitas terbaik dan pengerjaan tepat waktu.",
  keywords: [
    "jasa konstruksi",
    "renovasi rumah",
    "kontraktor Jakarta",
    "design and build",
    "manajemen konstruksi",
    "PT Nafcon",
    "perusahaan konstruksi Indonesia",
    "jasa renovasi",
    "kontraktor profesional",
    "pembangunan gedung",
  ],
  authors: [{ name: "PT Nafcon", url: BASE_URL }],
  creator: "PT Nafcon",
  publisher: "PT Nafcon",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
    other: [
      {
        rel: "manifest",
        url: "/site.webmanifest",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: BASE_URL,
    siteName: "PT Nafcon",
    title: "PT Nafcon | Jasa Konstruksi & Renovasi Terpercaya di Indonesia",
    description:
      "PT Nafcon adalah perusahaan jasa konstruksi dan renovasi profesional di Indonesia. Layanan Design & Build, Manajemen Konstruksi, dan Renovasi berkualitas tinggi.",
    images: [
      {
        url: "/images/nafcon-logo.png",
        width: 1200,
        height: 630,
        alt: "PT Nafcon - Jasa Konstruksi & Renovasi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Nafcon | Jasa Konstruksi & Renovasi Terpercaya di Indonesia",
    description:
      "PT Nafcon adalah perusahaan jasa konstruksi dan renovasi profesional di Indonesia.",
    images: ["/images/nafcon-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${wixMadeforDisplay.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
