import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Haley Hester Juarez | AI & Blockchain Consultant – Accelerating Business Growth",
  description: "Expert in AI implementation, Bitcoin, blockchain, HubSpot, and startup operations. Boost your revenue by 20-30% with tailored strategies for faster workplace processes and operational efficiency.",
  keywords: "AI implementation, blockchain consultant, Bitcoin expert, HubSpot specialist, startup operations, business growth, operational efficiency, process automation, revenue optimization",
  authors: [{ name: "Haley Hester Juarez" }],
  creator: "Haley Hester Juarez",
  publisher: "Haley Hester Juarez",
  openGraph: {
    title: "Haley Hester Juarez | AI & Blockchain Consultant",
    description: "Transform your business with AI implementation and blockchain solutions. Proven track record of 20-30% revenue growth through operational efficiency.",
    url: "https://haleyhester.com",
    siteName: "Haley Hester Juarez Consulting",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haley Hester Juarez | AI & Blockchain Consultant",
    description: "Expert in AI implementation, blockchain, and startup operations. Accelerating business growth through cutting-edge technology.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}
