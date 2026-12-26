# Estado del desarrollo

_Estado documentado a 26 de diciembre de 2026._

## Situación actual

El proyecto combina documentación, una primera implementación funcional estática del sitio público de TrackFlow en `uis/website/` y una página interna de pruebas en `uis/backoffice/`. Esa página no es una aplicación de gestión completa. El repositorio todavía no contiene APIs, agentes de producto ni infraestructura de despliegue implementados.

### Documentación completada

- [`CONTEXT.md`](../CONTEXT.md) y [`CONTEXT.es.md`](../CONTEXT.es.md) describen el contexto empresarial y del dominio. Algunas discrepancias de las fuentes están señaladas como pendientes de confirmación.
- [`projectBrief.md`](projectBrief.md) resume el negocio, el problema, los objetivos descritos en el briefing, las áreas afectadas y las propuestas aún no aprobadas.
- [`techContext.md`](techContext.md) documenta el entorno técnico comprobable, el código existente y las decisiones técnicas que siguen abiertas.
- [`AGENTS.md`](../AGENTS.md) establece que la documentación nueva o modificada debe redactarse en español.
- `.agents/rules/` contiene reglas para el Memory Bank, el flujo previo al commit y las rutas protegidas.
- `.agents/skills/sincronizar-memory-bank/SKILL.md` documenta una skill para sincronizar el Memory Bank con cambios verificables.
- El sitio público existe en `uis/website/` y la página interna de pruebas en `uis/backoffice/`; las APIs/servicios backend vivirán bajo `services/`. No hay una aplicación interna de gestión completa ni servicios backend implementados.
- El [Hito 2](../docs/hitos/hito-02-procesamiento-datos/spec-hito-2.md) cuenta con briefing, especificación, plan y tareas. Su paquete TypeScript incluye modelos, operaciones de colecciones y búsquedas, cálculos, informes y validaciones; la página de pruebas está creada y el estudiante indicó que aparentemente funciona.
- La documentación transversal de los hitos se organiza desde el [índice de `docs/`](../docs/README.es.md); la documentación específica del sitio web permanece junto al componente.

### Implementación visible

- El paquete `@repo/shared-types` contiene tipos TypeScript básicos de ejemplo.
- El paquete `@trackflow/data` contiene modelos, operaciones de colecciones y búsquedas, cálculos, informes y validaciones del Hito 2, exportados desde su archivo de entrada. Utiliza `decimal.js` para cálculos decimales. Se han comprobado resultados y casos límite, y los comandos `npm run typecheck` y `npm run build` se han ejecutado correctamente.
- `sortByFields` permite ordenar entidades por varios campos de texto o numéricos con direcciones independientes, sin modificar el array original. Se han comprobado los tipos y casos puntuales de ordenación y validación de criterios.
- `uis/backoffice/` contiene una página de pruebas con datos de ejemplo y advertencias de compatibilidad de transportistas. `npm run build:demo` comprobó sus tipos y generó el JavaScript con `esbuild`; se comprobaron los controles en un DOM simulado y la respuesta HTTP. El estudiante abrió la página e indicó que aparentemente funciona, sin detallar una revisión exhaustiva. Un intento posterior de repetir la comprobación de tipos de la página quedó bloqueado por la política de acceso al compilador.
- `skills/data-analysis/scripts/pandas_clean.py` es un ejemplo de limpieza exploratoria con pandas.
- `.devcontainer/devcontainer.json` configura el entorno de desarrollo.
- `uis/website/index.html` contiene la landing page bilingüe, estructura HTML semántica, Tailwind CSS mediante CDN, datos JSON-LD y una galería operativa responsiva.
- `uis/website/application.html` contiene el formulario de solicitud en tres fases.
- `uis/website/validation.js` contiene validación en navegador, mensajes bilingües y modales accesibles.
- Las páginas `index.html` y `application.html` responden correctamente por HTTP en el servidor local del puerto 3000.
- La landing pasó pruebas responsivas en desktop, tableta y móvil sin overflow horizontal ni errores de consola; las imágenes operativas se sirven localmente.
- La captura Lighthouse registrada para la landing, tomada en vista móvil, muestra rendimiento 91, accesibilidad 96, mejores prácticas 96 y SEO 66. El umbral mínimo de 80 y el objetivo ideal superior a 90 aplican al indicador de rendimiento, que cumple ambos; las otras categorías se registran sin ese umbral.
- No se encontraron APIs, agentes de producto, servidores MCP, workflows ni infraestructura de despliegue implementados. La skill de mantenimiento en `.agents/` es configuración del agente, no un agente de producto.
- No se encontró una configuración completa de CI ni pruebas automatizadas del sitio.

## Próximos pasos pendientes de decisión

No se han acordado responsables ni fechas. Los siguientes elementos son temas de trabajo identificados, no compromisos aprobados:

1. Confirmar las discrepancias en las fuentes sobre los mercados de TrackFlow y los nombres de su dirección.
2. Verificar en VS Code Copilot Chat la carga efectiva de las reglas referenciadas desde `AGENTS.md` y la disponibilidad/invocación de la skill. La referencia local documenta las ubicaciones, pero esta verificación de ejecución no está registrada.
3. Decidir la arquitectura de backend y si se adoptará FastAPI; las rutas de las aplicaciones están documentadas, pero no hay implementación ni decisión de despliegue.
4. Acordar criterios de aceptación medibles para las entregas pendientes. Para el sitio web, el rendimiento Lighthouse debe alcanzar 80 como mínimo y superar 90 como objetivo ideal; la captura registrada muestra 91.
5. Resolver las dudas abiertas de la especificación del Hito 2 y completar la revisión de la entrega. Se ha decidido no ampliar por ahora los controles de la página para ordenar transportistas o editar datos para sus validaciones.
6. Revisar los posibles cambios en la raíz ocasionados por una instalación ejecutada allí por error. El acceso a un archivo de bloqueo está restringido y no se ha podido comprobar su contenido ni su estado.

## Criterio para actualizar este estado

Actualizar esta página cuando se confirme una decisión, se complete un entregable o cambie el estado de implementación. No registrar propuestas como decisiones, ni asignar fechas, responsables, porcentajes de avance o métricas que no se hayan confirmado.
