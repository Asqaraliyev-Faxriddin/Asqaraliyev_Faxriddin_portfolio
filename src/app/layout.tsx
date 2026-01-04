import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Faxriddin Asqaraliyev | Full Stack Developer",
  description: "Full Stack Developer portfolio. React, Next.js, TypeScript, Tailwind CSS.",
  icons: {
    icon: [
      { url: "/images/logo.png", sizes: "86x86", type: "image/png" },
    ]
  },
  openGraph: {
    title: "Faxriddin Asqaraliyev | Full Stack Developer",
    description: "Full Stack Developer portfolio",
    url: "https://your-portfolio.com",
    siteName: "Faxriddin Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Faxriddin Asqaraliyev",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}
      >
        {children}
      </body>
    </html>
  );
}
