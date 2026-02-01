import type { Metadata } from "next";
import { ReactLenis } from 'lenis/react'
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Raflux - Decentralized Raffle Platform on Base",
  description: "Discover and trade unique NFTs and tokens in our decentralized marketplace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ReactLenis root>
        <body>
          <Header />
          {children}
        </body>
      </ReactLenis>
    </html>
  );
}
