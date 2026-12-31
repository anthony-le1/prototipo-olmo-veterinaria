# Estado de Olmo

> Léelo al iniciar y actualízalo al terminar cada tarea. Lo marcado como hecho **existe y funciona**.

**Última actualización:** 2026-12-31
**Fase actual:** S0 y S2 terminadas. S1 funciona, con un criterio pendiente. Sigue la S3.

## Hecho ✅

- Prototipo visual en `docs/prototipo/`: inicio, servicios, ficha, reserva, agenda del equipo y agente de WhatsApp de demostración. Abre con una entrada tipo video.
- README con diseño, arquitectura, módulos, roles, modelo de datos y plan.
- Documentos: base de datos, decisiones, seguridad, cumplimiento, IA y borrador de contrato.
- **S0 · Cimientos:** base de Trufa con la marca de Olmo (colores, Newsreader y Figtree, logotipo), Supabase local en los puertos 5572x, web en el 3008 y flujo de integración continua.
- **S1 · Acceso:** login con Turnstile, bloqueo por intentos, recuperación de contraseña, dos pasos para gerencia, invitación de usuarios y auditoría. Roles: `recepcion`, `auxiliar`, `veterinario`, `gerencia`.
- **S2 · Sitio y servicios:** portada con la entrada tipo video (`src/components/sitio/`), página `/servicios`, pie con el horario y feriados, y panel para editar servicios, precios, «qué incluye», extras y horario. El precio de la web sale del panel.

**Tablas de S2:** `servicios`, `servicio_tamanos`, `extras`, `horario_atencion`, `excepciones_horario`; vistas `web_negocios`, `web_servicios`, `web_extras`, `web_horario`, `web_excepciones`.

**Verificado de S2 (2026-12-31):** prueba `servicios.sql`; en navegador: entrada (se salta con botón y Esc, no aparece con movimiento reducido ni al volver al inicio), precio y horario cambiados en el panel visibles en la web, celular sin desborde y sin errores de consola.

**Tablas:** `negocios`, `modulos`, `negocio_modulos`, `perfiles`, `intentos_login`, `auditoria`, `limites_peticiones` y `consentimientos`.

**Verificado en local (2026-12-31):** `test:bd` (acceso, auditoría y seguridad), lint, formato, build y `npm audit` sin hallazgos. En navegador: entrada de recepción, recepción sin acceso a Usuarios, dos pasos de gerencia, invitación de un auxiliar y activación de su cuenta.

## En curso 🔄

- Nada.

## Antes de producción 🔒

- [ ] Completar la [lista obligatoria de seguridad](ANTES-DE-PRODUCCION.md), incluido activar Dependabot. Sin ella no se cargan datos reales.

## Siguiente ⏭️

1. S3 · Agenda y salas: salas, profesionales, mascotas y reserva en línea sin cruces.
2. Con la S3, «Reservar» deja de abrir WhatsApp y aparece la tarjeta «Próxima hora libre».

## Pendiente de confirmar antes de mostrar a un cliente

El sitio repite promesas del prototipo que aún son ficticias o no están construidas: emergencias las 24 horas, salas separadas para perros y gatos, control gratis dentro de 7 días y receta en la ficha. El número de WhatsApp de los datos de ejemplo también es inventado. Ver [preguntas para el primer cliente](DECISIONES.md#preguntas-para-el-primer-cliente).

## Pendiente de fases anteriores

- **S1:** «Recepción no abre una consulta ni por la API» no se puede probar hasta que exista la tabla `consultas` (S6). Su política RLS y su prueba van en esa fase.

## Correcciones compartidas con Trufa

Fallos corregidos en un repositorio que también afectan al otro.

| Fecha | Qué se corrigió | Dónde falta |
|---|---|---|
| — | Todavía ninguna | — |
