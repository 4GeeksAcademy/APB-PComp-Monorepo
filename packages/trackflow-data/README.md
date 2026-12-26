# Utilidades de datos de TrackFlow

Paquete TypeScript para procesar y validar datos de inventario, envíos y transportistas. Contiene los modelos, las operaciones de colecciones y búsquedas, los cálculos, los informes y las validaciones del [Hito 2](../../docs/hitos/hito-02-procesamiento-datos/spec-hito-2.md).

## Modelos

Los tipos e interfaces de `src/types/models.ts` describen productos, envíos, transportistas y movimientos de inventario. Se exportan desde `src/index.ts`.

TypeScript utiliza estos tipos para comprobar el código, pero no validan datos por sí solos durante la ejecución. Las validaciones de negocio deben invocarse por separado antes de procesar datos externos.

## Colecciones y búsquedas

- Los filtros y las ordenaciones devuelven nuevos arrays sin modificar los originales.
- `sortByFields` ordena cualquier entidad por uno o varios campos de texto o numéricos. Los criterios se aplican en orden de prioridad y cada uno admite `"asc"` o `"desc"`; los empates conservan el orden original. Exige al menos un criterio y valores del mismo tipo y finitos para cada campo.
- La búsqueda por SKU no distingue mayúsculas de minúsculas; las búsquedas lineales devuelven `null` cuando no encuentran el elemento.
- La búsqueda binaria requiere productos ordenados por peso ascendente y devuelve `-1` cuando no encuentra el peso. Informa de un error si el peso buscado no es finito o encuentra un producto sin peso válido.

Las funciones se exportan desde `src/index.ts`.

Por ejemplo, para ordenar productos por stock ascendente y, en caso de empate, por nombre descendente:

```typescript
const ordenados = sortByFields(products, [
  { field: "stockQuantity", order: "asc" },
  { field: "name", order: "desc" },
]);
```

## Cálculos e informes

Las transformaciones calculan costes, puntuaciones e informes, y ofrecen una selección según el briefing y una segunda recomendación distinta. Ninguna de las dos garantiza que el transportista opere en el país de destino; la página de pruebas muestra las advertencias correspondientes.

Los cálculos decimales utilizan `decimal.js`. La distancia media y los extremos de stock lanzan un error si no hay datos; el ranking de transportistas exige que `topN` sea un entero positivo.

`canCarrierHandleWeight` permite comprobar si un transportista admite el peso total con el mismo cálculo decimal utilizado en la puntuación.

La [página de pruebas](../../uis/backoffice/README.md) utiliza `esbuild` para incluir la dependencia `decimal.js` en su JavaScript para navegador.

## Validaciones

`validateProduct`, `validateShipment` y `validateCarrier` devuelven un resultado con `valid` y una lista `errors` en español. Comprueban campos obligatorios, tipos y reglas de negocio, y aceptan datos externos de tipo `unknown` sin exigir conversiones inseguras. En los envíos, `carrier: null` es válido y `createdAt` debe ser una fecha válida.

## Preparación

Desde esta carpeta, instala las dependencias:

```bash
npm install
```

## Comprobación y compilación

Para comprobar los tipos sin generar archivos:

```bash
npm run typecheck
```

Para compilar el código de `src/` a JavaScript y declaraciones de tipos en `dist/`:

```bash
npm run build
```

Las carpetas `node_modules/` y `dist/` son locales y no se incluyen en el repositorio.
