# Cambios documentales pendientes — Talent Pipeline Tracker

## Propósito

Registro de coordinación para integrar y dejar enlazada la documentación del Talent Pipeline Tracker cuando se hayan integrado las PR relacionadas. Se mantiene junto a la documentación específica de esta aplicación.

La especificación del hito es la referencia funcional. Este registro no la reemplaza ni define el contrato de la API.

## Documentos relacionados

- [`spec.md`](spec.md): alcance, URL base, endpoints, parámetros de listado, esquemas de petición confirmados, campos de `RecordOut`, etiquetas de estado y etapa y criterios de aceptación. Las respuestas GET y la paginación se documentaron a partir de una consulta de solo lectura; OpenAPI no describe la respuesta de alta de una nota.
- [`plan.md`](plan.md): fases de implementación.
- [`task.md`](task.md): checklist de trabajo.
- [`README.md`](README.md): README original de Next.js, que se conserva sin cambios por indicación del desarrollador.

## Pendientes para después de integrar las PR

- [ ] Confirmar que `spec.md`, `plan.md` y `task.md` quedaron integrados en sus rutas definitivas y resolver cualquier conflicto de merge.
- [ ] Revisar `task.md` contra el estado real de la implementación y marcar `[X]` únicamente las tareas verificadas.
- [ ] Comprobar que la implementación no depende de la respuesta no documentada de `POST /records/:id/notes` y vuelve a cargar las notas con `GET`.
- [ ] Comprobar que la documentación y la implementación integrada coinciden en rutas, campos, etiquetas y comportamiento.
- [ ] Cerrar o retirar este registro cuando los pendientes documentales estén resueltos.

## Criterio de cierre

Los documentos de la aplicación están integrados, enlazados desde su README cuando corresponda, y reflejan el contrato confirmado de la API y el estado verificable de la implementación.
