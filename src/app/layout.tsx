import type { Metadata } from "next";
import { Cormorant_Garamond, Sora, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sora",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pranavrk.vercel.app"),
  title: {
    default: "RK PRANAV — Engineering The Unknown",
    template: "%s | RK PRANAV",
  },
  description:
    "Engineering portfolio of RK Pranav — AI/ML Developer, AI Agent Engineer, and Computer Science student building autonomous assistants, neural orchestration architectures, and scientific intelligence systems.",
  keywords: [
    "RK Pranav",
    "AI/ML Developer",
    "AI Agent Engineer",
    "Generative AI",
    "VERONICA AI",
    "PRANORA",
    "COSMOS",
    "Multi-Agent Systems",
    "Karpagam College of Engineering",
  ],
  authors: [{ name: "RK Pranav", url: "https://github.com/sirpranav08-cmyk" }],
  openGraph: {
    type: "website",
    url: "https://pranavrk.vercel.app",
    title: "RK PRANAV — Engineering The Unknown",
    description:
      "Exploring intelligence. Building possibilities. Engineering the future. Portfolio featuring VERONICA, PRANORA, CYBERTRACE AI, TAMIRA AI, TAMIZH MARUTHUVAM AI, and COSMOS.",
    siteName: "RK PRANAV",
    images: [
      {
        url: "/rk-pranav.jpeg",
        width: 677,
        height: 1169,
        alt: "RK Pranav — AI/ML Developer and Systems Architect",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RK PRANAV — Engineering The Unknown",
    description:
      "AI/ML Developer, AI Agent Engineer, and Computer Science student building intelligent systems.",
    images: ["/rk-pranav.jpeg"],
  },
  icons: {
    icon: [{ url: "/rk-logo.png", type: "image/png" }],
    shortcut: ["/rk-logo.png"],
    apple: [{ url: "/rk-logo.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${sora.variable} ${inter.variable}`}
    >
      <body className="bg-[#08090D] text-[#F1F5F9] antialiased selection:bg-[#2563EB]/35 selection:text-[#F1F5F9]">
        {children}
      </body>
    </html>
  );
}
