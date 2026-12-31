# Decisiones de Olmo

Son **propuestas** hasta que Anthony las confirme. Al aprobar una, cambia su estado a «Aprobada» y anota la fecha. Vuelve al [README](../README.md).

| # | Decisión | Motivo | Estado |
|---|---|---|---|
| D-01 | Next.js + TypeScript para el sitio y el panel | Es el stack de Trufa y GymOS: un solo lenguaje y buen SEO | Aprobada 2026-12-30 |
| D-02 | Supabase sin backend propio | Autenticación, permisos, archivos y funciones en un mismo servicio | Aprobada 2026-12-30 |
| D-03 | `negocio_id` en todas las tablas desde el inicio | Añadirlo después obliga a migrar todo | Aprobada 2026-12-30 |
| D-04 | Las reglas críticas viven en PostgreSQL | Una validación solo en pantalla se puede saltar | Aprobada 2026-12-30 |
| D-05 | Agente de WhatsApp con menú y palabras clave | Predecible y de bajo costo; la IA se evalúa después | Propuesta |
| D-06 | Desarrollo en local; nube solo al mostrar o vender | El plan gratuito de Supabase permite 2 proyectos activos | Aprobada 2026-12-30 |
| D-07 | Olmo parte de una copia del código de Trufa y luego sigue su camino | Acceso, agenda, avisos, carnet y WhatsApp ya están hechos y probados. Olmo cambia el centro del sistema: consulta, presupuesto y receta | Aprobada 2026-12-30 |
| D-08 | Ningún tratamiento empieza sin presupuesto aceptado, salvo emergencia con motivo | Es lo que promete el sitio; la base lo impide aunque la pantalla falle | Propuesta |
| D-09 | Una consulta firmada no se edita; se agrega una nota de corrección | La historia debe mostrar qué se supo y cuándo | Propuesta |
| D-10 | Las citas reservan médico **y** sala | Dos médicos libres con una sola sala siguen siendo un solo turno | Propuesta |
| D-11 | La IA queda apagada; se activa por escrito y con evaluación de impacto | Lo exige la norma ecuatoriana de IA de 2026 | Propuesta |
| D-12 | El modelo propone y el servidor ejecuta | Un mensaje malicioso no puede cambiar permisos ni datos | Propuesta |
| D-13 | Respaldo cifrado de 30 días fuera de Supabase | Las copias de Supabase no incluyen los archivos | Propuesta |
| D-14 | La gran escala se calcula antes de aceptar datos reales | Puede obligar a tener delegado y auditoría | Propuesta |
| D-15 | Si hay panel, el negocio es responsable y la empresa de Anthony, encargada | Cada parte sabe qué debe cumplir | Propuesta |
| D-16 | Vender por niveles: web, web con agente o sistema con panel | No todos los clientes necesitan el panel | Propuesta |
| D-17 | Entrada tipo video de unos 4 s, que se puede saltar | Es lo que distingue a las versiones premium | Aprobada 2026-12-30 |

### La D-07 con más detalle

| Opción | A favor | En contra |
|---|---|---|
| **Copiar Trufa y separarse** (propuesta) | Se avanza rápido y Olmo puede cambiar sin afectar a nadie | Un arreglo de seguridad hay que llevarlo a los dos repositorios |
| Un solo sistema con dos temas, como Trufa y Lomito | Cada arreglo se hace una vez | Consulta, presupuesto y receta complicarían un sistema pensado para peluquería |
| Empezar de cero | Código a la medida | Repite trabajo ya probado |

## Preguntas para el primer cliente

Las respuestas pueden cambiar tablas o fases, así que conviene tenerlas antes de la S2.

- [ ] ¿Cuántos médicos y cuántas salas atienden a la vez?
- [ ] ¿Cómo llevan hoy la historia de cada mascota: papel, Excel u otro sistema?
- [ ] ¿Quién hace el presupuesto y cómo acepta el dueño: firma, WhatsApp o de palabra?
- [ ] ¿Atienden emergencias las 24 horas? El prototipo lo anuncia y hay que confirmarlo.
- [ ] ¿Tienen salas de espera separadas para perros y gatos? El prototipo lo promete.
- [ ] ¿El control dentro de 7 días es gratis? También está en el prototipo.
- [ ] ¿Qué les exige la autoridad para recetar y para usar medicamentos controlados?
- [ ] ¿Quién aprueba los textos de emergencia del agente?

## Pendientes generales

- [ ] Guardar el enlace y la licencia de cada foto del prototipo.
- [ ] Revisar en SENADI que el nombre Olmo esté disponible.
- [ ] Contrato y anticipo antes de cargar datos reales.
