"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Retrato de la portada: respira con CSS y parpadea con una segunda imagen para el párpado
export function Golden() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const esperas: number[] = [];
    const en = (ms: number, accion: () => void) => esperas.push(window.setTimeout(accion, ms));
    const cerrar = (ms: number) => {
      ref.current?.classList.add("o-cerrados");
      en(ms, () => ref.current?.classList.remove("o-cerrados"));
    };
    const parpadear = () => {
      cerrar(135);
      if (Math.random() < 0.25) en(300, () => cerrar(120));
      en(2600 + Math.random() * 3200, parpadear);
    };
    en(2400, parpadear);
    return () => esperas.forEach(clearTimeout);
  }, []);

  return (
    <div className="o-arco">
      <div className="o-retrato" ref={ref}>
        <Image
          className="o-base"
          src="/img/golden.webp"
          alt="Golden retriever sentado, mirando a la cámara"
          width={1398}
          height={1160}
          unoptimized
          priority
        />
        <Image
          className="o-parpado"
          src="/img/parpado.webp"
          alt=""
          width={480}
          height={180}
          unoptimized
        />
      </div>
    </div>
  );
}
