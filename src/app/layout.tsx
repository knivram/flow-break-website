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
  title: "höruf: Stop Doomscrolling",
  description:
    "höruf helps you focus with session-based limits and smart cooldowns using Apple's Screen Time APIs. No accounts, no tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="b39V6YS8GSmtht4u_y1Wl-k_julnioTdb2ITl2XzC3E"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-slate-800 bg-surface`}
      >
        {children}
      </body>
    </html>
  );
}
