import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Factura Clara Energía — Revisión independiente de facturas de luz y gas",
  description:
    "Servicio independiente de auditoría de facturas de luz y gas en España. Te explicamos tu factura en lenguaje claro y detectamos posibles excesos o servicios innecesarios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
