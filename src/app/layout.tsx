import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/navbar";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Jay Singh | Portfolio",
  description: "Full-stack developer specializing in MERN stack and Next.js",
  keywords: ["Next.js", "React", "Portfolio", "MERN"],
  authors: [{ name: "Jay Singh" }],
  openGraph: {
    title: "Jay Singh | Portfolio",
    description: "Full-stack developer specializing in MERN stack and Next.js",
    url: "https://yourdomain.com",
    siteName: "Jay Singh Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-neutral-100 dark:bg-neutral-900">
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
