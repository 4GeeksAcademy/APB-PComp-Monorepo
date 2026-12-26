# Carpeta `docs`

Esta carpeta contiene la **documentación transversal** del monorepo: guías de arquitectura, decisiones técnicas, convenciones, procesos, y cualquier material compartido entre aplicaciones, pipelines, agentes y workflows.

- **Propósito principal**: tener un punto único para la documentación “global” del proyecto (no específica de una sola app/agente).
- **Recomendación**: organiza la documentación por temas (arquitectura, despliegue, datos, seguridad, observabilidad, etc.) y mantén enlaces desde los READMEs de cada componente hacia estas guías.

## Documentación por hitos

La documentación que abarque varios componentes se organiza en `hitos/`, con una carpeta por hito. La documentación específica de un componente permanece junto a su código; se puede enlazar desde aquí para evitar duplicaciones.

- [Índice general de pendientes](./pendientes.md).
- **Hito 1 — Sitio web company:** [índice de documentación](./hitos/hito-01-sitio-web-company/README.md).
- **Hito 2 — Fundamentos de programación y procesamiento de datos:** [briefing](./hitos/hito-02-procesamiento-datos/briefing-hito-2.md), [especificación](./hitos/hito-02-procesamiento-datos/spec-hito-2.md), [plan](./hitos/hito-02-procesamiento-datos/plan.md) y [tareas](./hitos/hito-02-procesamiento-datos/task.md).
