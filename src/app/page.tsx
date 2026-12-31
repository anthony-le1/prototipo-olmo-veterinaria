import Link from "next/link";
import { Logo } from "@/components/logo";

// Portada provisional de S0. El sitio real se construye en S2 a partir de docs/prototipo/.
export default function Inicio() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <Logo className="text-3xl text-primary" />
      <h1 className="font-titulos text-5xl leading-[1.08] tracking-[-0.018em] text-primary">
        Medicina seria, con la calma que ellos necesitan.
      </h1>
      <p className="max-w-prose text-lg text-muted-foreground">
        El sitio está en construcción. Las reservas en línea todavía no están disponibles.
      </p>
      <Link href="/panel" className="self-start py-2 underline underline-offset-4">
        Entrar al panel del equipo
      </Link>
    </main>
  );
}
