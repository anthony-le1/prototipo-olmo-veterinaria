import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import { connection } from "next/server";
import "./globals.css";

// Tipografías del prototipo, alojadas con el sitio (sin pedirlas a Google desde el navegador)
const texto = Figtree({
  variable: "--fuente-texto",
  subsets: ["latin"],
});

const titulos = Newsreader({
  variable: "--fuente-titulos",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Olmo",
  description:
    "Sistema web para clínicas veterinarias: reservas, agenda del equipo, historia clínica con presupuesto aceptado antes de tratar y ficha digital de la mascota.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // La CSP con nonce exige renderizado dinámico (ver src/proxy.ts)
  await connection();

  return (
    <html lang="es" className={`${texto.variable} ${titulos.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
