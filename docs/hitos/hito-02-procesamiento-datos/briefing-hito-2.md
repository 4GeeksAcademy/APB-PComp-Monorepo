# Briefing del Hito 2: procesamiento de datos de TrackFlow

## Contexto y objetivo

TrackFlow gestiona inventarios y entregas de última milla para marcas de comercio electrónico, con almacenes en Los Ángeles y Zaragoza. El equipo necesita procesar datos de productos, envíos y transportistas de forma más fiable y reutilizable.

En este hito se desarrollan funciones TypeScript para filtrar, ordenar, buscar, transformar y validar esos datos. La lógica debe poder utilizarse en distintos contextos, sin depender de una interfaz, una base de datos o una API.

Además, se ha decidido crear una página HTML sencilla con Tailwind CSS para probar las funciones manualmente. Esta página es opcional en el enunciado, pero forma parte del alcance acordado.

## Datos del negocio

Las entidades principales son:

- **Product:** un producto identificado por SKU, con información de almacén, stock, peso, dimensiones y coste.
- **Shipment:** un envío con producto, cantidad, destino, prioridad, estado y transportista asignado o pendiente de asignación.
- **Carrier:** un transportista con zonas de operación, tarifas, capacidades y datos de puntualidad.
- **InventoryMovement:** un movimiento de inventario asociado a un producto y almacén.

Los nombres, campos y tipos exactos se recogen en la [especificación](./spec-hito-2.md). Es importante respetarlos para que las funciones trabajen con el modelo de TrackFlow y no con datos genéricos.

## Operaciones requeridas

La lógica se organiza por responsabilidad: modelos en `types/models.ts` y funciones en `utils/collections.ts`, `utils/search.ts`, `utils/transformations.ts` y `utils/validations.ts`. Las rutas se refieren a `src/` dentro del paquete de utilidades.

### Colecciones y búsquedas

Las funciones de colecciones permiten filtrar productos por almacén, categoría y nivel de stock, y ordenar productos o transportistas sin modificar el array original.

Las búsquedas lineales sirven para encontrar un producto por SKU o un envío por ID en arrays que no necesitan estar ordenados. La búsqueda binaria localiza un peso en un array previamente ordenado por peso ascendente.

```typescript
filterProductsByWarehouse(products: Product[], warehouse: WarehouseLocation): Product[]
filterProductsByCategory(products: Product[], category: ProductCategory): Product[]
filterLowStockProducts(products: Product[]): Product[]
sortProductsByStock(products: Product[], order: "asc" | "desc"): Product[]
sortCarriersByReliability(carriers: Carrier[], order: "asc" | "desc"): Carrier[]
sortByFields<T>(items: readonly T[], criteria: readonly SortCriterion<T>[]): T[]

findProductBySKU(products: Product[], sku: string): Product | null
findShipmentById(shipments: Shipment[], id: string): Shipment | null
binarySearchProductByWeight(sortedProducts: Product[], targetWeight: number): number
```

La búsqueda de SKU no distingue mayúsculas de minúsculas. Las búsquedas lineales devuelven `null` si no encuentran el elemento; la binaria devuelve `-1`.

### Envíos y transportistas

El coste de envío combina la tarifa base, el peso total y la distancia, con un recargo según la prioridad. La puntuación del transportista considera país de destino, peso, prioridad, fragilidad y puntualidad.

```typescript
calculateShippingCost(shipment: Shipment, product: Product, carrier: Carrier): number
scoreCarrierForShipment(carrier: Carrier, shipment: Shipment, product: Product): number
selectBestCarrier(carriers: Carrier[], shipment: Shipment, product: Product): { carrier: Carrier; score: number; cost: number } | null
```

La selección exigida por el briefing original escoge el transportista más barato entre los que alcancen al menos 50 puntos. Como esa puntuación por sí sola no garantiza que el transportista pueda realizar el envío, la especificación también contempla una advertencia y una segunda recomendación.

### Informes

Los informes resumen el inventario y los envíos mediante conteos, totales, promedios, agrupaciones y rankings. También se ha acordado identificar los productos con mayor y menor stock para cubrir la evaluación de valores extremos.

```typescript
countProductsByCategory(products: Product[]): Record<ProductCategory, number>
calculateTotalInventoryValue(products: Product[]): number
calculateAverageShipmentDistance(shipments: Shipment[]): number
groupShipmentsByStatus(shipments: Shipment[]): Record<ShipmentStatus, Shipment[]>
findTopCarriers(shipments: Shipment[], topN: number): Array<{ carrier: string; count: number }>
```

### Validaciones

Antes de procesar los datos se comprueban las reglas de producto, envío y transportista. Cada validación informa de si los datos son válidos y devuelve los errores detectados.

