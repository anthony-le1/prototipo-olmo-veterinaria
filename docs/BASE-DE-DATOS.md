# Base de datos de Olmo

Diseño propuesto para PostgreSQL en Supabase. Todavía no existe; se ajusta al empezar la construcción. Vuelve al [README](../README.md).

## Convenciones

- Llave primaria `uuid default gen_random_uuid()`.
- `negocio_id uuid not null` en toda tabla de negocio. En las tablas de abajo no se repite.
- Las llaves foráneas incluyen `negocio_id`, para que nada apunte a datos de otra clínica.
- Dinero en `numeric(10,2)`; momentos en `timestamptz`; días en `date`. Zona horaria: `America/Guayaquil`.
- Nombres en español y `snake_case`.
- Los catálogos usan `activo`; los movimientos usan `anulado`, `motivo_anulacion`, `anulado_por` y `anulado_en`.
- El precio se copia al registrar la operación, para que un cambio de tarifa no altere el historial.

## Tablas que vienen de Trufa

Ya están construidas y probadas allí. Se copian sus migraciones y se ajusta lo indicado.

| Tablas | Qué cambia en Olmo |
|---|---|
| `negocios`, `modulos`, `negocio_modulos`, `auditoria`, `consentimientos`, `limites_peticiones`, `intentos_login` | Nada |
| `perfiles` | Roles: `recepcion`, `auxiliar`, `veterinario`, `gerencia` |
| `servicios`, `servicio_tamanos`, `extras`, `horario_atencion`, `excepciones_horario` | El tamaño solo se usa en estética |
| `duenos`, `mascotas` | Se agregan `especie`, `sexo`, `esterilizado` y `microchip` |
| `profesionales`, `citas`, `cita_extras` | La cita también reserva una **sala** |
| `visitas`, `visita_eventos`, `avisos` | Etapas propias: ver abajo |
| `vacunas`, `pesos`, `enlaces_carnet` | Nada |
| `conversaciones`, `mensajes_whatsapp` | Textos del agente |

## Tablas nuevas

| Tabla | Campos principales |
|---|---|
| **salas** | nombre, solo_gatos, activo |
| **consultas** | cita_id, veterinario_id, motivo, hallazgos, diagnostico, indicaciones, proximo_control, firmada_en |
| **consulta_notas** | consulta_id, texto, creado_por, creado_en — **solo insert** |
| **presupuestos** | consulta_id, estado (`borrador` / `enviado` / `aceptado` / `rechazado` / `vencido`), total, vence_en, respondido_en, medio (`firma` / `enlace` / `whatsapp`) |
| **presupuesto_items** | presupuesto_id, descripcion, cantidad, precio |
| **tratamientos** | consulta_id, presupuesto_id, descripcion, es_emergencia, motivo_emergencia, realizado_en, realizado_por |
| **recetas** | consulta_id, veterinario_id, emitida_en, anulada |
| **receta_items** | receta_id, medicamento, dosis, frecuencia, dias |
| **archivos_clinicos** | mascota_id, consulta_id, tipo (`examen` / `imagen`), ruta en un bucket privado |

## Relaciones

```mermaid
erDiagram
  negocios ||--o{ duenos : atiende
  duenos ||--|{ mascotas : tiene
  mascotas ||--o{ citas : agenda
  profesionales ||--o{ citas : atiende
  salas ||--o{ citas : ocupa
  servicios ||--o{ citas : define
  citas ||--o| visitas : inicia
  visitas ||--o{ visita_eventos : registra
  citas ||--o| consultas : documenta
  consultas ||--o{ consulta_notas : corrige
  consultas ||--o{ presupuestos : propone
  presupuestos ||--|{ presupuesto_items : detalla
  presupuestos ||--o{ tratamientos : autoriza
  consultas ||--o{ tratamientos : incluye
  consultas ||--o{ recetas : emite
  recetas ||--|{ receta_items : contiene
  mascotas ||--o{ vacunas : recibe
  mascotas ||--o{ pesos : controla
  mascotas ||--o{ archivos_clinicos : guarda
  mascotas ||--o{ enlaces_carnet : comparte
```

## Las reglas principales, en la base

> 1. Un médico, una sala y una mascota no están en dos citas a la vez.
> 2. Ningún tratamiento empieza sin presupuesto aceptado, salvo una emergencia con motivo.
> 3. Una consulta firmada no se edita.

