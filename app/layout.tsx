/**
 * Root Layout
 */

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CBC Voice AI Assistant",
  description: "Your intelligent voice-enabled AI assistant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-brand-light text-brand-dark">
        {children}
      </body>
    </html>
  );
}
