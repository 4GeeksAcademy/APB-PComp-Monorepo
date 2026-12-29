# Especificación — Talent Pipeline Tracker

## Propósito y contexto

Aplicación interna para el equipo People & Talent de TrackFlow Tech, destinada a gestionar las candidaturas al puesto de **Asistente de Dirección** para la sede de Zaragoza.

El perfil buscado requiere experiencia en asistencia ejecutiva, gestión de agenda y viajes, inglés profesional y manejo de herramientas ofimáticas. La interfaz debe reflejar este contexto de uso interno y presentar los estados y etapas con etiquetas legibles.

## Alcance técnico

- Usar Next.js con App Router, React y TypeScript.
- No incorporar librerías externas de gestión de estado; el estado local de React es suficiente.
- Consumir la API mock centralizada existente. No crear un backend ni adaptar la estructura de datos definida por su especificación técnica.
- Gestionar las llamadas asíncronas con `async`/`await`.
- Usar como URL base `https://playground.4geeks.com/tracker/api/v1`.
- Respetar los esquemas de petición confirmados en el OpenAPI y no inventar los esquemas de respuesta que no estén documentados.

## Rutas y navegación

- `/`: listado de candidaturas.
- `/candidates/[id]`: detalle de una candidatura identificada por su ID.
- `/candidates/new`: formulario de alta en una página propia.
- `/candidates/[id]/edit`: formulario de edición en una página propia.
- Usar la navegación del App Router para pasar entre listado y detalle, sin recargas completas.

## Listado de candidaturas

Obtener candidaturas mediante `GET /records`. La API admite los query parameters `status`, `stage`, `search`, `page` y `limit`. `search` busca por `full_name` o `email`; `page` empieza en 1 y `limit` es 20 por defecto, sin máximo documentado.

Los filtros de estado y etapa deben reflejarse en los query parameters `status` y `stage` de la URL de la página y actualizar el listado sin recarga completa. La búsqueda debe enviar el parámetro API `search` y actualizar los resultados sin recarga completa.

La aplicación envía los filtros seleccionados en la misma petición. La API calcula la combinación de estado y etapa y devuelve los resultados coincidentes; la aplicación no mantiene una tabla propia de combinaciones.

En el listado, el navbar, el encabezado y los filtros permanecen fijos; el área de filas es la única que tiene scroll. El encabezado de columnas permanece visible al desplazar las filas.

En una consulta de solo lectura, `GET /records` devolvió un objeto con `total`, `page`, `limit` y `data`, donde `data` es un array de candidaturas. La respuesta permite recorrer páginas hasta que `page * limit >= total`. En esa consulta el total fue 100; es un dato observado de la API compartida, no una constante de la aplicación.

La respuesta observada incluye además un array `notes` dentro de cada elemento de `data`, aunque ese campo no aparece en el esquema OpenAPI `RecordOut`. La interfaz del listado no debe mostrar esas notas; las notas internas se muestran únicamente en el detalle.

Mostrar en cada fila o elemento, de un vistazo:

- Nombre completo.
- Puesto.
- Estado actual.
- Etapa actual.

Permitir:

- Filtrar por estado y por etapa mediante los query parameters `status` y `stage` de la URL. Los cambios de filtro no deben provocar una recarga completa.
- Buscar por nombre o email sin recargar la página.
- Mostrar estados de carga y error durante la obtención de datos.
- Recorrer los resultados paginados para permitir consultar todas las candidaturas.

## Detalle de candidatura

Obtener los datos de la candidatura con `GET /records/:id` y mostrar todos los campos de `RecordOut`: `id`, `full_name`, `email`, `phone`, `position`, `linkedin_url`, `cv_url`, `status`, `stage`, `experience_years`, `notes_count`, `applied_at` y `updated_at`. `linkedin_url` y `cv_url` pueden ser `null`.

En una consulta de solo lectura, la respuesta de `GET /records/:id` tuvo los campos de `RecordOut` descritos arriba.

Desde el detalle se debe poder:

- Actualizar el estado mediante `PATCH /records/:id`.
- Actualizar la etapa mediante `PATCH /records/:id`.
- Eliminar una candidatura mediante `DELETE /records/:id`, después de confirmar la acción en un modal.
- Consultar notas mediante `GET /records/:id/notes`.
- Añadir una nota mediante `POST /records/:id/notes`.
- Eliminar una nota mediante `DELETE /records/:id/notes/:note_id`.

Las notas internas solo deben ser visibles en el detalle de la candidatura.

## Alta y edición

- Registrar candidaturas mediante `POST /records` y el esquema `RecordCreate`.
- Editar candidaturas mediante `PUT /records/:id`, que también espera el esquema completo `RecordCreate`.
- Los campos obligatorios de `RecordCreate` son `full_name` (string), `email` (string con formato email), `phone` (string), `position` (string) y `experience_years` (number).
- `linkedin_url` y `cv_url` son opcionales y aceptan string o `null`.
- Validar antes del envío los campos requeridos indicados arriba.
- Mostrar los errores de campo en cuanto se detecten al escribir o al salir del campo, siguiendo el estilo de validación de `uis/website`: texto rojo en negrita debajo del control y `aria-invalid`/`role="alert"`.
- Validar el email con el patrón usado en `uis/website` y exigir para el teléfono un prefijo internacional `+` seguido por dígitos; aceptar espacios, paréntesis y guiones como en el formulario web.
- Validar que los años de experiencia sean un número igual o mayor que cero.
- En el formulario de alta, incluir una fecha de candidatura opcional de referencia local y validar su formato. No enviarla a la API, que asigna su propio `applied_at` al registrar.
- Mostrar los errores de validación debajo del campo correspondiente, incluidos los errores `422` que la API pueda asociar a un campo.
- Conservar los valores introducidos cuando falle una validación o el envío a la API.
- Impedir que un envío en curso se envíe otra vez.
- Mostrar feedback de éxito o error después de cada envío.
- Actualizar la interfaz tras las mutaciones sin requerir una recarga completa.

