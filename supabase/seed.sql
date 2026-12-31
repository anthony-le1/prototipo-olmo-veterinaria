-- Seed de DESARROLLO con datos ficticios. Nunca cargar datos reales aquí.
-- Se ejecuta con `npx supabase db reset`. Contraseña de todos los usuarios: Demo12345!

insert into negocios (id, nombre, slug, razon_social, ruc, color_primario, direccion, whatsapp, correo)
values (
  '11111111-1111-1111-1111-111111111111', 'Olmo Demo', 'olmo-demo', 'Olmo Demo S.A. (ficticio)', '1790000000001',
  '#14342A',
  'Av. Ejemplo N10-20, Quito (ficticia)', '593990000000', 'contacto@olmo-demo.test'
);

insert into negocio_modulos (negocio_id, modulo_codigo)
select '11111111-1111-1111-1111-111111111111', codigo from modulos;

-- Un usuario por rol: <rol>@olmo-demo.test. Gerencia debe activar los dos pasos al entrar.
do $$
declare
  u record;
begin
  for u in
    select * from (values
      ('22222222-2222-2222-2222-222222222222'::uuid, 'gerencia', 'Gerencia Demo'),
      ('33333333-3333-3333-3333-333333333333'::uuid, 'recepcion', 'Recepción Demo'),
      ('44444444-4444-4444-4444-444444444444'::uuid, 'auxiliar', 'Auxiliar Demo'),
      ('55555555-5555-5555-5555-555555555555'::uuid, 'veterinario', 'Veterinario Demo')
    ) as t (id, rol, nombre)
  loop
    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
      confirmation_token, recovery_token, email_change, email_change_token_new
    ) values (
      '00000000-0000-0000-0000-000000000000', u.id, 'authenticated', 'authenticated',
      u.rol || '@olmo-demo.test', crypt('Demo12345!', gen_salt('bf')), now(),
      '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', ''
    );
    insert into auth.identities (
      id, user_id, provider_id, identity_data, provider, created_at, updated_at, last_sign_in_at
    ) values (
      gen_random_uuid(), u.id, u.id::text,
      jsonb_build_object('sub', u.id, 'email', u.rol || '@olmo-demo.test', 'email_verified', true),
      'email', now(), now(), now()
    );
    insert into perfiles (id, negocio_id, nombre, correo, rol)
    values (u.id, '11111111-1111-1111-1111-111111111111', u.nombre, u.rol || '@olmo-demo.test', u.rol);
  end loop;
end $$;

-- S2: servicios, precios y horario de EJEMPLO (sacados del prototipo; se confirman con el cliente).
do $$
declare
  v_neg uuid := '11111111-1111-1111-1111-111111111111';
  s record;
  v_id uuid;
begin
  for s in
    select * from (values
      ('Consulta general', 'consulta', 'Revisión completa y diagnóstico', 25, 30, 'consulta', 1,
        array['Examen físico de cabeza a cola', 'Explicación y opciones con su precio', 'Control sin costo dentro de los 7 días']),
      ('Vacunas y prevención', 'vacunacion', 'Refuerzos y desparasitación', 20, 15, 'revision', 2,
        array['Revisión previa a la vacuna', 'Registro en la ficha', 'Aviso del siguiente refuerzo']),
      ('Medicina felina', 'consulta', 'Consulta en sala solo para gatos', 28, 40, 'gata', 3,
        array['Sala sin perros', 'Tiempo extra para que se adapte', 'Consejos para el transporte']),
      ('Baño y estética', 'estetica', 'Corte, uñas y cuidado de la piel', 28, 90, 'caniche', 4,
        array['Baño, secado y cepillado', 'Corte según la raza', 'Revisión de piel y oídos'])
    ) as t (nombre, tipo, descripcion, precio, minutos, imagen, orden, incluye)
  loop
    insert into servicios (negocio_id, nombre, tipo, descripcion, incluye, precio_base,
      duracion_min, imagen, en_portada, orden)
    values (v_neg, s.nombre, s.tipo, s.descripcion, s.incluye, s.precio, s.minutos, s.imagen, true, s.orden)
    returning id into v_id;

    insert into servicio_tamanos (negocio_id, servicio_id, tamano, recargo, minutos_extra)
    select v_neg, v_id, t.tamano,
      case when s.tipo = 'estetica' then t.recargo else 0 end,
      case when s.tipo = 'estetica' then t.minutos else 0 end
    from (values ('pequeno', 0, 0), ('mediano', 6, 15), ('grande', 12, 30)) as t (tamano, recargo, minutos);
  end loop;

  -- Lunes a sábado de 09:00 a 19:00, domingo cerrado
  insert into horario_atencion (negocio_id, dia_semana, cerrado, abre, cierra)
  select v_neg, d, d = 7,
    case when d < 7 then time '09:00' end,
    case when d < 7 then time '19:00' end
  from generate_series(1, 7) d;

  insert into excepciones_horario (negocio_id, fecha, motivo) values
    (v_neg, '2027-01-01', 'Año Nuevo');
end $$;
