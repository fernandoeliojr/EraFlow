import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EraFlow | Transforme suas fotos em eras inesquecíveis",
  description: "IA avançada para transformar suas fotos em diferentes épocas e estilos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-[#F9F7F2] text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
