# Estado de Olmo

> Léelo al iniciar y actualízalo al terminar cada tarea. Lo marcado como hecho **existe y funciona**.

**Última actualización:** 2026-12-31
**Fase actual:** S0 terminada en local. S1 funciona, con un criterio pendiente.

## Hecho ✅

- Prototipo visual en `docs/prototipo/`: inicio, servicios, ficha, reserva, agenda del equipo y agente de WhatsApp de demostración. Abre con una entrada tipo video.
- README con diseño, arquitectura, módulos, roles, modelo de datos y plan.
- Documentos: base de datos, decisiones, seguridad, cumplimiento, IA y borrador de contrato.
- **S0 · Cimientos:** base de Trufa con la marca de Olmo (colores, Newsreader y Figtree, logotipo), Supabase local en los puertos 5572x, web en el 3008 y flujo de integración continua.
- **S1 · Acceso:** login con Turnstile, bloqueo por intentos, recuperación de contraseña, dos pasos para gerencia, invitación de usuarios y auditoría. Roles: `recepcion`, `auxiliar`, `veterinario`, `gerencia`.

**Tablas:** `negocios`, `modulos`, `negocio_modulos`, `perfiles`, `intentos_login`, `auditoria`, `limites_peticiones` y `consentimientos`.

**Verificado en local (2026-12-31):** `test:bd` (acceso, auditoría y seguridad), lint, formato, build y `npm audit` sin hallazgos. En navegador: entrada de recepción, recepción sin acceso a Usuarios, dos pasos de gerencia, invitación de un auxiliar y activación de su cuenta.

## En curso 🔄

- Nada.

## Siguiente ⏭️

1. Subir los cambios y confirmar la integración continua en verde en GitHub: todavía no ha corrido.
2. S2 · Sitio y servicios: portada con la entrada, servicios, precios y horario editables. La portada actual es provisional.

## Pendiente de fases anteriores

- **S1:** «Recepción no abre una consulta ni por la API» no se puede probar hasta que exista la tabla `consultas` (S6). Su política RLS y su prueba van en esa fase.

## Correcciones compartidas con Trufa

Fallos corregidos en un repositorio que también afectan al otro.

| Fecha | Qué se corrigió | Dónde falta |
|---|---|---|
| — | Todavía ninguna | — |
