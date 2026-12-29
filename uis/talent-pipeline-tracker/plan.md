# Plan de implementación — Talent Pipeline Tracker

## Objetivo

Implementar el frontend interno de People & Talent de TrackFlow Tech según [`spec.md`](spec.md), consumiendo la API mock centralizada y sin crear ni modificar el backend.

## Fases

- [x] **Preparación:** documentar y aprobar requisitos, rutas y criterios de aceptación en `spec.md`.
- [x] **Contrato API documentado:** confirmar URL base, endpoints, esquemas de petición, campos de `RecordOut` y parámetros de listado en el OpenAPI.
- [x] **Respuestas GET y paginación:** verificar la estructura observada del listado, el detalle, las notas y el total de páginas.
- [x] **Respuesta de alta de nota:** ignorar la respuesta no documentada de `POST` y actualizar la lista consultando `GET /records/:id/notes`.
- [x] **Tipos y acceso a datos:** definir tipos TypeScript y funciones de acceso según los esquemas confirmados, sin alterar el contrato.
- [x] **Listado:** implementar obtención, búsqueda y filtros de estado y etapa sincronizados con query parameters.
- [x] **Detalle y notas:** mostrar datos de la candidatura, gestionar notas, cambiar estado/etapa y confirmar el borrado de una candidatura.
- [x] **Alta y edición:** crear formularios propios en las rutas confirmadas, con campos y validaciones requeridos por la API.
- [ ] **Validación final:** comprobar navegación, estados asíncronos, modales, scroll fijo, criterios de aceptación y controles disponibles del proyecto. Las escrituras contra la API compartida requieren un registro aislado.

## Límites

- Usar Next.js App Router, React y TypeScript, sin librerías externas de estado.
- Mantener los valores y la estructura de datos definidos por la API.
- No inventar campos obligatorios ni detalles de integración que no estén documentados.
- Mantener las notas internas únicamente en el detalle del candidato.
