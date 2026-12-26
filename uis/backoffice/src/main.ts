import {
  binarySearchProductByWeight,
  calculateAverageShipmentDistance,
  calculateTotalInventoryValue,
  canCarrierHandleWeight,
  countProductsByCategory,
  filterLowStockProducts,
  filterProductsByCategory,
  filterProductsByWarehouse,
  findProductBySKU,
  findProductWithHighestStock,
  findProductWithLowestStock,
  findShipmentById,
  findTopCarriers,
  groupShipmentsByStatus,
  selectAlternativeCarrier,
  selectBestCarrier,
  sortProductsByStock,
  validateCarrier,
  validateProduct,
  validateShipment,
  type Product,
  type ProductCategory,
  type Shipment,
  type ShipmentPriority,
  type WarehouseLocation,
} from "../../../packages/trackflow-data/src/index.js";
import { sampleCarriers, sampleProducts, sampleShipment } from "./sample-data.js";

function element<T extends HTMLElement>(
  id: string,
  expected: { new (): T },
): T {
  const found = document.getElementById(id);
  if (!(found instanceof expected)) {
    throw new Error(`No se encontró el elemento esperado: ${id}.`);
  }
  return found;
}

function isWarehouse(value: string): value is WarehouseLocation {
  return value === "Los Angeles" || value === "Zaragoza";
}

function isCategory(value: string): value is ProductCategory {
  return (
    value === "Fashion" ||
    value === "Electronics" ||
    value === "Cosmetics" ||
    value === "Home" ||
    value === "Other"
  );
}

function isPriority(value: string): value is ShipmentPriority {
  return value === "Standard" || value === "Express" || value === "Same-day";
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

const inventoryForm = element("inventory-form", HTMLFormElement);
const warehouse = element("warehouse", HTMLSelectElement);
const category = element("category", HTMLSelectElement);
const stockOrder = element("stock-order", HTMLSelectElement);
const lowStock = element("low-stock", HTMLInputElement);
const inventoryBody = element("inventory-body", HTMLTableSectionElement);
const inventorySummary = element("inventory-summary", HTMLParagraphElement);

function renderInventory(products: Product[]): void {
  inventoryBody.replaceChildren();
  for (const product of products) {
    const row = inventoryBody.insertRow();
    row.className = "border-b border-slate-100";
    for (const value of [
      product.sku,
      product.name,
      product.warehouse,
      String(product.stockQuantity),
    ]) {
      const cell = row.insertCell();
      cell.className = "py-3 pr-3";
      cell.textContent = value;
    }
  }
  inventorySummary.textContent =
    products.length === 0
      ? "No hay productos que coincidan con los filtros."
      : `Productos encontrados: ${products.length}.`;
}

inventoryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let products = sampleProducts;

  if (warehouse.value !== "all") {
    if (!isWarehouse(warehouse.value)) {
      inventorySummary.textContent = "Selecciona un almacén válido.";
      return;
    }
    products = filterProductsByWarehouse(products, warehouse.value);
  }
  if (category.value !== "all") {
    if (!isCategory(category.value)) {
      inventorySummary.textContent = "Selecciona una categoría válida.";
      return;
    }
    products = filterProductsByCategory(products, category.value);
  }
  if (lowStock.checked) {
    products = filterLowStockProducts(products);
  }
  if (stockOrder.value !== "asc" && stockOrder.value !== "desc") {
    inventorySummary.textContent = "Selecciona un orden válido.";
    return;
  }
  renderInventory(sortProductsByStock(products, stockOrder.value));
});

const skuForm = element("sku-form", HTMLFormElement);
const skuInput = element("sku", HTMLInputElement);
const skuResult = element("sku-result", HTMLParagraphElement);
skuForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const sku = skuInput.value.trim();
  if (sku.length === 0) {
    skuResult.textContent = "Escribe un SKU.";
    return;
  }
  const product = findProductBySKU(sampleProducts, sku);
  skuResult.textContent =
    product === null
      ? "No se encontró ningún producto con ese SKU."
      : `${product.name} · ${product.stockQuantity} unidades · ${product.warehouse}.`;
});

const shipmentSearchForm = element("shipment-search-form", HTMLFormElement);
const shipmentId = element("shipment-id", HTMLInputElement);
const shipmentSearchResult = element(
  "shipment-search-result",
  HTMLParagraphElement,
);
shipmentSearchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = shipmentId.value.trim();
  if (id.length === 0) {
    shipmentSearchResult.textContent = "Escribe un ID de envío.";
    return;
  }
  const shipment = findShipmentById([sampleShipment], id);
  shipmentSearchResult.textContent =
    shipment === null
      ? "No se encontró ningún envío con ese ID."
      : `${shipment.id} · ${shipment.destination.city} · ${shipment.status}.`;
});

