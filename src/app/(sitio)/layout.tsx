import Link from "next/link";
import { Logo } from "@/components/logo";
import { MenuSitio } from "@/components/sitio/menu";
import { fechaLarga, resumirSemana, textoFranja } from "@/lib/horario";
import { obtenerDatosSitio } from "@/lib/web/datos";
import { enlaceWhatsApp } from "@/lib/web/whatsapp";
import "./sitio.css";

export default async function SitioLayout({ children }: { children: React.ReactNode }) {
  const { negocio, horario, excepciones } = await obtenerDatosSitio();

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>
      <header className="o-cabecera">
        <div className="o-ancho">
          <Link href="/" className="o-marca" aria-label="Olmo, ir al inicio">
            <Logo />
          </Link>
          <MenuSitio />
          <a
            className="o-btn o-btn-corto"
            href={enlaceWhatsApp(negocio?.whatsapp, "Hola Olmo, quiero reservar una cita.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Reservar cita
          </a>
        </div>
      </header>
      <main id="contenido">{children}</main>
      <footer className="o-pie o-resto">
        <div className="o-ancho">
          <div>
            <b>Horario</b>
            {horario.length ? (
              resumirSemana(horario).map((g) => (
                <p key={g.dias}>
                  {g.dias}: {g.texto}
                </p>
              ))
            ) : (
              <p>Consúltanos por WhatsApp.</p>
            )}
            {excepciones.map((x) => (
              <p key={x.fecha!}>
                <span className="inline-block first-letter:uppercase">{fechaLarga(x.fecha!)}</span>:{" "}
                {textoFranja({ cerrado: !!x.cerrado, abre: x.abre, cierra: x.cierra })} ({x.motivo})
              </p>
            ))}
          </div>
          <div>
            <b>Emergencias</b>
            <p>Las 24 horas, todos los días</p>
          </div>
          <div>
            <b>Dónde</b>
            <p>{negocio?.direccion ?? "Quito, Ecuador"}</p>
          </div>
          <p className="o-nota">
            Sitio de demostración con marca, precios y datos ficticios. Fotos de referencia:
            Unsplash y scikit-image (gata, CC0).
          </p>
        </div>
      </footer>
    </>
  );
}
