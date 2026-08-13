import type { Metadata, Viewport } from "next";
import type { PropsWithChildren } from "react";

import { Footer } from "@/components/main/footer";
import { Navbar } from "@/components/main/navbar";
import { StarsCanvas } from "@/components/main/star-background";
import { siteConfig } from "@/config";
import { cn } from "@/lib/utils";

import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#030014",
};

export const metadata: Metadata = siteConfig;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body
        className={cn(
          "bg-[#030014] overflow-y-scroll overflow-x-hidden min-h-screen relative pb-12"
        )}
      >
        {/* Dynamic Liquid Gradients for iOS Feel */}
        <div className="fixed inset-0 -z-30 overflow-hidden pointer-events-none">
          <div className="absolute top-[10%] left-[-5%] w-[35vw] h-[35vw] rounded-full bg-purple-600/25 blur-[120px] animate-blob-1" />
          <div className="absolute top-[35%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-cyan-600/20 blur-[140px] animate-blob-2" />
          <div className="absolute bottom-[5%] left-[15%] w-[35vw] h-[35vw] rounded-full bg-pink-600/20 blur-[120px] animate-blob-3" />
        </div>

        <StarsCanvas />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