## Confirmaciones y notificaciones

- Antes de eliminar una candidatura, pedir confirmación mediante un modal aceptable o cancelable.
- Si se intenta salir de un formulario con cambios sin guardar, pedir confirmación mediante un modal. Si confirma, descartar el borrador y restablecer los valores iniciales; si cancela el modal, conservarlos. En una salida completa del navegador se permite el diálogo nativo de protección del navegador.
- Mostrar notificaciones superiores de éxito y error tras las modificaciones; deben desaparecer automáticamente después de unos segundos.
- Deshabilitar los controles de acción mientras su petición está en curso para evitar acciones duplicadas.

El esquema `RecordPatch` permite enviar `status`, `stage` o ambos; OpenAPI los define como strings opcionalmente nulos. La interfaz solo debe ofrecer los valores de dominio indicados en las tablas de esta especificación.

Para crear notas, `POST /records/:id/notes` requiere `{ "content": string }`. La respuesta observada de `GET /records/:id/notes` tiene la forma `{ "data": NoteOut[], "meta": { "total": number } }`. Cada nota observada incluye `id` (string), `record_id` (string), `content` (string) y `created_at` (string); `id` corresponde al parámetro `:note_id` para eliminarla.

OpenAPI no declara el esquema de respuesta de `POST /records/:id/notes`. Para no depender de una respuesta sin documentar, después de añadir una nota se puede volver a consultar `GET /records/:id/notes`.

OpenAPI declara respuestas de validación `422` con un objeto `HTTPValidationError` que contiene `detail` como array. No documenta aquí otros formatos de error.

## Estados y etapas

Los valores de API se usan para intercambiar datos con el backend. En la interfaz se muestran exclusivamente las etiquetas de la segunda columna; nunca se presentan los valores crudos.

### Estado (`status`)

| Valor de API  | Etiqueta en la interfaz |
| ------------- | ----------------------- |
| `received`    | Recibida                |
| `in_progress` | En proceso              |
| `selected`    | Seleccionada            |
| `discarded`   | Descartada              |

### Etapa (`stage`)

| Valor de API          | Etiqueta en la interfaz |
| --------------------- | ----------------------- |
| `pending`             | Pendiente de revisión   |
| `review`              | En revisión             |
| `personal_interview`  | Entrevista personal     |
| `technical_interview` | Entrevista técnica      |
| `offer_presented`     | Oferta presentada       |

## Requisitos transversales

- Las operaciones asíncronas de obtención de datos deben contemplar carga, éxito y error visibles para el usuario.
- Las operaciones `PATCH`, `PUT` y `POST` deben reflejar sus cambios en la interfaz sin recargar la página.
- Definir tipos TypeScript para las estructuras de datos recibidas de la API.
- Separar componentes, tipos y lógica de acceso a datos en una estructura clara.
- Mantener la interfaz orientada al trabajo interno de People & Talent de TrackFlow, coherente con el contexto y los recursos de marca disponibles en el repositorio.

## Criterios de aceptación

- El listado representa correctamente las candidaturas obtenidas desde la API.
- Los filtros de estado y etapa funcionan mediante query parameters sin recarga completa.
- La búsqueda por nombre o email funciona sin recarga completa.
- El detalle carga el candidato correcto por ID y muestra sus campos.
- El estado y la etapa se pueden cambiar desde el detalle usando `PATCH`.
- Las notas se pueden listar, añadir y eliminar desde el detalle.
- Se pueden registrar nuevas candidaturas y editar las existentes.
- Las operaciones asíncronas muestran los estados de carga, éxito y error correspondientes.
- Los tipos TypeScript se definen y usan para las estructuras de datos de la API.
- La interfaz muestra etiquetas legibles para estado y etapa, nunca valores crudos de API.
- Las notas internas aparecen únicamente en el detalle.
- El formulario de registro incluye todos los campos requeridos por la API.
- El listado permite buscar mediante el parámetro API `search` y recorrer resultados usando `page` y `limit`.
- Navbar, encabezado y filtros del listado permanecen fijos; solo se desplazan las filas de datos.
- El borrado de candidatura y la salida de formularios con cambios sin guardar requieren confirmación modal.
- Las modificaciones muestran notificación superior temporal y bloquean acciones mientras esperan respuesta.

## Limitación pendiente

- OpenAPI no declara el esquema de respuesta de `POST /records/:id/notes`. La interfaz debe actualizar las notas consultando de nuevo `GET /records/:id/notes` en lugar de depender de esa respuesta.

No se deben inferir estos detalles ni modificar el contrato centralizado.
