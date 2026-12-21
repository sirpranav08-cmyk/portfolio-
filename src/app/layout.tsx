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
  weight: ["300", "400", "500", "600"],
  variable: "--font-sora",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "RK PRANAV — Engineering The Unknown",
  description:
    "AI & ML Researcher and Systems Architect specializing in autonomous assistants, neural orchestration, and space technology.",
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
      <body className="bg-[#211713] text-[#F5EFE5] antialiased selection:bg-[#C9A66B]/30 selection:text-[#F5EFE5]">
        {children}
      </body>
    </html>
  );
}
