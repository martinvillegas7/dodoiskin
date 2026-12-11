import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "DO DO I · Skincare coreano original SKIN1004 en Colombia",
    template: "%s | DO DO I",
  },
  description:
    "Productos 100% originales SKIN1004 en Colombia. Skincare coreano original con asesoría personalizada por WhatsApp. Envíos a toda Colombia.",
  keywords: [
    "skincare coreano",
    "SKIN1004",
    "K-beauty Colombia",
    "cuidado de la piel",
    "centella asiática",
    "DO DO I",
  ],
  authors: [{ name: "DO DO I" }],
  creator: "DO DO I",
  metadataBase: new URL("https://www.dodoiskin.com"),
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://www.dodoiskin.com",
    siteName: "DO DO I",
    title: "DO DO I · Skincare coreano original SKIN1004 en Colombia",
    description:
      "Productos 100% originales SKIN1004 en Colombia. Skincare coreano original con asesoría personalizada por WhatsApp.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DO DO I - Skincare coreano original SKIN1004",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DO DO I · Skincare coreano original SKIN1004 en Colombia",
    description:
      "Productos 100% originales SKIN1004 en Colombia. Asesoría personalizada por WhatsApp.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.dodoiskin.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CO" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${manrope.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
