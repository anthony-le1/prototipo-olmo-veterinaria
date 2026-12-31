// Roles del panel (README, sección Roles). La base valida los mismos valores en perfiles.rol.
export const ROLES = ["recepcion", "auxiliar", "veterinario", "gerencia"] as const;
export type Rol = (typeof ROLES)[number];

export const NOMBRE_ROL: Record<Rol, string> = {
  recepcion: "Recepción",
  auxiliar: "Auxiliar",
  veterinario: "Veterinario",
  gerencia: "Gerencia",
};

export const ALCANCE_ROL: Record<Rol, string> = {
  recepcion: "Agenda, dueños, envío de presupuestos y mensajes.",
  auxiliar: "Agenda, peso y lectura de la historia.",
  veterinario: "Consultas, presupuestos, tratamientos, vacunas y recetas.",
  gerencia: "Servicios, precios, usuarios y reportes. Entra con verificación en dos pasos.",
};

// Roles que deben completar el segundo factor (igual que mi_negocio() en la base)
export const ROLES_CON_DOS_PASOS: readonly Rol[] = ["gerencia"];

export const esRol = (valor: string): valor is Rol => (ROLES as readonly string[]).includes(valor);
