import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { MotionProvider } from "@/components/shared/MotionProvider";
import { ToastViewport } from "@/components/shared/Toasts";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "PicFlow — One image. Every asset you need.",
  description:
    "AI-powered product image and video generator for Nails, Print-on-Demand and more. Upload once, get a complete content kit in seconds.",
};

export const viewport: Viewport = {
  themeColor: "#0B0C10",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
        <ToastViewport />
      </body>
    </html>
  );
}
