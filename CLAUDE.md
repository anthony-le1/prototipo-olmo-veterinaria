# CLAUDE.md — Olmo

Instrucciones para cualquier IA o persona que trabaje en este repositorio. Léelas antes de empezar.

## Estado

**S0, S1 y S2 construidas** (2026-12-31); sigue la S3. Lee primero `docs/ESTADO.md`: dice qué existe y qué sigue. El prototipo visual está en `docs/prototipo/` y es la referencia de diseño. El alcance comercial no está definido: puede ser solo la web, la web con agente o el sistema con panel (ver `docs/CUMPLIMIENTO.md`). No cargues datos reales de personas en este repositorio.

## Qué leer

| Si la tarea toca… | Lee antes |
|---|---|
| Diseño, colores o animaciones | `README.md`, sección Diseño |
| Base de datos | `docs/BASE-DE-DATOS.md` y `docs/SEGURIDAD.md` |
| Datos de personas, formularios o avisos | `docs/CUMPLIMIENTO.md` |
| El agente de WhatsApp o un modelo de IA | `docs/IA.md` |
| Una decisión ya tomada | `docs/DECISIONES.md` |

## Reglas que no se rompen

1. **Cada negocio ve solo lo suyo.** `negocio_id` y RLS en toda tabla. El valor sale de la sesión con `mi_negocio()`, nunca de un dato enviado por el navegador, el chat o un modelo.
2. **Secretos fuera del código, del navegador y de las tablas.** Se guardan en los secretos del servidor o en Supabase Vault.
3. **Nada de datos personales en `console.log`,** errores, analítica ni mensajes de commit. Se registran identificadores.
4. **La auditoría no se edita ni se borra.**
5. **No se agrega un dato personal nuevo** sin anotarlo en `docs/CUMPLIMIENTO.md` con su motivo y su plazo.
6. **No se agrega un proveedor, SDK o modelo** sin anotarlo en la tabla de proveedores.
7. **La IA está apagada por defecto.** No decide, no escribe SQL y no elige de qué negocio son los datos.
8. **Ningún tratamiento empieza sin presupuesto aceptado,** salvo una emergencia con motivo escrito. La regla vive en la base, no solo en la pantalla.
9. **Una consulta firmada no se edita.** Se corrige con una nota aparte.
10. **El agente nunca da un diagnóstico.** Sus textos de emergencia los aprueba un veterinario.
11. **La entrada siempre se puede saltar** y no aparece con movimiento reducido.
12. **No se afirma que el sistema «cumple la ley»** en textos comerciales. Eso lo confirma un abogado.

## Código que viene de Trufa

[Trufa](https://github.com/anthony-le1/prototipo-trufa-veterinaria) ya tiene construidos acceso, agenda, avisos, carnet y WhatsApp. Antes de escribir una pieza, revisa la tabla «Qué se reutiliza» del README. Si corriges un fallo de seguridad en código compartido, anótalo en `docs/ESTADO.md` para llevarlo también al otro repositorio.

## Comandos

```bash
npx supabase start          # Supabase local (Docker); API en :55721, correos en :55724
npx supabase db reset       # recrea la base con migraciones y datos de ejemplo
npm run configurar:local    # después de cada reset: secreto del servidor en Vault
npm run dev                 # http://localhost:3008
npm run test:bd             # pruebas de permisos y RLS
npm run lint && npm run format:check && npm run build
```

La primera vez, copia `.env.example` a `.env.local` y pon las claves que muestra `npx supabase status`. Usuarios de ejemplo: `<rol>@olmo-demo.test`, con la contraseña escrita en `supabase/seed.sql`.

## Antes de producción 🔒

Si la tarea es desplegar, cargar datos reales o entregar a un cliente, lee primero `docs/ANTES-DE-PRODUCCION.md`. Si queda una casilla sin marcar, **detente y díselo a Anthony**. No la marques sin haberlo comprobado.

## Al terminar

- Actualiza `docs/ESTADO.md`: qué quedó hecho, archivos o tablas nuevas y qué sigue.
- Cambio visual: actualiza la captura y el registro de cambios de diseño del README.
- Decisión nueva: anótala en `docs/DECISIONES.md`.
- Tabla nueva: agrega su política RLS y su prueba en el mismo cambio.
