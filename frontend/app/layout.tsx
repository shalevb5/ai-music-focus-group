import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Import the font
import "./globals.css";

// Initialize the font
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Music Focus Group",
  description: "Professional AI-powered feedback for music producers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* We apply the font and the clean background color here */}
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}