import type { Metadata } from "next";
import localFont from "next/font/local";
import { businessConfig } from "@/config/business.config";
import { getThemeVariables } from "@/lib/theme";
import "./globals.css";

const restaurantSans = localFont({
  src: "./fonts/manrope-variable.ttf",
  variable: "--font-sans",
  weight: "400 700",
  display: "swap"
});

const restaurantDisplay = localFont({
  src: "./fonts/cormorantgaramond-variable.ttf",
  variable: "--font-display",
  weight: "500 700",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.seo.siteUrl),
  title: businessConfig.seo.title,
  description: businessConfig.seo.description,
  keywords: businessConfig.seo.keywords,
  openGraph: {
    title: businessConfig.seo.title,
    description: businessConfig.seo.description,
    url: businessConfig.seo.siteUrl,
    siteName: businessConfig.businessName,
    locale: businessConfig.seo.locale,
    type: "website",
    images: [
      {
        url: businessConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: businessConfig.businessName
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: businessConfig.seo.title,
    description: businessConfig.seo.description,
    images: [businessConfig.seo.ogImage]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={businessConfig.seo.language}>
      <body className={`${restaurantSans.variable} ${restaurantDisplay.variable} antialiased`} style={getThemeVariables(businessConfig.theme)}>
        {children}
      </body>
    </html>
  );
}
