# Tareas del Hito 2: fundamentos de programación y procesamiento de datos

## Estado

Documento de ejecución basado en el [plan](./plan.md) y la [especificación](./spec-hito-2.md) del hito.

## 1. Preparar el paquete TypeScript

- [X] Recopilar los requisitos y crear la especificación.
- [X] Crear `packages/trackflow-data/`.
- [X] Configurar TypeScript.
- [X] Preparar un comando de comprobación de tipos.
- [X] Documentar el comando una vez comprobado.

**Criterio de finalización:** el paquete puede comprobarse con un comando claro.

## 2. Definir los modelos

- [X] Definir `Product` y sus tipos relacionados.
- [X] Definir `Shipment` y sus tipos relacionados.
- [X] Definir `Carrier`.
- [X] Definir `InventoryMovement` y sus tipos relacionados.
- [X] Comprobar que los nombres y campos coinciden con el briefing.

**Criterio de finalización:** todos los modelos requeridos están tipados.

## 3. Implementar colecciones y búsquedas

- [X] Filtrar productos por almacén, categoría y stock bajo.
- [X] Ordenar productos por stock sin mutar el array original.
- [X] Ordenar transportistas por puntualidad sin mutar el array original.
- [X] Ordenar por múltiples campos y direcciones sin mutar el array original.
- [X] Buscar productos por SKU sin distinguir mayúsculas.
- [X] Buscar envíos por ID.
- [X] Buscar productos por peso mediante búsqueda binaria.
- [X] Comprobar arrays vacíos y elementos no encontrados.

**Criterio de finalización:** filtros, ordenaciones y búsquedas funcionan según la especificación.

## 4. Implementar cálculos e informes

- [X] Calcular el coste de envío.
- [X] Calcular la puntuación de transportistas.
- [X] Seleccionar el transportista según la regla del briefing.
- [X] Advertir si el transportista seleccionado no opera en el país de destino.
- [X] Añadir una segunda recomendación distinta.
- [X] Mostrar una advertencia si la segunda recomendación no opera en el país de destino.
- [X] Contar productos por categoría.
- [X] Calcular el valor total del inventario.
- [X] Calcular la distancia media de los envíos.
- [X] Agrupar envíos por estado.
- [X] Obtener los transportistas más utilizados.
- [X] Identificar productos con stock máximo y mínimo.
- [X] Comprobar redondeos y casos límite acordados.

**Criterio de finalización:** cálculos e informes producen los resultados esperados.

## 5. Implementar validaciones

- [X] Validar productos según el briefing.
- [X] Validar envíos según el briefing.
- [X] Validar transportistas según el briefing.
- [X] Informar de campos obligatorios ausentes o nulos.
- [X] Comprobar que la fecha del envío sea válida.
- [X] Devolver mensajes claros en español.

**Criterio de finalización:** las validaciones identifican los datos incorrectos.

## 6. Crear la página de pruebas

- [X] Preparar los datos de ejemplo del briefing.
- [X] Crear la página interna con HTML y Tailwind CSS.
- [X] Añadir controles para filtrar, buscar y ordenar.
- [X] Añadir controles para generar informes.
- [X] Mostrar resultados y advertencias.
- [X] Documentar cómo servir la página.

**Criterio de finalización:** la página se abre y permite probar operaciones
mediante controles. No se ampliará por ahora con controles para ordenar
transportistas ni editar datos para sus validaciones.

## 7. Revisar el resultado final

- [X] Ejecutar la comprobación de TypeScript.
- [X] Comprobar los casos límite acordados.
- [X] Probar la página en local o Codespaces.
- [ ] Revisar los cambios y la documentación relacionada.
- [X] Documentar cómo ejecutar y utilizar los componentes.

La comprobación de tipos del paquete y los casos límite revisados pasaron. La
página también pasó su comprobación de tipos mediante `build:demo` con
anterioridad; un intento posterior de repetirla quedó bloqueado por la política
de acceso al compilador. El estudiante abrió la página e indicó que
aparentemente funciona, sin detallar una revisión exhaustiva.

La ordenación de transportistas y la edición de productos y transportistas para
probar sus validaciones no están disponibles directamente en la página; se ha
decidido no añadir esos controles por ahora.

## Definición de terminado

La implementación estará terminada cuando se cumpla la especificación,
TypeScript no informe errores y la página permita probar las funciones.
