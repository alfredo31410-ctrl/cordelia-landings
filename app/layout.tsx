import type { Metadata } from "next";
import "./globals.css";
import { UTMTracking } from "@/components/tracking/UTMTracking";

export const metadata: Metadata = {
  title: "Cordelia",
  description: "Landings de Cordelia.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <UTMTracking />
        {children}
      </body>
    </html>
  );
}
