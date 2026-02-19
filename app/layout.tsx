import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PressurePros | Professional Pressure Washing Services",
  description:
    "Restore your home's curb appeal with PressurePros. Expert pressure washing for houses, driveways, decks, roofs, and commercial properties. Instant online quotes.",
  keywords: "pressure washing, power washing, house washing, driveway cleaning, deck cleaning, roof washing, commercial pressure washing",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
