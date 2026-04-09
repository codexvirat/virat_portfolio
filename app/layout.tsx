import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Your Name - Full Stack Developer & Digital Marketer",
  description: "Full Stack Developer specializing in MERN stack, Next.js, SEO, and Digital Marketing. Building high-performance web applications and driving business growth.",
  keywords: ["Full Stack Developer", "MERN Stack", "Next.js", "Digital Marketing", "SEO", "Web Development"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Your Name - Full Stack Developer & Digital Marketer",
    description: "Building high-performance web applications and driving business growth through strategic digital marketing.",
    type: "website",
    url: "https://yourwebsite.com",
    images: [{ url: "/og-image.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Name - Full Stack Developer",
    description: "Building high-performance web applications and driving business growth.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
