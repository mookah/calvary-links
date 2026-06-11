import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calvary Youth Ministry",
  description: "Calvary Youth Ministry links page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}