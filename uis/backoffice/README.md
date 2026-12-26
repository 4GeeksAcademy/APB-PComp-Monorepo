# Página de pruebas de TrackFlow

Esta página permite probar las utilidades del Hito 2 con los datos de ejemplo del briefing. No guarda datos, no envía formularios y no constituye una aplicación de gestión completa.

## Preparación

Desde la raíz del repositorio:

```bash
cd packages/trackflow-data
npm install
npm run build:demo
cd ../..
```

El comando comprueba los tipos de la página y genera `uis/backoffice/dist/app.js` con `esbuild`. Vuelve a ejecutarlo después de cambiar el código TypeScript de la página o del paquete.

## Ejecución local

Desde la raíz del repositorio:

```bash
python3 -m http.server 3001 --bind 127.0.0.1 --directory uis/backoffice
```

Abre `http://127.0.0.1:3001/` o el puerto 3001 reenviado por Codespaces. Para detener el servidor, pulsa `Ctrl+C` en la terminal.

La página carga Tailwind CSS mediante CDN, por lo que necesita conexión a internet para aplicar sus estilos. La lógica y los datos de ejemplo se incluyen en el JavaScript generado localmente.

## Operaciones disponibles

- Filtrar productos por almacén, categoría y stock bajo, y ordenarlos por stock.
- Buscar productos por SKU o peso y buscar el envío por ID.
- Modificar cantidad, distancia y prioridad para validar y analizar el envío de ejemplo.
- Comparar la selección del briefing con una segunda recomendación y mostrar advertencias de compatibilidad.
- Generar informes de inventario, envíos y transportistas.

El servidor solo sirve archivos locales y la página no realiza asignaciones reales. La lista de transportistas más utilizados aparece vacía porque el envío del briefing todavía no tiene uno asignado.
