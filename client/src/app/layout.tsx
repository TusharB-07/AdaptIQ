import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AdaptIQ | AI-Powered Adaptive Learning",
  description: "Detects learner skill level and auto-builds personalized learning paths with deep-space glassmorphism.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-primary/30 selection:text-primary min-h-screen">
        {children}
      </body>
    </html>
  );
}
