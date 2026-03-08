import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Magma - Designer Management System",
  description: "Collaborative designer project management platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased bg-[#F7F8FD] text-slate-900">
        {children}
      </body>
    </html>
  );
}
