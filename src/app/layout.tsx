import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unica Hair & Beauty Salon | Luxury Salon Concept",
  description:
    "A premium presentation website concept for Unica Hair & Beauty Salon in Streetsville, Mississauga.",
  metadataBase: new URL("https://unica-salon.local")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ivory focus:px-4 focus:py-2 focus:text-ink"
          href="#main-content"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
