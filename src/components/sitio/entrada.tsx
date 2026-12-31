"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Entrada tipo video (README, Diseño): penumbra, la luz recorre la cara, abre los ojos y el
// encuadre baja hasta el arco de la portada. Portada de docs/prototipo/js/entrada.js.
// Se salta con el botón, un clic o Esc, y no aparece con movimiento reducido (regla 11).

// Solo cambia en el navegador: al volver al inicio sin recargar, no se repite
let yaVista = false;

const DURACION = 4.1;
const suave = (x: number) => {
  const v = Math.max(0, Math.min(1, x));
  return v * v * (3 - 2 * v);
};

export function Entrada() {
  const [visible, setVisible] = useState(() => !yaVista);
  const raiz = useRef<HTMLDivElement>(null);
  const cuadro = useRef<HTMLDivElement>(null);
  const parpado = useRef<HTMLImageElement>(null);
  const sombra = useRef<HTMLDivElement>(null);
  const luz = useRef<HTMLDivElement>(null);
  const nombre = useRef<HTMLParagraphElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const terminar = useRef(() => {});

  useEffect(() => {
    const I = raiz.current;
    const C = cuadro.current;
    const O = parpado.current;
    const Q = sombra.current;
    const L = luz.current;
    const N = nombre.current;
    const B = boton.current;
    const K = lienzo.current;
    const A = document.querySelector<HTMLElement>(".o-arco");
    const x2 = K?.getContext("2d");
    if (!I || !C || !O || !Q || !L || !N || !B || !K || !A || !x2) return;

    const html = document.documentElement;
    const trazo = N.querySelector<SVGElement>("svg");
    let cuadroPendiente = 0;
    let fin = false;
    let t = 0;
    let anterior = 0;
    let ancho = 0;
    let alto = 0;

    const limpiar = () => {
      cancelAnimationFrame(cuadroPendiente);
      removeEventListener("keydown", tecla);
      html.classList.remove("o-intro", "o-llega");
    };
    const acabar = () => {
      if (fin) return;
      fin = true;
      yaVista = true;
      limpiar();
      setVisible(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") acabar();
    };
    terminar.current = acabar;

    // Si el navegador tardó tanto que el respaldo de CSS ya la ocultó, no se reinicia
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      getComputedStyle(I).visibility === "hidden"
    ) {
      cuadroPendiente = requestAnimationFrame(acabar);
      return limpiar;
    }

    I.dataset.activa = "";
    html.classList.add("o-intro", "o-visto");
    addEventListener("keydown", tecla);
    B.focus({ preventScroll: true });

    const motas = Array.from({ length: 34 }, () => [
      Math.random(),
      Math.random(),
      0.6 + Math.random() * 1.7,
      Math.random() * 6.28,
      0.3 + Math.random() * 0.7,
    ]);

    const paso = (ahora: number) => {
      if (fin) return;
      t += t ? Math.min(0.05, (ahora - anterior) / 1000) : 0.001;
      anterior = ahora;
      if (t >= DURACION) return acabar();

      const vw = I.clientWidth;
      const vh = I.clientHeight;
      const b = A.getBoundingClientRect();
      if (!b.width) return acabar();
      if (ancho !== vw || alto !== vh) {
        ancho = K.width = vw;
        alto = K.height = vh;
      }

      const pw = Math.max(b.width, 1.205 * b.height);
      const ph = (pw * 1160) / 1398;
      const cx = b.width - pw * 0.345;
      const cy = b.height - ph * 0.64;
      let e = Math.max(0, Math.min(1, (t - 2.35) / 1.7));
      e = e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
      const z0 =
        1.03 *
        Math.max(
          (0.44 * vw) / (pw * 0.345),
          (0.56 * vw) / cx,
          (0.44 * vh) / cy,
          (0.56 * vh) / (ph * 0.64),
        ) *
        (1.07 - 0.07 * suave(t / 2.5));
      const escala = z0 * Math.pow(1 / z0, e);
      const g = Math.abs(z0 - 1) < 0.01 ? e : (z0 - escala) / (z0 - 1);
      const X = vw * 0.56 - cx * z0;
      const Y = vh * 0.44 - cy * z0;
      const x = X + (b.left - X) * g;
      const y = Y + (b.top - Y) * g;
      C.style.width = `${b.width}px`;
      C.style.height = `${b.height}px`;
      C.style.transform = `translate(${x}px,${y}px) scale(${escala})`;
      if (e > 0) {
        const radio = (parseFloat(getComputedStyle(A).borderTopLeftRadius) || 0) * suave(e * 1.3);
        I.style.clipPath = `inset(${Math.max(0, y)}px ${Math.max(0, vw - x - b.width * escala)}px ${Math.max(0, vh - y - b.height * escala)}px ${Math.max(0, x)}px round ${radio}px 0 0 0)`;
        if (e > 0.45) html.classList.add("o-llega");
      }
      O.style.opacity = String(1 - suave((t - 1.62) / 0.2));

      // La luz entra por la izquierda y se abre
      const l = suave((t - 0.15) / 1.75);
      const abre = suave((t - 1.45) / 1.1);
      const lx = 26 + l * 34;
      const rr = 17 + l * 23 + abre * 120;
      Q.style.background = `radial-gradient(ellipse ${rr * 1.05}vmax ${rr}vmax at ${lx}% ${30 + l * 12}%,rgba(5,15,11,${0.96 * (1 - suave((t - 0.1) / 1.3))}),rgba(5,15,11,.93) 72%,#050F0B)`;
      Q.style.opacity = String(1 - suave((t - 1.7) / 0.95));
      L.style.transform = `translateX(${-55 + l * 62}%)`;
      L.style.opacity = String((1 - suave((t - 2.3) / 1.1)) * suave(t / 0.5));

      x2.clearRect(0, 0, vw, vh);
      const brillo = suave((t - 0.3) / 0.8) * (1 - suave((t - 2.3) / 0.9));
      if (brillo > 0.01) {
        x2.fillStyle = "#FFE2A8";
        for (const [mx, my, r, fase, v] of motas) {
          const px = ((mx + t * 0.018 * v) % 1) * vw;
          const py = ((my - t * 0.03 * v + 1) % 1) * vh;
          const cerca = Math.exp(-Math.pow(((px / vw) * 100 - lx) / 26, 2));
          x2.globalAlpha = brillo * cerca * (0.35 + 0.45 * Math.sin(fase + t * 3) ** 2);
          x2.beginPath();
          x2.arc(px, py, r, 0, 6.3);
          x2.fill();
        }
      }

      N.style.opacity = String(suave((t - 0.65) / 0.6) * (1 - suave((t - 2.15) / 0.45)));
      if (trazo) trazo.style.strokeDashoffset = String(140 * (1 - suave((t - 0.65) / 1.1)));
      B.style.opacity = String(1 - suave(e * 4));
      B.style.visibility = e > 0.3 ? "hidden" : "";
      cuadroPendiente = requestAnimationFrame(paso);
    };
    cuadroPendiente = requestAnimationFrame(paso);
    return limpiar;
  }, []);

  if (!visible) return null;

  return (
    <div className="o-entrada" ref={raiz} onClick={() => terminar.current()}>
      <div className="o-entrada-cuadro" ref={cuadro} aria-hidden>
        <div className="o-retrato">
          <Image
            className="o-base"
            src="/img/golden.webp"
            alt=""
            width={1398}
            height={1160}
            unoptimized
            priority
          />
          <Image
            ref={parpado}
            className="o-parpado"
            src="/img/parpado.webp"
            alt=""
            width={480}
            height={180}
            unoptimized
            priority
          />
        </div>
      </div>
      <div className="o-entrada-luz" ref={luz} />
      <div className="o-entrada-sombra" ref={sombra} />
      <canvas ref={lienzo} aria-hidden />
      <p ref={nombre} aria-hidden>
        <svg viewBox="0 0 34 40">
          <path d="M17 38V14M17 30c-9 0-14-6-14-13C3 9 9 3 17 2c8 1 14 7 14 15 0 7-5 13-14 13M17 23l6-5M17 18l-6-5" />
        </svg>
        Olmo
      </p>
      <button type="button" ref={boton}>
        Saltar
      </button>
    </div>
  );
}
