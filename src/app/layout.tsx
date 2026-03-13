import type { Metadata } from "next";
import "./globals.css";

import SmoothScroll from "@/components/animations/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import VantaBackground from "@/components/animations/VantaBackground";

export const metadata: Metadata = {
  title: "Praveen Singh | Cybersecurity Engineer & AI Builder",
  description: "Portfolio of Praveen Singh - Cybersecurity enthusiast, AI developer, and full-stack engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased cyber-grid text-[#3A2D28] selection:bg-[#A48374] selection:text-[#F1EDE6] font-sans">
        <VantaBackground />
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
