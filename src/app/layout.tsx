import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mrinmoy Mukherjee — Software Engineer & ML Enthusiast",
  description:
    "Portfolio of Mrinmoy Mukherjee, Computer Science student at The Neotia University in Kolkata, India. Focused on software engineering, machine learning, and Linux system administration.",
  keywords: [
    "Mrinmoy Mukherjee",
    "Software Engineer",
    "Machine Learning",
    "Computer Science",
    "The Neotia University",
    "Kolkata",
    "Python",
    "Streamlit",
    "Linux System Administration",
  ],
  authors: [{ name: "Mrinmoy Mukherjee" }],
  creator: "Mrinmoy Mukherjee",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Mrinmoy Mukherjee — Software Engineer & ML Enthusiast",
    description:
      "Building practical software, exploring intelligent systems, and solving real-world problems through code.",
    siteName: "Mrinmoy Mukherjee",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mrinmoy Mukherjee — Software Engineer & ML Enthusiast",
    description:
      "Building practical software, exploring intelligent systems, and solving real-world problems through code.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#090B10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#090B10] text-[#F4F6FA] antialiased selection:bg-[#69A7FF]/30 selection:text-[#F4F6FA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#69A7FF] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#090B10]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
