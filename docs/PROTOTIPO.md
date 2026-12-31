# Prototipo de Olmo

Sitio y agenda para una clínica veterinaria: servicios con precio, reserva, ficha de la mascota y agenda del equipo.

![Portada de Olmo](portada.jpg)

> Prototipo de demostración. La marca, los médicos, las mascotas, los precios y las cifras son ficticios, y nada se guarda en un servidor.

## Cómo abrirlo

No necesita instalación ni compilación. Desde la raíz del repositorio:

```bash
python -m http.server 8000 -d docs/prototipo
```

Luego abre `http://localhost:8000`. También funciona con la extensión Live Server de VS Code.

## Manual de uso

- **Entrada:** se ve al abrir el inicio. Se salta con el botón, con un clic o con Esc. Para repetirla, toca el logotipo estando en Inicio.
- **Tomar la próxima hora:** botón «Tomar esta hora» en la portada.
- **Servicios:** elige uno para ver qué incluye y resérvalo.
- **Mi mascota:** ficha de Bruno con peso, vacunas y visitas.
- **Reservar:** servicio, día, hora y datos. Las horas ocupadas y las que ya pasaron no se pueden elegir.
- **Equipo:** la reserva aparece en la agenda. Cada cita tiene un solo botón con el siguiente paso.
- **Agente de WhatsApp:** botón verde abajo a la derecha. Agenda de verdad en la demostración y responde a palabras clave.
- **Movimiento reducido:** si el equipo tiene activada esa opción, no hay entrada ni animaciones.

Al recargar la página, todo vuelve a los datos de ejemplo.

## Manual técnico

HTML, CSS y JavaScript sin framework. Las tipografías se cargan desde Google Fonts.

```text
docs/prototipo/
  index.html               Estructura de la página
  css/estilos.css          Estilos, por secciones
  js/entrada.js            Decide si se muestra la entrada
  js/agente-whatsapp.js    Menú y conversación de demostración
  js/app.js                Lógica, datos de ejemplo y configuración del agente
  img/                     Fotos
```

La duración de la entrada se ajusta en `js/app.js`, función `intro()`.

El agente se configura al final de `js/app.js`, en `agenteWA({ … })`. Para abrir el chat de un número real, agrega `tel` con código de país y sin `+`: `tel: '593XXXXXXXXX'`.

## Imágenes

| Archivo | Origen | Licencia |
|---|---|---|
| `gata.webp` | Chelsea, foto de Stefan van der Walt incluida en scikit-image | CC0, confirmada |
| `golden.webp`, `parpado.webp` | Foto usada en Lomito, con el fondo cambiado; el párpado es un montaje | Unsplash; falta guardar el enlace |
| `revision.webp`, `caniche.webp` | Fotos usadas en Trufa | Unsplash; falta guardar el enlace |
| `consulta.webp`, `osito.webp` | Fotos usadas en Lomito | Unsplash; falta guardar el enlace |

Antes de usarlas con un cliente, guarda el enlace de cada una o reemplázalas por fotos propias de la clínica.
