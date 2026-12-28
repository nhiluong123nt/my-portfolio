import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lương Thị Yến Nhi — HR & Admin Operations Portfolio 2026",
  description:
    "Personal Portfolio của Lương Thị Yến Nhi — HR Administration, Office Operations, Asset & Data Management, Recruitment Support.",
  keywords: [
    "Lương Thị Yến Nhi",
    "HR Administration",
    "Office Operations",
    "Admin Operations",
    "Portfolio",
    "HUTECH",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Fredoka:wght@600;700&family=Pacifico&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased text-[#22252A] stripe-canvas selection:bg-[#1A56B0] selection:text-white">
        {children}
      </body>
    </html>
  );
}
