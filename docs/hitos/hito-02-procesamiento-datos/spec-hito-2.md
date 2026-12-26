# Hito 2: fundamentos de programación y procesamiento de datos

## Objetivo

Desarrollar funciones TypeScript reutilizables para gestionar datos de productos, envíos y transportistas de TrackFlow. También se creará una página sencilla para probar las funciones manualmente.

Este hito se centra en lógica de programación. No incluye una API, una base de datos ni una aplicación de gestión completa.

El contexto general de la empresa está en [`CONTEXT.es.md`](../../../CONTEXT.es.md). Los requisitos de este documento proceden del briefing y las instrucciones del Hito 2 facilitados para el proyecto.

El [briefing del Hito 2](./briefing-hito-2.md) resume el contexto, las instrucciones y los criterios de evaluación, y conserva las firmas y los datos de ejemplo facilitados.

Para las pruebas se utilizarán inicialmente los tres productos, los tres transportistas y el envío de ejemplo del briefing, representados como datos en memoria. No se necesita una base de datos ni se presupone que los datos de ejemplo sean datos operativos reales.

## Organización prevista

- `packages/trackflow-data/`: paquete de utilidades y modelos reutilizables.
- `uis/backoffice/`: ubicación de la futura aplicación interna; ya contiene la página de pruebas.
- Cada componente tendrá su propio README en español.

Dentro del paquete, el código se separará por responsabilidad:

```text
src/
├── types/
│   └── models.ts
└── utils/
    ├── collections.ts
    ├── search.ts
    ├── transformations.ts
    └── validations.ts
```

La página de pruebas está separada del paquete por la organización del monorepo. El comando `build:demo` comprueba sus tipos con TypeScript y después `esbuild` empaqueta el código de la página junto con las utilidades y `decimal.js`; la forma de ejecutarla se documenta en su [README](../../../uis/backoffice/README.md).

## Modelos de datos

Los nombres y tipos deben coincidir con el briefing del hito.

```typescript
type ProductCategory = "Fashion" | "Electronics" | "Cosmetics" | "Home" | "Other";
type WarehouseLocation = "Los Angeles" | "Zaragoza";
type ProductStatus = "Active" | "Low stock" | "Out of stock" | "Discontinued";

interface Dimensions {
  lengthCm: number;
  widthCm: number;
  heightCm: number;
}

interface Product {
  sku: string;
  name: string;
  category: ProductCategory;
  weightKg: number;
  dimensions: Dimensions;
  warehouse: WarehouseLocation;
  stockQuantity: number;
  minStockThreshold: number;
  unitCostUSD: number;
  isFragile: boolean;
  status: ProductStatus;
}

type Country = "United States" | "Spain";
type ShipmentPriority = "Standard" | "Express" | "Same-day";
type ShipmentStatus = "Pending" | "Assigned" | "In transit" | "Delivered" | "Failed";

interface Destination {
  city: string;
  country: Country;
  postalCode: string;
  distanceKm: number;
}

interface Shipment {
  id: string;
  sku: string;
  quantity: number;
  origin: WarehouseLocation;
  destination: Destination;
  priority: ShipmentPriority;
  declaredValueUSD: number;
  carrier: string | null;
  status: ShipmentStatus;
  createdAt: Date;
}

interface Carrier {
  id: string;
  name: string;
  operatesIn: Country[];
  baseRateUSD: number;
  ratePerKgUSD: number;
  ratePerKmUSD: number;
  avgDeliveryDays: number;
  onTimeRate: number;
  maxWeightKg: number;
  handlesFragile: boolean;
  acceptsPriority: ShipmentPriority[];
}

type MovementType = "Inbound" | "Outbound" | "Transfer" | "Adjustment";

interface InventoryMovement {
  id: string;
  sku: string;
  warehouse: WarehouseLocation;
  type: MovementType;
  quantity: number;
  reason: string;
  timestamp: Date;
}
```

## Funciones requeridas

### Colecciones

- `filterProductsByWarehouse`: filtrar por almacén.
- `filterProductsByCategory`: filtrar por categoría.
- `filterLowStockProducts`: obtener productos con `stockQuantity <= minStockThreshold`.
- `sortProductsByStock`: ordenar por cantidad de stock, ascendente o descendente, sin modificar el array original.
- `sortCarriersByReliability`: ordenar por `onTimeRate`, ascendente o descendente, sin modificar el array original.
- `sortByFields`: ordenar entidades por uno o varios campos de texto o numéricos, con dirección independiente para cada criterio y sin modificar el array original. Los criterios se aplican por orden de prioridad y los empates conservan el orden original.

### Búsquedas

- `findProductBySKU`: búsqueda lineal por SKU, sin distinguir mayúsculas y minúsculas; devuelve el producto o `null`.
- `findShipmentById`: búsqueda lineal por ID; devuelve el envío o `null`.
- `binarySearchProductByWeight`: búsqueda binaria por peso en productos previamente ordenados por peso ascendente; devuelve el índice o `-1`.

### Costes y transportistas

- `calculateShippingCost`: sumar tarifa base, coste por peso (`product.weightKg * carrier.ratePerKgUSD * shipment.quantity`) y coste por distancia (`shipment.destination.distanceKm * carrier.ratePerKmUSD`). Aplicar después el recargo de prioridad: 0 % para `Standard`, 30 % para `Express` y 60 % para `Same-day`. Redondear el resultado a dos decimales.
- `scoreCarrierForShipment`: sumar hasta 100 puntos y redondear a dos decimales:
  - 20 si opera en el país de destino.
  - 20 si `product.weightKg * shipment.quantity` no supera su peso máximo.
  - 15 si acepta la prioridad del envío.
  - 15 si el producto no es frágil o el transportista maneja productos frágiles.
  - `onTimeRate * 0.3` por puntualidad.
