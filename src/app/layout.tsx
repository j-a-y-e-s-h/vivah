import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vivahaurafilms.com"),
  title: "Vivahaura Films | Wedding Photography & Cinematography",
  description: "Capturing the Aura of Your Wedding. Premium wedding photography and cinematography services in Ahmedabad, India. Timeless stories, real emotions, cinematic memories.",
  keywords: ["wedding photography", "wedding cinematography", "pre-wedding shoot", "engagement photography", "Ahmedabad", "India", "destination wedding", "Vivahaura Films"],
  authors: [{ name: "Chetan Parmar" }],
  icons: {
    icon: "/images/logo.PNG",
  },
  openGraph: {
    title: "Vivahaura Films | Wedding Photography & Cinematography",
    description: "Capturing the Aura of Your Wedding. Premium wedding photography and cinematography services.",
    url: "https://vivahaurafilms.com",
    siteName: "Vivahaura Films",
    type: "website",
    images: ["/images/hero-bg.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivahaura Films | Wedding Photography",
    description: "Capturing the Aura of Your Wedding",
    images: ["/images/hero-bg.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
