import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JobSphere: find the job that fits your life",
    template: "%s · JobSphere",
  },
  description:
    "Search thousands of roles from teams that are hiring now, filter by category and location, and apply in minutes.",
};

export const viewport: Viewport = {
  themeColor: "#0b1f1a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-dvh">
        <AuthProvider>
          <TooltipProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <Toaster position="top-center" richColors={false} />
          </TooltipProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
