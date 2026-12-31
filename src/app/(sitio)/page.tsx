import Image from "next/image";
import Link from "next/link";
import { Entrada } from "@/components/sitio/entrada";
import { Golden } from "@/components/sitio/golden";
import { formatearDinero, precioDesde, tieneRecargoPorTamano } from "@/lib/precios";
import { obtenerDatosSitio } from "@/lib/web/datos";
import { ENCUADRE } from "@/lib/web/fotos";
import { enlaceWhatsApp } from "@/lib/web/whatsapp";

const VISITA = [
  ["Al llegar", "Entras a tu hora. Perros y gatos esperan en salas separadas."],
  ["En consulta", "El médico revisa, explica lo que encontró y te da el valor de cada opción."],
  ["En casa", "Recibes la receta y el próximo control en la ficha de tu mascota."],
];

export default async function InicioPage() {
  const { negocio, servicios } = await obtenerDatosSitio();
  const destacados = servicios.filter((s) => s.en_portada).slice(0, 4);
  const reservar = enlaceWhatsApp(negocio?.whatsapp, "Hola Olmo, quiero reservar una cita.");
  const emergencia = enlaceWhatsApp(
    negocio?.whatsapp,
    "EMERGENCIA: mi mascota necesita atención. Voy en camino.",
  );

  return (
    <>
      <Entrada />
      <section className="o-portada" aria-label="Portada">
        <div className="o-texto">
          <h1>Medicina seria, con la calma que ellos necesitan.</h1>
          <p>
            Clínica para perros y gatos en Quito. Consulta con hora fija, explicación clara y un
            presupuesto antes de cada tratamiento.
          </p>
          <div className="o-acciones">
            <a className="o-btn" href={reservar} target="_blank" rel="noopener noreferrer">
              Reservar una cita
            </a>
            <a className="o-enlace" href={emergencia} target="_blank" rel="noopener noreferrer">
              Tengo una emergencia
            </a>
          </div>
        </div>
        <div className="o-marco">
          <div className="o-hilo" />
          <Golden />
        </div>
      </section>

      <div className="o-resto">
        {destacados.length > 0 && (
          <section className="o-ancho o-destacados" aria-labelledby="titulo-destacados">
            <div className="o-intro-texto">
              <h2 id="titulo-destacados">Lo que hacemos cada día</h2>
              <p>El precio se conoce antes de empezar.</p>
              <Link className="o-enlace" href="/servicios">
                Ver servicios y precios
              </Link>
            </div>
            <ul className="o-tarjetas">
              {destacados.map((s) => (
                <li key={s.id}>
                  <Link href={`/servicios?s=${s.id}`}>
                    <span className="o-foto">
                      {s.imagen && (
                        <Image
                          src={`/img/${s.imagen}.webp`}
                          alt=""
                          fill
                          sizes="(max-width: 700px) 45vw, 220px"
                          style={{ objectPosition: ENCUADRE[s.imagen] }}
                        />
                      )}
                    </span>
                    <b>{s.nombre}</b>
                    <small>
                      {tieneRecargoPorTamano(s) && "desde "}
                      {formatearDinero(precioDesde(s))}
                    </small>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="o-visita" aria-labelledby="titulo-visita">
          <div className="o-ancho">
            <div className="o-visita-foto">
              <Image
                src="/img/revision.webp"
                alt="Revisión dental de un perro salchicha con guantes"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className="o-visita-texto">
              <h2 id="titulo-visita">Así es una visita en Olmo</h2>
              <ol>
                {VISITA.map(([momento, texto]) => (
                  <li key={momento}>
                    <b>{momento}</b>
                    <span>{texto}</span>
                  </li>
                ))}
              </ol>
              <a
                className="o-btn o-btn-oro"
                href={reservar}
                target="_blank"
                rel="noopener noreferrer"
              >
                Reservar una cita
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
