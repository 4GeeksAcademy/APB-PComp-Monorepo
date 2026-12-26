import { Decimal } from "decimal.js";
import type {
  Carrier,
  Product,
  ProductCategory,
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "../types/models.js";

type CarrierSelection = { carrier: Carrier; score: number; cost: number };

function roundToTwoDecimals(value: Decimal): number {
  const result = value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toNumber();
  if (!Number.isFinite(result)) {
    throw new Error("El resultado debe ser un número finito.");
  }
  return result;
}

function priorityMultiplier(priority: ShipmentPriority): number {
  switch (priority) {
    case "Standard":
      return 1;
    case "Express":
      return 1.3;
    case "Same-day":
      return 1.6;
    default:
      throw new Error("La prioridad del envío no es válida.");
  }
}

export function canCarrierHandleWeight(
  carrier: Carrier,
  shipment: Shipment,
  product: Product,
): boolean {
  if (
    !Number.isFinite(product.weightKg) ||
    !Number.isFinite(shipment.quantity) ||
    !Number.isFinite(carrier.maxWeightKg)
  ) {
    throw new Error("El peso y la cantidad deben ser números finitos.");
  }

  const DecimalMath = Decimal.clone({ precision: 100 });
  return new DecimalMath(product.weightKg)
    .times(shipment.quantity)
    .lessThanOrEqualTo(carrier.maxWeightKg);
}

export function calculateShippingCost(
  shipment: Shipment,
  product: Product,
  carrier: Carrier,
): number {
  const DecimalMath = Decimal.clone({ precision: 100 });
  const weightCost = new DecimalMath(product.weightKg)
    .times(carrier.ratePerKgUSD)
    .times(shipment.quantity);
  const distanceCost = new DecimalMath(shipment.destination.distanceKm).times(
    carrier.ratePerKmUSD,
  );
  const total = new DecimalMath(carrier.baseRateUSD)
    .plus(weightCost)
    .plus(distanceCost)
    .times(priorityMultiplier(shipment.priority));

  return roundToTwoDecimals(total);
}

export function scoreCarrierForShipment(
  carrier: Carrier,
  shipment: Shipment,
  product: Product,
): number {
  if (
    !Number.isFinite(carrier.onTimeRate) ||
    carrier.onTimeRate < 0 ||
    carrier.onTimeRate > 100
  ) {
    throw new Error("La puntualidad debe estar entre 0 y 100.");
  }

  let points = 0;
  if (carrier.operatesIn.includes(shipment.destination.country)) {
    points += 20;
  }
  if (canCarrierHandleWeight(carrier, shipment, product)) {
    points += 20;
  }
  if (carrier.acceptsPriority.includes(shipment.priority)) {
    points += 15;
  }
  if (!product.isFragile || carrier.handlesFragile) {
    points += 15;
  }

  const DecimalMath = Decimal.clone({ precision: 100 });
  return roundToTwoDecimals(
    new DecimalMath(carrier.onTimeRate).times(0.3).plus(points),
  );
}

export function selectBestCarrier(
  carriers: Carrier[],
  shipment: Shipment,
  product: Product,
): CarrierSelection | null {
  let best: CarrierSelection | null = null;

  for (const carrier of carriers) {
    const score = scoreCarrierForShipment(carrier, shipment, product);
    if (score < 50) {
      continue;
    }

    const cost = calculateShippingCost(shipment, product, carrier);
    if (best === null || cost < best.cost) {
      best = { carrier, score, cost };
    }
  }

  return best;
}

export function selectAlternativeCarrier(
  carriers: Carrier[],
  shipment: Shipment,
  product: Product,
): CarrierSelection | null {
  const best = selectBestCarrier(carriers, shipment, product);
  if (best === null) {
    return null;
  }

  const alternatives = carriers.filter(
    (carrier) =>
      carrier.id !== best.carrier.id &&
      canCarrierHandleWeight(carrier, shipment, product) &&
      carrier.acceptsPriority.includes(shipment.priority) &&
      (!product.isFragile || carrier.handlesFragile),
  );

  return selectBestCarrier(alternatives, shipment, product);
}

export function countProductsByCategory(
  products: Product[],
): Record<ProductCategory, number> {
  const counts: Record<ProductCategory, number> = {
    Fashion: 0,
    Electronics: 0,
    Cosmetics: 0,
    Home: 0,
    Other: 0,
  };

  for (const product of products) {
    if (!Object.hasOwn(counts, product.category)) {
      throw new Error("La categoría del producto no es válida.");
    }
    counts[product.category] += 1;
  }
  return counts;
}

export function calculateTotalInventoryValue(products: Product[]): number {
  const DecimalMath = Decimal.clone({ precision: 100 });
  let total = new DecimalMath(0);

  for (const product of products) {
    total = total.plus(
      new DecimalMath(product.stockQuantity).times(product.unitCostUSD),
    );
  }
  return roundToTwoDecimals(total);
}

export function calculateAverageShipmentDistance(shipments: Shipment[]): number {
  if (shipments.length === 0) {
    throw new Error("No hay envíos para calcular la distancia media.");
  }

  const DecimalMath = Decimal.clone({ precision: 100 });
  let total = new DecimalMath(0);
  for (const shipment of shipments) {
    const distance = shipment.destination.distanceKm;
    if (!Number.isFinite(distance) || distance < 0) {
      throw new Error("La distancia del envío debe ser un número no negativo.");
    }
    total = total.plus(distance);
  }
  return roundToTwoDecimals(total.dividedBy(shipments.length));
}

export function groupShipmentsByStatus(
  shipments: Shipment[],
): Record<ShipmentStatus, Shipment[]> {
  const groups: Record<ShipmentStatus, Shipment[]> = {
    Pending: [],
    Assigned: [],
    "In transit": [],
    Delivered: [],
    Failed: [],
  };

  for (const shipment of shipments) {
    if (!Object.hasOwn(groups, shipment.status)) {
      throw new Error("El estado del envío no es válido.");
    }
    groups[shipment.status].push(shipment);
  }
  return groups;
}

export function findTopCarriers(
  shipments: Shipment[],
  topN: number,
): Array<{ carrier: string; count: number }> {
  if (!Number.isInteger(topN) || topN <= 0) {
    throw new Error("El número de transportistas debe ser un entero positivo.");
  }

  const counts = new Map<string, number>();
  for (const shipment of shipments) {
    if (shipment.carrier === null) {
      continue;
    }
    if (typeof shipment.carrier !== "string") {
      throw new Error("El transportista del envío no es válido.");
    }
    counts.set(shipment.carrier, (counts.get(shipment.carrier) ?? 0) + 1);
  }

  return [...counts]
    .map(([carrier, count]) => ({ carrier, count }))
    .sort((first, second) => second.count - first.count)
    .slice(0, topN);
}

function findStockExtreme(products: Product[], highest: boolean): Product {
  let selected: Product | undefined;

  for (const product of products) {
    if (
      product === undefined ||
      !Number.isFinite(product.stockQuantity) ||
      product.stockQuantity < 0
    ) {
      throw new Error("El stock del producto debe ser un número no negativo.");
    }
    if (
      selected === undefined ||
      (highest && product.stockQuantity > selected.stockQuantity) ||
      (!highest && product.stockQuantity < selected.stockQuantity)
    ) {
      selected = product;
    }
  }

  if (selected === undefined) {
    throw new Error("No hay productos para calcular el stock extremo.");
  }
  return selected;
}

export function findProductWithLowestStock(products: Product[]): Product {
  return findStockExtreme(products, false);
}

export function findProductWithHighestStock(products: Product[]): Product {
  return findStockExtreme(products, true);
}
