// Árbol y nombre, tal como en docs/prototipo. El color lo hereda del texto.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-center gap-2 font-titulos leading-none ${className}`}>
      <svg
        viewBox="0 0 34 40"
        aria-hidden
        className="h-[1.2em] w-auto fill-none stroke-current [stroke-width:2.2] [stroke-linecap:round] [stroke-linejoin:round]"
      >
        <path d="M17 38V14M17 30c-9 0-14-6-14-13C3 9 9 3 17 2c8 1 14 7 14 15 0 7-5 13-14 13M17 23l6-5M17 18l-6-5" />
      </svg>
      Olmo
    </p>
  );
}
