import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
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
  title: "ElectaHome",
  description: "Belanja kebutuhan rumah dengan mudah dan cepat",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}

        {/* Global Toast Notification */}
        <Toaster
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            className:
              "rounded-xl shadow-lg border border-gray-200 text-sm",
          }}
        />
      </body>
    </html>
  );
}
