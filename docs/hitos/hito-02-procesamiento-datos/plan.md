# Plan del Hito 2: fundamentos de programación y procesamiento de datos

## Objetivo

Construir utilidades TypeScript para procesar datos de inventario,
envíos y transportistas, junto con una página para probarlas manualmente.

La [especificación del hito](./spec-hito-2.md) recoge los requisitos y las decisiones acordadas.

## Forma de trabajo

- El asistente implementará el código y explicará al estudiante qué se hace y por qué.
- Se avanzará por etapas pequeñas y se comprobará cada una antes de pasar a la siguiente.
- El estudiante ha autorizado crear el manifiesto de dependencias del nuevo paquete y, si es necesario, su archivo de bloqueo. Otros cambios en rutas protegidas requieren la autorización correspondiente.

## Alcance de esta entrega

- Modelos y funciones definidos en la especificación.
- Validaciones y casos límite acordados.
- Datos de ejemplo en memoria.
- Página sencilla con HTML y Tailwind CSS.
- Comando documentado para comprobar TypeScript.

Quedan fuera: API, base de datos, persistencia y aplicación completa.

## Fase 1: Preparar el paquete TypeScript

### Tareas

1. Crear el paquete en `packages/trackflow-data/`.
2. Configurar TypeScript y un comando de comprobación.
3. Documentar la ejecución una vez verificada.

### Criterio de salida

- El paquete dispone de un comando de comprobación ejecutable.
- La configuración no introduce errores de TypeScript.

## Fase 2: Definir los modelos

### Tareas

1. Definir los tipos e interfaces del briefing.
2. Mantener los nombres y campos exactos.
3. Comprobar la configuración y los tipos.

### Criterio de salida

- Las entidades representan los datos exigidos.
- TypeScript comprueba los modelos sin errores.

## Fase 3: Implementar operaciones de colecciones

### Tareas

1. Implementar filtros y ordenaciones.
2. Implementar búsquedas lineales y binarias.
3. Comprobar arrays vacíos, búsquedas sin resultado y ausencia de mutaciones.

### Criterio de salida

- Las operaciones devuelven los resultados esperados.
- Las ordenaciones no modifican los arrays originales.

## Fase 4: Implementar cálculos e informes

### Tareas

1. Calcular costes y puntuaciones.
2. Seleccionar transportista según el briefing.
3. Añadir la segunda recomendación y su advertencia geográfica.
4. Crear agregaciones y obtener extremos de stock.

### Criterio de salida

- Los cálculos siguen las reglas de la especificación.
- Los resultados y casos límite acordados se comprueban con ejemplos.

## Fase 5: Implementar validaciones

### Tareas

1. Validar productos, envíos y transportistas.
2. Informar de campos obligatorios ausentes o nulos.
3. Comprobar la validez de la fecha del envío.
4. Mostrar errores claros en español.

### Criterio de salida

- Los datos que incumplen las reglas producen errores identificables.
- Los datos válidos pasan las validaciones correspondientes.

## Fase 6: Crear la página de pruebas

### Tareas

1. Preparar los datos de ejemplo del briefing.
2. Crear la página interna con HTML y Tailwind CSS.
3. Añadir controles para ejecutar operaciones.
4. Mostrar resultados y advertencias de forma clara.
5. Documentar un comando sencillo para servir la página.

### Criterio de salida

- La página se abre en local o Codespaces.
- Los controles ejecutan las funciones y muestran sus resultados.

## Fase 7: Revisar y preparar la entrega

1. Ejecutar la comprobación de TypeScript.
2. Revisar los casos límite acordados.
3. Comprobar la página manualmente.
4. Revisar la documentación relacionada y los cambios realizados.

### Criterios finales de aceptación

- Se cumplen los requisitos de la especificación.
- No hay errores de comprobación de TypeScript.
- Las funciones están separadas por responsabilidad.
- La página permite probar las operaciones previstas.
- Los comandos de ejecución y comprobación están documentados.
