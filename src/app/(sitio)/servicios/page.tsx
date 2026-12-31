import type { Metadata } from "next";
import { obtenerDatosSitio } from "@/lib/web/datos";
import { enlaceWhatsApp } from "@/lib/web/whatsapp";
import { ListaServicios } from "./lista-servicios";

export const metadata: Metadata = { title: "Servicios y precios · Olmo" };

export default async function ServiciosWebPage({ searchParams }: PageProps<"/servicios">) {
  const [{ s }, { negocio, servicios }] = await Promise.all([searchParams, obtenerDatosSitio()]);

  return (
    <div className="o-pagina o-ancho">
      <h1>Servicios y precios</h1>
      {servicios.length ? (
        <ListaServicios
          servicios={servicios}
          inicial={typeof s === "string" ? s : undefined}
          whatsapp={enlaceWhatsApp(negocio?.whatsapp, "Hola Olmo, quiero reservar: ")}
        />
      ) : (
        <p>Escríbenos por WhatsApp para conocer los servicios y sus precios.</p>
      )}
    </div>
  );
}
