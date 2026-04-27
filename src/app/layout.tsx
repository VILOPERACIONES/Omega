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
  title: "INICIO | OMEGA DESARROLLOS",
  description: "Desarrolladora inmobiliaria en Mérida enfocada en proyectos de alta calidad, diseño con propósito y valor patrimonial. Omega Desarrollos construye espacios modernos, funcionales y con gran plusvalía.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* favicon */}
      <link rel="icon" href="/favicon.jpg"  />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden `}
      >
        {children}
      </body>
    </html>
  );
}
