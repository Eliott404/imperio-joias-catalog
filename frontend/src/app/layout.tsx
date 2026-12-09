import type { Metadata } from "next";
import "./globals.css";
import { SelectionProvider } from "@/lib/selection";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Império das Joias — Catálogo",
  description: "Catálogo digital de joias da Império das Joias. Escolha as suas peças e envie por WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white">
        <SelectionProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </SelectionProvider>
      </body>
    </html>
  );
}