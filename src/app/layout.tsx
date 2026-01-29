import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Javier · Desarrollador Front-end · Portfolio",
  description:
    "Portfolio de Javier: Angular, React, Next.js y TypeScript. Proyectos desplegados y enfoque en UI usable, responsive y mantenible.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
       <html lang="es" data-theme="winter" suppressHydrationWarning>
      <body className={`${manrope.variable} ${jetbrains.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
