import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faxriddin Asqaraliyev | Full Stack Developer",
  description:
    "Full Stack Developer portfolio — React, Next.js, TypeScript, Node.js, and more.",
  icons: {
    icon: [{ url: "/images/logo.png", sizes: "86x86", type: "image/png" }],
  },
  openGraph: {
    title: "Faxriddin Asqaraliyev | Full Stack Developer",
    description: "Full Stack Developer portfolio",
    url: "https://asqaraliyev.dev",
    siteName: "Faxriddin Portfolio",
    images: [
      {
        url: "/images/logo.png",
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
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className="antialiased bg-white dark:bg-dark-bg text-gray-900 dark:text-dark-text transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