```typescript
validateProduct(product: Product): { valid: boolean; errors: string[] }
validateShipment(shipment: Shipment): { valid: boolean; errors: string[] }
validateCarrier(carrier: Carrier): { valid: boolean; errors: string[] }
```

Los rangos y casos límite acordados están detallados en la [especificación](./spec-hito-2.md). El briefing no define una función de validación para movimientos de inventario.

## Datos de ejemplo

Estos objetos se facilitan para comprobar las funciones. Son datos de ejemplo en memoria, no una base de datos ni información operativa real.

### Productos

```typescript
const sampleProducts: Product[] = [
  {
    sku: "SHOE-BLK-42",
    name: "Zapatillas Negras Running - Talla 42",
    category: "Fashion",
    weightKg: 0.8,
    dimensions: { lengthCm: 35, widthCm: 22, heightCm: 12 },
    warehouse: "Los Angeles",
    stockQuantity: 45,
    minStockThreshold: 20,
    unitCostUSD: 35.0,
    isFragile: false,
    status: "Active",
  },
  {
    sku: "LAPTOP-DELL-15",
    name: "Laptop Dell 15 pulgadas",
    category: "Electronics",
    weightKg: 2.3,
    dimensions: { lengthCm: 40, widthCm: 28, heightCm: 3 },
    warehouse: "Zaragoza",
    stockQuantity: 8,
    minStockThreshold: 10,
    unitCostUSD: 650.0,
    isFragile: true,
    status: "Low stock",
  },
  {
    sku: "PERFUME-COCO-50",
    name: "Perfume Coco 50ml",
    category: "Cosmetics",
    weightKg: 0.3,
    dimensions: { lengthCm: 12, widthCm: 8, heightCm: 15 },
    warehouse: "Los Angeles",
    stockQuantity: 120,
    minStockThreshold: 30,
    unitCostUSD: 85.0,
    isFragile: true,
    status: "Active",
  },
];
```

### Transportistas

```typescript
const sampleCarriers: Carrier[] = [
  {
    id: "CAR-UPS",
    name: "UPS",
    operatesIn: ["United States"],
    baseRateUSD: 5.0,
    ratePerKgUSD: 1.2,
    ratePerKmUSD: 0.05,
    avgDeliveryDays: 3,
    onTimeRate: 88,
    maxWeightKg: 30,
    handlesFragile: true,
    acceptsPriority: ["Standard", "Express"],
  },
  {
    id: "CAR-SEUR",
    name: "SEUR",
    operatesIn: ["Spain"],
    baseRateUSD: 6.5,
    ratePerKgUSD: 1.5,
    ratePerKmUSD: 0.08,
    avgDeliveryDays: 2,
    onTimeRate: 92,
    maxWeightKg: 25,
    handlesFragile: true,
    acceptsPriority: ["Standard", "Express", "Same-day"],
  },
  {
    id: "CAR-DHL",
    name: "DHL Express",
    operatesIn: ["United States", "Spain"],
    baseRateUSD: 12.0,
    ratePerKgUSD: 2.0,
    ratePerKmUSD: 0.1,
    avgDeliveryDays: 1,
    onTimeRate: 95,
    maxWeightKg: 50,
    handlesFragile: true,
    acceptsPriority: ["Express", "Same-day"],
  },
];
```

### Envío

```typescript
const sampleShipment: Shipment = {
  id: "SH-2024-8821",
  sku: "LAPTOP-DELL-15",
  quantity: 1,
  origin: "Zaragoza",
  destination: {
    city: "Madrid",
    country: "Spain",
    postalCode: "28001",
    distanceKm: 320,
  },
  priority: "Express",
  declaredValueUSD: 650.0,
  carrier: null,
  status: "Pending",
  createdAt: new Date("2024-03-15"),
};
```

## Criterios de calidad y evaluación

Se evaluará que los modelos respeten los nombres y tipos del briefing y que las operaciones produzcan resultados correctos, incluidos filtros, ordenaciones, búsquedas, agregaciones y validaciones.

El código debe:

- Separar archivos y funciones por responsabilidad, con nombres descriptivos y tipos explícitos.
- Mantener las funciones puras, sin depender de variables externas ni modificar el estado global.
- No modificar los arrays originales al filtrar u ordenar.
- Tratar correctamente arrays vacíos, datos inválidos, valores nulos y elementos no encontrados.
- Mantener un formato consistente, usar `const` por defecto y evitar `any`.
- Compilar sin errores y disponer de un comando documentado para comprobar o ejecutar TypeScript.

La página de pruebas debe permitir ejecutar operaciones con controles y mostrar los resultados claramente. También debe poder servirse con un comando sencillo en local o Codespaces.

Las instrucciones generales mencionan métodos auxiliares sin concretar funciones adicionales. Esta cuestión permanece señalada como pendiente en la especificación. La ordenación por múltiples campos está incluida mediante `sortByFields`.