```sql
create extension if not exists btree_gist;

create table citas (
  id uuid primary key default gen_random_uuid(),
  negocio_id uuid not null,
  mascota_id uuid not null,
  profesional_id uuid not null,
  sala_id uuid not null,
  periodo tstzrange not null check (not isempty(periodo)),
  estado text not null default 'pendiente'
    check (estado in ('pendiente','confirmada','cancelada','no_asistio','atendida')),
  constraint profesional_sin_cruce exclude using gist
    (profesional_id with =, periodo with &&) where (estado <> 'cancelada'),
  constraint sala_sin_cruce exclude using gist
    (sala_id with =, periodo with &&) where (estado <> 'cancelada'),
  constraint mascota_sin_cruce exclude using gist
    (mascota_id with =, periodo with &&) where (estado <> 'cancelada')
);

create table consultas (
  id uuid primary key default gen_random_uuid(),
  negocio_id uuid not null,
  diagnostico text,
  firmada_en timestamptz,
  unique (id, negocio_id)
);

create function consulta_firmada_intocable() returns trigger
language plpgsql set search_path = '' as $$
begin
  if old.firmada_en is not null then
    raise exception 'La consulta ya está firmada: agrega una nota de corrección';
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;
create trigger consulta_sin_cambios before update or delete on consultas
  for each row execute function consulta_firmada_intocable();

create table presupuestos (
  id uuid primary key default gen_random_uuid(),
  negocio_id uuid not null,
  consulta_id uuid not null,
  estado text not null default 'borrador'
    check (estado in ('borrador','enviado','aceptado','rechazado','vencido')),
  foreign key (consulta_id, negocio_id) references consultas (id, negocio_id),
  unique (id, consulta_id, negocio_id)
);

create table tratamientos (
  id uuid primary key default gen_random_uuid(),
  negocio_id uuid not null,
  consulta_id uuid not null,
  presupuesto_id uuid,
  descripcion text not null,
  es_emergencia boolean not null default false,
  motivo_emergencia text,
  foreign key (consulta_id, negocio_id) references consultas (id, negocio_id),
  -- El presupuesto debe ser de la misma consulta
  foreign key (presupuesto_id, consulta_id, negocio_id)
    references presupuestos (id, consulta_id, negocio_id),
  constraint presupuesto_o_emergencia check (
    presupuesto_id is not null
    or (es_emergencia and length(trim(coalesce(motivo_emergencia, ''))) >= 10)
  )
);

create function exigir_presupuesto_aceptado() returns trigger
language plpgsql set search_path = '' as $$
declare v_estado text;
begin
  if new.presupuesto_id is null then return new; end if;
  select estado into v_estado from public.presupuestos
    where id = new.presupuesto_id for share;
  if v_estado is distinct from 'aceptado' then
    raise exception 'El presupuesto todavía no está aceptado';
  end if;
  return new;
end $$;
create trigger tratamiento_autorizado before insert or update on tratamientos
  for each row execute function exigir_presupuesto_aceptado();

alter table citas enable row level security;
alter table consultas enable row level security;
alter table presupuestos enable row level security;
alter table tratamientos enable row level security;
```

Este bloque es un extracto: las tablas reales llevan además las llaves hacia `negocios`, `mascotas`, `profesionales` y `salas`.

## Funciones

El dinero, los cupos y los presupuestos solo cambian mediante funciones. Cada una valida el rol, aplica la regla y escribe en `auditoria`.

| Función | Origen | Qué hace |
|---|---|---|
| `turnos_disponibles(servicio, fecha)` | Trufa, ampliada | Espacios con médico y sala libres |
| `reservar_turno_web(datos)` | Trufa | Registra la cita y la constancia del aviso |
| `avanzar_visita(visita, etapa)` | Trufa, ajustada | Mueve la agenda; al llegar a `lista` encola el aviso |
| `firmar_consulta(consulta)` | Nueva | Solo el médico que la atendió; desde ahí no se edita |
| `enviar_presupuesto(presupuesto)` | Nueva | Fija el total y crea un enlace que vence |
| `responder_presupuesto(token, respuesta)` | Nueva | El dueño acepta o rechaza; guarda fecha y medio |
| `registrar_tratamiento(datos)` | Nueva | Exige presupuesto aceptado o emergencia con motivo |
| `emitir_receta(datos)` | Nueva | Solo veterinarios; se anula con motivo, no se borra |
| `ver_carnet(token)` | Trufa | Lectura pública del carnet, sin datos del dueño |

## Etapas de la visita

`en_espera` → `en_consulta` → `lista` → `entregada`. El prototipo une las dos primeras en el botón «Registrar llegada»; el sistema las separa para medir cuánto se espera.

## Permisos (RLS)

RLS va activado en todas las tablas desde su creación, con `mi_negocio()` y `mi_rol()` de Trufa.

| Tabla | Recepción | Auxiliar | Veterinario | Gerencia |
|---|---|---|---|---|
| Citas y dueños | Lee y agenda | Lee | Lee | Todo |
| Vacunas y peso | Lee | Registra peso | Registra | Lee |
| Consultas y recetas | No ve | Lee | Escribe las suyas, lee todas | Lee |
| Presupuestos | Lee y envía | Lee | Crea | Todo |
| Servicios y precios | Lee | Lee | Lee | Todo |

- Las vistas públicas `web_*` exponen solo columnas elegidas, sin costos ni datos personales.
- El usuario `anon` no lee ninguna tabla directamente.
- Toda función `security definer` fija su `search_path` y revoca `execute` a `public`.

## Tareas programadas

| Cuándo | Qué hace |
|---|---|
| Cada minuto | `enviar-avisos` toma los pendientes; `clave_unica` evita duplicados |
| Cada día, 03:00 | Respaldo cifrado con `pg_dump` fuera de Supabase |
| Cada día, 04:00 | Limpieza de datos que cumplieron su plazo y presupuestos vencidos |
| Cada día, 08:00 | Recordatorios de citas, controles y vacunas, una vez cada uno |

## Pruebas mínimas

- Dos reservas simultáneas de la misma sala: solo entra una.
- Tratamiento con presupuesto en borrador, rechazado o de otra consulta: se rechaza.
- Emergencia sin motivo: se rechaza.
- Consulta firmada: no se edita ni se borra.
- Un usuario de otro negocio no lee ni modifica nada.
- Recepción no abre una consulta, tampoco por la API.
- Un enlace vencido o usado no devuelve datos.