- `selectBestCarrier`: puntuar todos los transportistas, descartar los que obtengan menos de 50 puntos y elegir el de menor coste entre los restantes. Devolver transportista, puntuación y coste, o `null` si no queda ninguno. Esta función conserva la regla del briefing, aunque el transportista seleccionado no opere en el país de destino o no cumpla alguna otra condición operativa.

Al mostrar el resultado de `selectBestCarrier`, se advertirá claramente si el transportista seleccionado no opera en el país de destino.

Como ampliación acordada, `selectAlternativeCarrier` ofrecerá una **segunda recomendación independiente**: un transportista con ID distinto al seleccionado por `selectBestCarrier`, con al menos 50 puntos y que cumpla las condiciones de peso, prioridad y fragilidad. Se elegirá el de menor coste y se indicará cuando no exista una segunda opción. Operar en el país de destino no será un filtro obligatorio, pero se mostrará una advertencia visible si el transportista no opera allí. Por ello, esta alternativa no debe presentarse como necesariamente viable para el envío.

### Agregaciones e informes

- `countProductsByCategory`: contar productos por cada categoría.
- `calculateTotalInventoryValue`: sumar `stockQuantity * unitCostUSD` para todos los productos y redondear a dos decimales.
- `calculateAverageShipmentDistance`: calcular la distancia media de los envíos y redondear a dos decimales.
- `groupShipmentsByStatus`: agrupar envíos por cada estado.
- `findTopCarriers`: contar los transportistas asignados, ignorar los valores `null` y devolver los N más utilizados en orden descendente.

Como ampliación acordada para cubrir la evaluación de valores extremos, `findProductWithHighestStock` y `findProductWithLowestStock` identificarán los productos con mayor y menor cantidad de stock.

Los cálculos decimales utilizan `decimal.js`, autorizado para evitar errores de representación en importes y comparaciones de peso. Cuando corresponda redondear a dos decimales, se utiliza redondeo al más cercano con los empates alejándose de cero.

`canCarrierHandleWeight` expone la misma comparación de peso que utiliza la puntuación para mostrar advertencias en la página de pruebas.

### Validaciones

Las funciones `validateProduct`, `validateShipment` y `validateCarrier` devolverán `{ valid, errors }`, con todos los errores detectados y un array vacío cuando los datos sean válidos.

Cada función conserva la firma con la entidad indicada en el briefing y ofrece además una sobrecarga que acepta `unknown`. Esto permite comprobar datos externos incompletos o nulos sin recurrir a conversiones de tipo inseguras.

Reglas indicadas en el briefing:

- **Producto:** SKU no vacío; peso mayor que 0 y hasta 100 kg; dimensiones mayores que 0 y hasta 200 cm; stock y umbral mínimo no negativos; coste unitario mayor que 0.
- **Envío:** cantidad y valor declarado mayores que 0; distancia no negativa.
- **Transportista:** tarifas no negativas; días medios y peso máximo mayores que 0; puntualidad entre 0 y 100; al menos un país de operación.

Como ampliación acordada, las validaciones informarán de campos obligatorios ausentes o nulos y comprobarán que `createdAt` del envío sea una fecha válida. La excepción explícita es `Shipment.carrier`: `null` representa un envío sin transportista asignado y es válido. No se añade por ahora una regla de coherencia entre el estado del producto y su cantidad de stock.

El briefing no define una función de validación para `InventoryMovement`.

## Casos límite acordados

- Si no hay envíos para calcular la distancia media, se lanzará un error con un mensaje claro.
- Si no hay productos para obtener el stock máximo o mínimo, se lanzará un error con un mensaje claro.
- En empates de stock máximo o mínimo, se devolverá el primer producto que aparezca.
- En empates de coste o de número de envíos por transportista, se respetará el orden de aparición.
- Si `topN` en `findTopCarriers` no es un entero positivo, se lanzará un error con un mensaje claro.
- Los errores de validación por campos obligatorios ausentes o nulos se incluirán en `errors`, en lugar de interrumpir el programa.
- Los mensajes de error serán claros y estarán en español; cuando corresponda, indicarán el campo y el problema.

## Página de pruebas

La página es una herramienta sencilla para probar manualmente las funciones, no una aplicación completa. Usa HTML y Tailwind CSS mediante CDN e incluye controles para filtrar, buscar, ordenar, validar un envío y generar informes, mostrando los resultados de forma clara. Los estilos requieren conexión a internet.

Debe poder ejecutarse en local o Codespaces mediante un comando sencillo, que se documentará una vez comprobado.

## Calidad y comprobación

- Parámetros y retornos de funciones tipados explícitamente.
- Nombres descriptivos y funciones con responsabilidad clara.
- Funciones puras que trabajen con sus parámetros y no modifiquen variables globales.
- Filtrados y ordenaciones sin mutar los arrays originales.
- Atención a arrays vacíos, elementos no encontrados y valores nulos o inválidos.
- Formato consistente, uso apropiado de `const` y `let`, y comentarios solo cuando aporten una explicación necesaria.
- Evitar `any` y mantener tipos explícitos.
- Un comando documentado para comprobar o ejecutar TypeScript durante el desarrollo.

## Dudas pendientes de aclaración

Estas cuestiones no se resolverán como si fueran requisitos confirmados:

1. ¿Hay requisitos adicionales de evaluación para las funciones de valores extremos, cuyos nombres y campos concretos no se especifican en el briefing?
2. El correo menciona métodos auxiliares para trabajar con las interfaces, pero no concreta funciones adicionales. ¿Se esperan otros requisitos?
