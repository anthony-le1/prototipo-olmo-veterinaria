# Olmo

Sistema web para clínicas veterinarias: **sitio público con reservas**, **agenda del equipo**, **historia clínica con presupuesto aceptado antes de tratar**, **ficha digital de la mascota** y **agente de WhatsApp**.

**Versión:** premium del rubro veterinario · la sencilla es [Trufa](https://github.com/anthony-le1/prototipo-trufa-veterinaria)

**Estado:** en construcción · S0 a S2 (cimientos, acceso, sitio y servicios) funcionan en local · **Actualizado:** 2026-12-31

![Portada de Olmo](docs/portada.jpg)

**Stack:** Next.js (App Router) · TypeScript · Tailwind · shadcn/ui · Supabase (PostgreSQL, RLS, Auth, Storage, Edge Functions) · Vercel

## Contenido

[Qué resuelve](#qué-resuelve) · [Pilares](#pilares) · [Diseño](#diseño) · [Arquitectura](#arquitectura) · [Tecnologías](#tecnologías) · [Módulos](#módulos) · [Roles](#roles) · [Modelo de datos](#modelo-de-datos) · [Seguridad](#seguridad-y-datos-personales) · [Costos](#ambientes-y-costos) · [Plan](#plan-de-construcción)

**En archivos aparte**

- [Estado](docs/ESTADO.md): qué existe y qué sigue; se lee primero
- [Base de datos](docs/BASE-DE-DATOS.md): tablas, reglas, permisos y funciones
- [Decisiones](docs/DECISIONES.md): qué se propone, por qué y qué falta preguntar
- [Seguridad](docs/SEGURIDAD.md): aislamiento, auditoría, respaldos e incidentes
- [Cumplimiento](docs/CUMPLIMIENTO.md): datos personales, obligaciones y lista previa a la primera venta
- [IA](docs/IA.md): qué puede hacer un modelo, qué no y qué exige activarlo
- [Contrato, borrador](docs/legal/CONTRATO-BORRADOR.md): para revisar con un abogado
- [CLAUDE.md](CLAUDE.md): reglas para trabajar en este repositorio
- [Prototipo](docs/PROTOTIPO.md): cómo abrirlo, manual de uso y créditos

**Alcance sin definir.** Puede venderse como página web, como web con agente de WhatsApp o como sistema con panel. Este README describe el alcance completo; los [niveles](docs/CUMPLIMIENTO.md) indican qué cambia.

## Qué resuelve

La historia de la mascota está en papel o repartida en varios cuadernos, el dueño se entera del costo al final y los controles se olvidan.

**La regla que no se puede romper:** ningún tratamiento empieza sin un presupuesto aceptado. La única excepción es una emergencia, y queda escrito el motivo.

## Pilares

1. **El precio se conoce antes.** El dueño recibe el presupuesto, lo acepta y queda registrado cuándo y cómo.
2. **La historia no se reescribe.** Una consulta firmada no se edita; se corrige con una nota aparte.
3. **La hora es real.** Una cita ocupa al médico y también la sala.
4. **Se construye sobre lo ya probado.** [Trufa](https://github.com/anthony-le1/prototipo-trufa-veterinaria) ya tiene acceso, agenda, avisos, carnet y WhatsApp. Olmo parte de ahí y agrega la parte clínica.
5. **Listo para más de un cliente.** Toda tabla de negocio lleva `negocio_id`.
6. **Nada se borra.** Los registros se desactivan o se anulan con motivo. La excepción es el derecho de eliminación de datos personales, que se anonimizan.

### En qué se diferencia de Trufa

| | Trufa | Olmo |
|---|---|---|
| **Negocio** | Peluquería con veterinaria | Clínica veterinaria |
| **Centro del sistema** | Tablero de baño y corte | Consulta, presupuesto y receta |
| **Regla principal** | Un peluquero no atiende dos mascotas a la vez | Sin presupuesto aceptado no hay tratamiento |
| **Estilo** | Cálido y juguetón, rosa y vino | Lujo minimalista y serio, bosque y oro |

## Diseño

> El prototipo es la referencia visual. Esta sección describe cómo es hoy y se actualiza cuando algo cambie. Si no coinciden, manda lo que diga el [registro de cambios](#registro-de-cambios-de-diseño); si el cambio no está anotado, manda el prototipo.

![Animación de la portada de Olmo](docs/pantallas/animacion.gif)

El GIF va a 5 cuadros por segundo para que pese poco; en el prototipo el movimiento es fluido.

**Estilo:** lujo minimalista y serio. Fondo crema, mucho espacio, letra clásica, una sola foto protagonista y arcos como forma de la marca.

**Frase de portada:** Medicina seria, con la calma que ellos necesitan.

### Entrada tipo video

![Entrada de Olmo](docs/pantallas/entrada.gif)

Es la firma de las versiones premium. Dura unos 4 segundos y se arma con la misma foto; no es un archivo de video. El GIF va a pocos cuadros.

| Segundo | Qué se ve |
|---|---|
| 0 a 1,5 | Penumbra verde; una luz cálida recorre la cara del golden, que tiene los ojos cerrados. Se dibuja el logotipo |
| 1,6 a 1,8 | Abre los ojos |
| 1,7 a 2,6 | Se aclara toda la escena |
| 2,3 a 4 | El encuadre se aleja hasta quedar en el arco de la portada |

**Reglas de la entrada**
- Se puede saltar con el botón, con un clic o con Esc.
- Solo aparece al llegar al inicio, no al abrir otra sección.
- Con movimiento reducido no aparece.
- Termina en el lugar exacto de la portada, sin corte.

### Color

![Paleta de Olmo](docs/pantallas/paleta.svg)

| Nombre | Valor | Dónde se usa |
|---|---|---|
| `fondo` | `#F7F2E9` | Fondo general, crema |
| `papel` | `#FFFCF6` | Tarjetas y campos |
| `bosque` | `#14342A` | Títulos, botón principal y bloques oscuros |
| `bosque-2` | `#1F4A3C` | Botón principal bajo el cursor |
| `salvia` | `#DDE3D2` | Selección y relleno de gráficos |
| `oro` | `#8A6420` | Detalles y foco sobre fondo claro |
| `oro-claro` | `#D6B36C` | Botón y detalles sobre fondo oscuro |
| `tinta` | `#1B2A24` | Texto |
| `tinta-suave` | `#55615A` | Texto secundario |
| `linea` | `#E0D6C4` | Separadores decorativos |
| `borde-control` | `#8F8570` | Bordes de fichas y campos |
| `urgente` | `#9A2F22` | Emergencias |

Contraste calculado con la fórmula de WCAG 2.2:

| Uso | Colores | Contraste | Resultado |
|---|---|---|---|
| Texto | `#1B2A24` sobre `#F7F2E9` | 13,4:1 | Cumple para texto |
| Texto secundario | `#55615A` sobre `#F7F2E9` | 5,8:1 | Cumple para texto |
| Botón principal | `#FFFFFF` sobre `#14342A` | 13,5:1 | Cumple para texto |
| Botón dorado | `#14342A` sobre `#D6B36C` | 6,8:1 | Cumple para texto |
| Detalle dorado | `#8A6420` sobre `#F7F2E9` | 4,8:1 | Cumple para texto |
| Borde de control | `#8F8570` sobre `#FFFCF6` | 3,6:1 | Cumple para controles |

### Tipografía

| Uso | Familia | Peso | Medida |
|---|---|---|---|
| Título de portada | Newsreader | 400 | `clamp(2.5rem, 4.9vw, 4.5rem)`, interlineado 1.08 |
| Títulos, horas y cifras | Newsreader | 400 | Espaciado −0.018em |
| Texto y botones | Figtree | 400 a 600 | `1rem`, interlineado 1.55 |

En el sistema se cargan con `next/font`, sin pedirlas a Google desde el navegador.

### Formas y espacios

| Elemento | Valor |
|---|---|
| Arcos | Portada: esquina superior izquierda de hasta 340 px; tarjetas: 120 px arriba y 14 px abajo |
| Tarjetas | Radio de 22 px con borde fino |
| Botones | Píldora de 46 a 52 px de alto |
| Ancho máximo | 1240 px |
| Cabecera | 80 px, fija arriba |
| Cortes de pantalla | 1000, 900, 700 y 520 px |

### Pantallas

| | |
|---|---|
| ![Servicios en la portada de Olmo](docs/pantallas/02-inicio.jpg)<br/>**Inicio.** Servicios con precio y cómo es una visita | ![Servicios de Olmo](docs/pantallas/03-servicios.jpg)<br/>**Servicios.** Precio, duración y qué incluye |
| ![Ficha de Olmo](docs/pantallas/04-ficha.jpg)<br/>**Mi mascota.** Peso, vacunas y visitas | ![Reserva de Olmo](docs/pantallas/05-reservar.jpg)<br/>**Reservar.** Servicio, día, hora y datos en una sola pantalla |
| ![Agenda de Olmo](docs/pantallas/06-equipo.jpg)<br/>**Equipo.** Agenda con un solo botón por cita | ![Olmo en tableta](docs/pantallas/tableta.jpg)<br/>**Tableta.** La portada conserva sus dos columnas |

La consulta, el presupuesto y la receta **todavía no tienen pantalla en el prototipo**. Se diseñan en la S6 con los mismos componentes.

### Componentes

| Componente | Cómo es |
|---|---|
| **Foto en arco** | Una foto por bloque, con tono cálido común |
| **Próxima hora libre** | Tarjeta sobre la portada; un clic lleva la hora a la reserva |
| **Fichas de opción** | Borde fino; verde bosque al elegir; tachadas si no hay cupo |
| **Resumen de la cita** | Bloque verde bosque que acompaña el formulario |
| **Fila de agenda** | Hora, mascota, servicio, estado y un botón con el siguiente paso |
| **Gráfico de peso** | Línea con cada valor escrito |

### Movimiento

| Qué se mueve | Cuándo | Cómo |
|---|---|---|
| **Entrada** | Al abrir el inicio | Descrita arriba; luego aparece la línea dorada del arco |
| **Golden** | Siempre | Respira en ciclos de 5,5 s y parpadea cada 2,6 a 5,8 s |
| **Trazos** | Al abrir la ficha o confirmar | El peso y el latido se dibujan en menos de 2 s |
| **Cambio de sección** | Al navegar | Sube 12 px y aparece en 0,6 s |

- **Curva:** `cubic-bezier(.22, 1, .36, 1)`: arranca rápido y frena suave.
- **Movimiento reducido:** sin animaciones; la foto queda fija.
- Todo es CSS y una segunda imagen para el párpado; no hace falta otra librería.

### Agente de WhatsApp

| | |
|---|---|
| ![Olmo en celular](docs/pantallas/celular-portada.jpg) | ![Agente de WhatsApp de Olmo en celular](docs/pantallas/celular-whatsapp.jpg) |

- **Posición:** abajo a la derecha. No oscurece ni tapa la página; el mismo botón abre y cierra.
- **Verde de WhatsApp** en el botón y la cabecera; colores de la marca en el resto.
- **Se presenta como asistente automático.** La emergencia es la primera opción del menú.

### Cómo pasa el diseño al sistema

Van en `src/app/globals.css`, con los nombres que usa shadcn/ui:

```css
:root {
  --background: #F7F2E9;
  --foreground: #1B2A24;
  --card: #FFFCF6;
  --card-foreground: #1B2A24;
  --popover: #FFFCF6;
  --popover-foreground: #1B2A24;
  --primary: #14342A;
  --primary-foreground: #FFFFFF;
  --secondary: #DDE3D2;
  --secondary-foreground: #14342A;
  --muted: #EEE8DB;
  --muted-foreground: #55615A;
  --accent: #DDE3D2;
  --accent-foreground: #14342A;
  --destructive: #9A2F22;
  --border: #E0D6C4;
  --input: #8F8570;
  --ring: #8A6420;
  --radius: 22px;

  /* propios de la marca */
  --marca-bosque-2: #1F4A3C;
  --marca-oro: #8A6420;
  --marca-oro-claro: #D6B36C;
}
```

- Cada componente usa estas variables; ningún color se escribe suelto.
- El panel no lleva arcos ni animaciones: ahí importa trabajar rápido.

### Qué se mantiene y qué puede cambiar

**Se mantiene**
- Sobriedad: una foto protagonista, poco texto y sin adornos que no informen.
- Verde bosque, crema y oro. El rojo solo para emergencias.
- El precio visible antes de reservar.

**Puede cambiar**
- Fotos, textos, precios y datos de ejemplo: hoy son ficticios.
- Nombre, logotipo y color de acento, cuando exista una marca real.
- Módulos visibles, según lo que contrate el cliente.

### Registro de cambios de diseño

Cada cambio se anota aquí, con su captura actualizada en `docs/pantallas/`.

| Fecha | Cambio | Motivo |
|---|---|---|
| 2026-12-25 | Se documenta el diseño del prototipo | Punto de partida |
| 2026-12-25 | Bordes de campos y fichas más oscuros | Tenían 2,1:1 de contraste y se necesitan 3:1 |
| 2026-12-30 | Entrada tipo video | Distingue a las versiones premium |
| 2026-12-30 | En celular, la foto va justo después del título | Debe verse desde el primer momento |
| 2026-12-31 | Sitio construido (S2): sin «Próxima hora libre», «Mi mascota», «Equipo» ni agente; «Reservar» abre WhatsApp. Capturas: [portada](docs/pantallas/s2-portada.jpg) y [servicios](docs/pantallas/s2-servicios.jpg) | Esas piezas llegan con la S3, S5 y S7 |

## Arquitectura

```mermaid
flowchart LR
  subgraph Personas
    P0["Dueño de la mascota"]
    U0["Recepción"]
    U1["Auxiliar"]
    U2["Veterinario"]
    U3["Gerencia"]
    W["Usuario de WhatsApp"]
  end
  subgraph Vercel["Vercel · Next.js"]
    SITIO["Sitio público<br/>Server Components"]
    ENL["Enlaces seguros<br/>carnet y presupuesto"]
    PROXY["proxy.ts<br/>sesión y CSP"]
    PANEL["Panel privado"]
  end
  subgraph Supabase
    AUTH["Auth<br/>sesión y dos pasos"]
    DB[("PostgreSQL<br/>RLS, vistas web_*, funciones")]
    ST["Storage<br/>exámenes privados"]
    EFW["Edge Function<br/>whatsapp-webhook"]
    EFN["Edge Function<br/>enviar-avisos"]
    CRON["pg_cron"]
  end
  subgraph Terceros
    META["WhatsApp Cloud API"]
    RES["Resend"]
    TS["Turnstile"]
  end
  P0 --> SITIO
  P0 --> ENL
  U0 --> PROXY
  U1 --> PROXY
  U2 --> PROXY
  U3 --> PROXY
  W --> META --> EFW --> DB
  SITIO -->|vistas web_* y reservas| DB
  SITIO -->|verifica| TS
  ENL -->|token que vence| DB
  PROXY --> PANEL
  PANEL --> AUTH
  PANEL -->|RLS y funciones| DB
  PANEL --> ST
  CRON --> EFN
  DB --> EFN
  EFN --> META
  EFN --> RES
```

### Cómo se conecta cada pieza

| De | A | Por dónde | Protección |
|---|---|---|---|
| Sitio público | PostgreSQL | Vistas `web_*`, solo lectura | Sin costos ni datos personales |
| Sitio público | PostgreSQL | Server Action de reserva | Turnstile, límite por IP y secreto del servidor |
| Dueño | Carnet y presupuesto | Enlace con token al azar | En la base solo se guarda su hash; vence y se puede revocar |
| Panel | PostgreSQL | `supabase-js` con la sesión del usuario | RLS por negocio y por rol |
| Panel | Funciones SQL | `rpc()` | Validan rol, reglas y dejan auditoría |
| Panel | Storage | Bucket privado | Enlaces temporales |
| WhatsApp | Edge Function `whatsapp-webhook` | Webhook de Meta | Firma HMAC verificada |
| PostgreSQL | Edge Function `enviar-avisos` | Cola en tabla y `pg_cron` | Un aviso no se envía dos veces |
| GitHub | Vercel y Supabase | Integración continua | Migraciones versionadas; nada a mano en producción |

La agenda se actualiza pidiendo la página cada 10 segundos, igual que en Trufa, para mantener la sesión en cookies `httpOnly`.

### Flujo principal

```mermaid
sequenceDiagram
  actor V as Veterinario
  actor D as Dueño
  participant N as Next.js
  participant B as PostgreSQL
  participant C as WhatsApp o correo
  V->>N: registra hallazgos y arma el presupuesto
  N->>B: enviar_presupuesto()
  B->>C: enlace que vence
  C-->>D: presupuesto con el detalle
  D->>N: acepta o rechaza
  N->>B: responder_presupuesto()
  alt Aceptado
    V->>N: registra el tratamiento
    N->>B: registrar_tratamiento()
    B-->>N: guardado y auditado
  else Emergencia
    V->>N: registra el tratamiento con el motivo
    B-->>N: guardado y marcado como emergencia
  else Rechazado o sin respuesta
    B-->>N: no deja registrar el tratamiento
    N-->>V: muestra qué falta
  end
  V->>N: firma la consulta
  Note over V,B: desde aquí la consulta no se edita
```

## Tecnologías

| Necesidad | Herramienta | Por qué |
|---|---|---|
| Sitio y panel | Next.js + TypeScript | Un solo lenguaje, buen SEO y vista previa al compartir por WhatsApp |
| Estilos | Tailwind CSS + shadcn/ui | Los valores del [diseño](#cómo-pasa-el-diseño-al-sistema) pasan a variables del tema |
| Formularios | React Hook Form + Zod | La misma validación en el navegador y en el servidor |
| Base de datos | PostgreSQL en Supabase | Permisos por fila y restricciones que impiden cruces |
| Archivos | Supabase Storage | Exámenes en un bucket privado con enlaces temporales |
| Tareas | pg_cron + Edge Functions | Avisos y limpieza sin un servidor propio |
| Correo | Resend | Avisos y recuperación de contraseña |
| WhatsApp | WhatsApp Business Cloud API | Canal oficial; menú y palabras clave, sin IA al inicio |
| Pruebas | SQL, axe y OWASP ZAP | Permisos, accesibilidad y seguridad |

Se usan las mismas versiones mayores que Trufa.

### Qué se reutiliza de Trufa

| Pieza | Fase en Trufa | Qué hay que hacer en Olmo |
|---|---|---|
| Base, RLS, auditoría y CI | S0 | Copiar y cambiar colores, tipografías y puertos |
| Acceso, dos pasos, invitaciones | S1 | Cambiar el rol `peluquero` por `auxiliar` |
| Servicios, precios y horario | S2 | Ajustar tipos de servicio |
| Agenda y reserva web | S3 | Agregar salas |
| Avisos y cola | S4 | Cambiar las etapas de la visita |
| Vacunas, peso y carnet | S5 | Cambiar el diseño |
| Agente de WhatsApp | S6 | Cambiar textos; los aprueba un veterinario |
| Respaldo, humo, ZAP y manuales | S7 | Copiar guiones y rehacer manuales |

Lo nuevo es la **consulta**, el **presupuesto**, el **tratamiento**, la **receta** y los **archivos clínicos**.

## Módulos

| Módulo | Qué hace | Fase |
|---|---|---|
| Sitio y servicios | Precios, duración y horario editables | MVP |
| Reserva en línea | Médico y sala libres; sin cruces | MVP |
| Mascotas y dueños | Ficha, alergias y notas | MVP |
| Agenda del equipo | En espera, en consulta, lista y entregada | MVP |
| Consulta | Motivo, hallazgos, diagnóstico y firma | MVP |
| Presupuesto | Detalle, envío y aceptación del dueño | MVP |
| Ficha digital | Vacunas, peso y visitas, con enlace | MVP |
| Receta | Medicamento, dosis y días | Fase 2 |
| Recordatorios | Citas, controles y vacunas | Fase 2 |
| Exámenes e imágenes | Archivos privados en la historia | Fase 2 |
| Cobro e inventario | Reutilizados de GymOS | Futuro |

## Roles

| Rol | Alcance |
|---|---|
| **Dueño de la mascota** | Reserva sin cuenta; ve el carnet y responde presupuestos con un enlace seguro. |
| **Recepción** | Agenda, dueños, envío de presupuestos y mensajes. No abre consultas. |
| **Auxiliar** | Agenda, peso y lectura de la historia. |
| **Veterinario** | Consultas, presupuestos, tratamientos, vacunas y recetas. |
| **Gerencia** | Servicios, precios, usuarios y reportes. |

## Modelo de datos

```mermaid
erDiagram
  duenos ||--|{ mascotas : tiene
  mascotas ||--o{ citas : agenda
  profesionales ||--o{ citas : atiende
  salas ||--o{ citas : ocupa
  citas ||--o| visitas : inicia
  citas ||--o| consultas : documenta
  consultas ||--o{ consulta_notas : corrige
  consultas ||--o{ presupuestos : propone
  presupuestos ||--|{ presupuesto_items : detalla
  presupuestos ||--o{ tratamientos : autoriza
  consultas ||--o{ tratamientos : incluye
  consultas ||--o{ recetas : emite
  mascotas ||--o{ vacunas : recibe
  mascotas ||--o{ pesos : controla
```

El detalle de campos, las reglas en SQL y los permisos están en [Base de datos](docs/BASE-DE-DATOS.md).

### Estados de `presupuestos`

```mermaid
stateDiagram-v2
  [*] --> borrador
  borrador --> enviado
  enviado --> aceptado : responde el dueño
  enviado --> rechazado : responde el dueño
  enviado --> vencido : pasa la fecha
  rechazado --> [*]
  vencido --> [*]
  aceptado --> [*] : autoriza el tratamiento
```

Un presupuesto rechazado o vencido no se reabre: se crea otro.

## Seguridad y datos personales

**Acceso**
- Tres capas: `proxy.ts`, verificación en el servidor y RLS.
- Sin registro público: los usuarios entran por invitación. Bloqueo de 15 minutos tras 3 intentos y dos pasos para gerencia.
- Los secretos viven en Vercel y en Supabase, nunca en el repositorio ni en el navegador.

**Datos personales**
- La historia de la mascota no es dato de salud de una persona, pero está ligada a su dueño y se protege igual.
- Los enlaces del carnet y del presupuesto usan un token al azar, vencen y se pueden revocar.
- El celular se usa para avisos de la cita. Los recordatorios de vacunas llevan un permiso aparte, sin marcar por defecto.
- En emergencias, el agente deriva a una persona y **no diagnostica**: sus textos los debe aprobar un veterinario.

**Inteligencia artificial:** apagada por defecto. Se activa por escrito, después de evaluar riesgos.

El detalle está en [Seguridad](docs/SEGURIDAD.md), [Cumplimiento](docs/CUMPLIMIENTO.md) e [IA](docs/IA.md). Es una guía técnica, no asesoría legal.

## Ambientes y costos

| Servicio | Al inicio | Con cliente |
|---|---|---|
| Vercel | Hobby, solo para demostraciones | Pro, porque Hobby no admite uso comercial |
| Supabase | Local con Docker; nube gratis para la demo | Pro, desde $25 al mes |
| Resend | Plan gratuito | Según volumen |
| WhatsApp | Número de prueba de Meta | Meta cobra por mensaje; lo paga la clínica |
| Dominio | Subdominio de Vercel | A nombre de la clínica |

- Supabase gratis permite 2 proyectos activos por cuenta. Por eso se desarrolla en local. [Precios](https://supabase.com/pricing)
- Desde el 1 de octubre de 2026, Meta también cobra las respuestas dentro de la ventana de 24 horas. [Precios de WhatsApp](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)

Precios revisados el 2026-12-24; confírmalos antes de cotizar.

## Estructura prevista

```text
src/
  app/(sitio)/            Sitio público
  app/panel/(privado)/    Panel, una carpeta por módulo
  components/             Interfaz compartida
  lib/                    Validaciones, fechas, dinero y clientes de Supabase
  proxy.ts                Sesión y cabeceras
supabase/
  migrations/             Cambios de la base, versionados
  functions/              invitar-usuario · whatsapp-webhook · enviar-avisos
  tests/                  Pruebas de permisos y reglas
docs/                     Esta documentación
  prototipo/              Referencia visual
```

## Plan de construcción

| Fase | Entrega | Se da por terminada cuando |
|---|---|---|
| S0 · Cimientos | Base de Trufa con la marca de Olmo, Supabase local y CI | El proyecto compila y las pruebas de RLS pasan |
| S1 · Acceso | Login, dos pasos, roles nuevos y auditoría | Recepción no abre una consulta ni por la API |
| S2 · Sitio y servicios | Portada, servicios, precios y horario | El precio de la web sale del panel |
| S3 · Agenda y salas | Reserva en línea con médico y sala | Dos reservas de la misma sala: solo entra una |
| S4 · Agenda del equipo | Etapas de la visita y aviso de lista | El aviso se envía una sola vez |
| S5 · Ficha digital | Vacunas, peso, visitas y enlace seguro | Un enlace revocado deja de abrir |
| S6 · Consulta y presupuesto | Historia, presupuesto, tratamiento y firma | Sin presupuesto aceptado, la base rechaza el tratamiento |
| S7 · Receta y WhatsApp | Receta, agente y recordatorios | Una emergencia llega a una persona |
| S8 · Cierre | OWASP ZAP, accesibilidad, respaldo y manuales | Restaurar un respaldo funciona |
| **Antes de producción** 🔒 | [Lista obligatoria de seguridad](docs/ANTES-DE-PRODUCCION.md) | Todas las casillas están marcadas, con fecha |

De la S0 a la S5 casi todo es adaptar lo que ya funciona en Trufa. **El trabajo nuevo está en la S6.**

**El plan empezó el 2026-12-30.** El avance está en [Estado](docs/ESTADO.md). Hasta tener un cliente con contrato solo se usan datos ficticios.

**Fuera de la versión 1:** facturación electrónica, pagos en línea, hospitalización y aplicación móvil nativa.

## Ver el prototipo

```bash
python -m http.server 8000 -d docs/prototipo
```

Abre `http://localhost:8000`. El manual de uso está en [Prototipo](docs/PROTOTIPO.md).

---

Proyecto de Anthony L.