const weightForm = element("weight-form", HTMLFormElement);
const weightInput = element("weight", HTMLInputElement);
const weightResult = element("weight-result", HTMLParagraphElement);
weightForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const weight = weightInput.valueAsNumber;
  if (!Number.isFinite(weight) || weight < 0) {
    weightResult.textContent = "Introduce un peso válido y no negativo.";
    return;
  }
  const sorted = [...sampleProducts].sort(
    (first, second) => first.weightKg - second.weightKg,
  );
  const index = binarySearchProductByWeight(sorted, weight);
  if (index === -1) {
    weightResult.textContent = "No se encontró ningún producto con ese peso.";
    return;
  }
  const product = sorted[index];
  if (product === undefined) {
    throw new Error("La búsqueda devolvió un índice de producto inválido.");
  }
  weightResult.textContent = `${product.name} · ${product.weightKg} kg.`;
});

const shippingForm = element("shipping-form", HTMLFormElement);
const quantityInput = element("quantity", HTMLInputElement);
const distanceInput = element("distance", HTMLInputElement);
const priorityInput = element("priority", HTMLSelectElement);
const shippingResult = element("shipping-result", HTMLDivElement);

function describeCarrier(
  label: string,
  selection: ReturnType<typeof selectBestCarrier>,
  shipment: Shipment,
  product: Product,
): string {
  if (selection === null) {
    return `${label}: no hay ningún transportista disponible.`;
  }

  const { carrier, cost, score } = selection;
  const warnings: string[] = [];
  if (!carrier.operatesIn.includes(shipment.destination.country)) {
    warnings.push("No opera en el país de destino.");
  }
  if (!canCarrierHandleWeight(carrier, shipment, product)) {
    warnings.push("No admite el peso total del envío.");
  }
  if (!carrier.acceptsPriority.includes(shipment.priority)) {
    warnings.push("No admite la prioridad del envío.");
  }
  if (product.isFragile && !carrier.handlesFragile) {
    warnings.push("No admite productos frágiles.");
  }
  const warningText =
    warnings.length === 0 ? "" : `\nAdvertencia: ${warnings.join(" ")}`;
  return `${label}: ${carrier.name} · puntuación ${score}/100 · ${formatCurrency(cost)}.${warningText}`;
}

shippingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!isPriority(priorityInput.value)) {
    shippingResult.textContent = "Selecciona una prioridad válida.";
    return;
  }
  const product = findProductBySKU(sampleProducts, sampleShipment.sku);
  if (product === null) {
    shippingResult.textContent = "No se encontró el producto del envío de ejemplo.";
    return;
  }
  const shipment: Shipment = {
    ...sampleShipment,
    quantity: quantityInput.valueAsNumber,
    destination: {
      ...sampleShipment.destination,
      distanceKm: distanceInput.valueAsNumber,
    },
    priority: priorityInput.value,
  };
  const errors = [
    ...validateProduct(product).errors,
    ...validateShipment(shipment).errors,
    ...sampleCarriers.flatMap((carrier) =>
      validateCarrier(carrier).errors.map((error) => `${carrier.name}: ${error}`),
    ),
  ];
  if (errors.length > 0) {
    shippingResult.textContent = `No se puede analizar el envío:\n${errors.join("\n")}`;
    return;
  }

  const best = selectBestCarrier(sampleCarriers, shipment, product);
  const alternative = selectAlternativeCarrier(sampleCarriers, shipment, product);
  shippingResult.textContent = [
    describeCarrier("Selección según el briefing", best, shipment, product),
    describeCarrier("Segunda recomendación", alternative, shipment, product),
    "Una puntuación suficiente no garantiza que el transportista pueda realizar el envío.",
  ].join("\n\n");
});

const reportsButton = element("reports-button", HTMLButtonElement);
const reportsResult = element("reports-result", HTMLDivElement);
reportsButton.addEventListener("click", () => {
  const categories = countProductsByCategory(sampleProducts);
  const groups = groupShipmentsByStatus([sampleShipment]);
  const top = findTopCarriers([sampleShipment], 3);
  const categoryText = Object.entries(categories)
    .map(([name, count]) => `${name}: ${count}`)
    .join(" · ");
  const statusText = Object.entries(groups)
    .map(([name, shipments]) => `${name}: ${shipments.length}`)
    .join(" · ");
  const carrierText =
    top.length === 0
      ? "Ningún transportista asignado."
      : top.map(({ carrier, count }) => `${carrier}: ${count}`).join(" · ");
  reportsResult.textContent = [
    `Valor del inventario: ${formatCurrency(calculateTotalInventoryValue(sampleProducts))}.`,
    `Distancia media: ${calculateAverageShipmentDistance([sampleShipment])} km.`,
    `Stock mínimo: ${findProductWithLowestStock(sampleProducts).sku}.`,
    `Stock máximo: ${findProductWithHighestStock(sampleProducts).sku}.`,
    `Productos por categoría: ${categoryText}.`,
    `Envíos por estado: ${statusText}.`,
    `Transportistas más utilizados: ${carrierText}`,
  ].join("\n");
});

renderInventory(sortProductsByStock(sampleProducts, "asc"));
