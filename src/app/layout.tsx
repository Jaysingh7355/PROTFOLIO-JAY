import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/navbar";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Jay Singh | Full Stack Java Developer",
  description: "Jay Singh is a full stack Java developer with 2+ years of experience building web applications with Java, Spring Boot, React, and Next.js.",
  keywords: ["Jay Singh", "Java Developer", "Full Stack Developer", "Spring Boot", "React", "Next.js"],
  authors: [{ name: "Jay Singh" }],
  openGraph: {
    title: "Jay Singh | Full Stack Java Developer",
    description: "Full stack Java developer building web applications with Spring Boot, React, and Next.js.",
    siteName: "Jay Singh Portfolio",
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
