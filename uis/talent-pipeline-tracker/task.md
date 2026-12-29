# Tareas — Talent Pipeline Tracker

Lista de trabajo basada en [`spec.md`](spec.md) y organizada según [`plan.md`](plan.md).

## Preparación y API

- [x] Documentar requisitos funcionales y criterios de aceptación en `spec.md`.
- [x] Confirmar URL base `https://playground.4geeks.com/tracker/api/v1` y consultar su OpenAPI.
- [x] Confirmar campos requeridos de `RecordCreate`, esquema de `RecordPatch`, contenido requerido de `NoteCreate` y campos de `RecordOut`.
- [x] Confirmar parámetros API `status`, `stage`, `search`, `page` y `limit` para `GET /records`.
- [x] Confirmar que `GET /records` devuelve `total`, `page`, `limit` y `data` con candidaturas.
- [x] Confirmar que `GET /records/:id` devuelve los campos de candidatura esperados.
- [x] Confirmar que `GET /records/:id/notes` devuelve `data` y `meta.total`, y que cada nota tiene `id`, `record_id`, `content` y `created_at`.
- [x] Confirmar que la paginación se puede recorrer con `page`, `limit` y `total`.
- [x] Usar la URL base documentada en la capa de acceso a la API, sin leer ni modificar `.env.local`.
- [x] Tras añadir una nota, actualizar el detalle consultando de nuevo `GET /records/:id/notes`, sin depender de la respuesta no documentada de `POST`.
- [x] Definir tipos TypeScript para las estructuras confirmadas.
- [x] Implementar funciones de acceso para los endpoints documentados.
- [x] Añadir traducción de valores API a etiquetas visibles de estado y etapa.

## Listado

- [x] Implementar `/` y cargar candidaturas con `GET /records`.
- [x] Mostrar nombre, puesto, estado y etapa en el listado.
- [x] No mostrar las notas anidadas que puede incluir la respuesta del listado.
- [x] Filtrar por `status` y `stage` mediante query parameters sin recarga completa.
- [x] Buscar por nombre o email usando el parámetro API `search`, con espera breve entre pulsaciones y sin recarga completa.
- [x] Mostrar “candidatura” en singular cuando el total es uno.
- [x] Limpiar filtros y el texto local del buscador, incluso mientras espera el debounce.
- [x] Recorrer páginas con los parámetros API `page` y `limit` para permitir consultar todas las candidaturas.
- [x] Mostrar estados de carga, datos obtenidos y error.
- [x] Mantener navbar, encabezado, filtros y encabezado de tabla fijos mientras se desplazan las filas.

## Detalle y notas

- [x] Implementar `/candidates/[id]` y cargar el candidato con `GET /records/:id`.
- [x] Mostrar todos los campos disponibles del candidato.
- [x] Actualizar estado y etapa mediante `PATCH /records/:id`.
- [x] Cargar notas con `GET /records/:id/notes`.
- [x] Añadir notas con `POST /records/:id/notes`.
- [x] Eliminar notas con `DELETE /records/:id/notes/:note_id`.
- [x] Eliminar candidatura con `DELETE /records/:id` tras confirmación modal.
- [x] Mantener las notas visibles únicamente en el detalle.
- [x] Mostrar notificaciones superiores temporales para las modificaciones.
- [x] Deshabilitar controles de mutación mientras sus peticiones están en curso.

## Alta y edición

- [x] Crear el formulario de alta en `/candidates/new` con `POST /records`.
- [x] Crear el formulario de edición en `/candidates/[id]/edit` con `PUT /records/:id`.
- [x] Validar los campos requeridos antes de enviar.
- [x] Validar formato de email y teléfono, experiencia no negativa y fecha local opcional.
- [x] Mostrar errores al escribir, al salir del campo y debajo del control, con el criterio visual de la web.
- [x] Conservar los valores introducidos cuando falla el envío.
- [x] Impedir envíos duplicados mientras hay una petición en curso.
- [x] Confirmar con modal la salida del formulario con cambios sin guardar; al confirmar, restablecer el formulario y descartar el borrador.
- [x] Mostrar notificación temporal superior después de guardar o fallar.
- [x] Mostrar feedback de éxito o error y reflejar cambios sin recargar la página.

## Revisión

- [x] Comprobar que las rutas App Router compilan y responden localmente.
- [x] Comprobar en el código que los valores de estado y etapa se muestran mediante sus etiquetas.
- [x] Ejecutar TypeScript, ESLint y build de producción.
- [ ] Probar las mutaciones con un registro desechable o entorno aislado, sin alterar datos compartidos del curso.
- [x] Revisar los documentos relacionados y actualizar solo los que quedaron desfasados, manteniendo el README original.
