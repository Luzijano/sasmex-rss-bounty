import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host =
    headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "";
  const protocol = headerList.get("x-forwarded-proto") ?? "https";
  const origin = host ? `${protocol}://${host}` : "https://rss.sasmex.net";
  const description =
    "$5 USD por encontrar un RSS mexicano. Pago por transferencia mexicana/SPEI.";
  const image = `${origin}/og.png`;

  return {
    title: "$5 USD Reward: SASMEX RSS",
    description:
      "Bounty para encontrar un RSS mexicano publico sobre SASMEX, CIRES y alertas sismicas mexicanas.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    metadataBase: new URL(origin),
    openGraph: {
      title: "$5 USD Reward: SASMEX RSS",
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "$5 USD Reward: encuentra un RSS mexicano y cobra por SPEI.",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "$5 USD Reward: SASMEX RSS",
      description,
      images: [image],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
