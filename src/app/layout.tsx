import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Custom Metal Windows & Doors",
  description:
    "Thermal Steel Bronze, Aluminium Windows & Doors - Cutting-edge design. Exceptional performance. Engineered for comfort & security.",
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
