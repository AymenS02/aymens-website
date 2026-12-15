import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import HomeOnlyNav from "@/components/HomeOnlyNav";
import SmoothScroll from "@/components/SmoothScroll";
import { Analytics } from "@vercel/analytics/next";

const zti = localFont({
  src: "../fonts/Zodiak-ThinItalic.woff2",
  variable: "--font-zti",
  display: "swap",
});

const zl = localFont({
  src: "../fonts/Zodiak-Light.woff2",
  variable: "--font-zl",
  display: "swap",
});

const nis = localFont({
  src: "../fonts/New-Icon-Script.woff2",
  variable: "--font-nis",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aymen Shoteri",
  description:
    "Aymen Shoteri, full-stack software developer in Hamilton, ON. TypeScript, React, Next.js, Node.js, MongoDB and Azure. Open to full-time roles in Canada and the US.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${zti.variable} ${zl.variable} ${nis.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll />

        <main className="flex-1">{children}</main>

        <HomeOnlyNav />
        <Analytics />
      </body>
    </html>
  );
}