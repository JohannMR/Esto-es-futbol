import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Oxanium } from "next/font/google";
import "./globals.css";

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Esto es fútbol",
  description:
    "Pasión pura, intensidad de estadio y magia en la cancha. Vive la experiencia inmersiva de Esto es fútbol.",
  applicationName: "Esto es fútbol",
  keywords: ["fútbol", "inmersivo", "3D", "estadio", "pasión", "leyendas"],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Esto es fútbol",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050811",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body
        className={`${oxanium.variable} ${inter.variable} ${jetbrains.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
