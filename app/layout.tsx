import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Momentin - Wedding Planner",
  description: "The all-in-one premium wedding planner for modern couples. Manage budget, guests, and tasks with ease.",
  keywords: ["wedding", "planner", "budget", "guests", "checklist", "wedding planning"],
};

export const viewport: Viewport = {
  themeColor: "#0A2619",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
