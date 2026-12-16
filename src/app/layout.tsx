import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Noto_Sans, Noto_Sans_Kannada } from "next/font/google";
import "./globals.css";

const sans = Noto_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const kannada = Noto_Sans_Kannada({
  variable: "--font-kannada",
  subsets: ["kannada"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "KEA FDA study",
  description: "Eighteen-day KEA First Division Assistant plan, Paper 2 first, with instant quiz checks.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${kannada.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f6f3ea] font-sans text-stone-950">{children}</body>
    </html>
  );
}
