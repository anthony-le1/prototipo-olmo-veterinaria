"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  formatearDinero,
  formatearDuracion,
  precioDesde,
  tieneRecargoPorTamano,
} from "@/lib/precios";
import type { ServicioWeb } from "@/lib/web/datos";
import { ENCUADRE } from "@/lib/web/fotos";

const precio = (s: ServicioWeb) =>
  `${tieneRecargoPorTamano(s) ? "desde " : ""}${formatearDinero(precioDesde(s))}`;

export function ListaServicios({
  servicios,
  inicial,
  whatsapp,
}: {
  servicios: ServicioWeb[];
  inicial?: string;
  whatsapp: string;
}) {
  const [elegido, setElegido] = useState(inicial);
  const detalle = useRef<HTMLDivElement>(null);
  const s = servicios.find((x) => x.id === elegido) ?? servicios[0];

  function elegir(id: string) {
    setElegido(id);
    // En pantallas angostas el detalle queda debajo de la lista
    if (matchMedia("(max-width: 900px)").matches) {
      const sinAnimar = matchMedia("(prefers-reduced-motion: reduce)").matches;
      detalle.current?.scrollIntoView({ behavior: sinAnimar ? "auto" : "smooth" });
    }
  }

  return (
    <div className="o-servicios">
      <ul className="o-lista">
        {servicios.map((x) => (
          <li key={x.id}>
            <button type="button" aria-pressed={x.id === s.id} onClick={() => elegir(x.id)}>
              <b>{x.nombre}</b>
              <i>{precio(x)}</i>
              <small>
                {x.descripcion && `${x.descripcion}. `}
                {formatearDuracion(x.duracion_min)}
              </small>
            </button>
          </li>
        ))}
      </ul>
      <div className="o-detalle" ref={detalle} aria-live="polite">
        {s.imagen && (
          <div className="o-detalle-foto">
            <Image
              key={s.id}
              src={`/img/${s.imagen}.webp`}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 560px"
              style={{ objectPosition: ENCUADRE[s.imagen] }}
            />
          </div>
        )}
        <h2>{s.nombre}</h2>
        {s.incluye.length > 0 && (
          <ul className="o-incluye">
            {s.incluye.map((punto) => (
              <li key={punto}>{punto}</li>
            ))}
          </ul>
        )}
        <a
          className="o-btn"
          href={whatsapp + encodeURIComponent(s.nombre)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Reservar {s.nombre.toLowerCase()}
        </a>
      </div>
    </div>
  );
}
