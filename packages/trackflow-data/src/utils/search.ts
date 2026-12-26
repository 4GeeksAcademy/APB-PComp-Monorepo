import type { Product, Shipment } from "../types/models.js";

export function findProductBySKU(
  products: Product[],
  sku: string,
): Product | null {
  const normalizedSku = sku.toLowerCase();

  for (const product of products) {
    if (product.sku.toLowerCase() === normalizedSku) {
      return product;
    }
  }

  return null;
}

export function findShipmentById(
  shipments: Shipment[],
  id: string,
): Shipment | null {
  for (const shipment of shipments) {
    if (shipment.id === id) {
      return shipment;
    }
  }

  return null;
}

export function binarySearchProductByWeight(
  sortedProducts: Product[],
  targetWeight: number,
): number {
  if (!Number.isFinite(targetWeight)) {
    throw new Error("El peso buscado debe ser un número finito.");
  }

  let left = 0;
  let right = sortedProducts.length - 1;

  while (left <= right) {
    const middle = Math.floor(left + (right - left) / 2);
    const product = sortedProducts[middle];

    if (product === undefined || !Number.isFinite(product.weightKg)) {
      throw new Error("El producto debe tener un peso válido.");
    }
    if (product.weightKg === targetWeight) {
      return middle;
    }
    if (product.weightKg < targetWeight) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }

  return -1;
}
