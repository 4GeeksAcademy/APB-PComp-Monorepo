import type {
  Carrier,
  Product,
  ProductCategory,
  WarehouseLocation,
} from "../types/models.js";

export type SortableField<T> = {
  [K in keyof T]-?: T[K] extends string | number ? K : never;
}[keyof T];

export type SortCriterion<T> = {
  field: SortableField<T>;
  order: "asc" | "desc";
};

function sortDirection(order: "asc" | "desc"): number {
  if (order === "asc") {
    return 1;
  }
  if (order === "desc") {
    return -1;
  }
  throw new Error("El orden debe ser ascendente o descendente.");
}

export function sortByFields<T>(
  items: readonly T[],
  criteria: readonly SortCriterion<T>[],
): T[] {
  if (criteria.length === 0) {
    throw new Error("Debe indicarse al menos un criterio de ordenación.");
  }

  for (const criterion of criteria) {
    sortDirection(criterion.order);
    let valueType: "string" | "number" | undefined;
    for (const item of items) {
      const value = item[criterion.field];
      if (
        (typeof value !== "string" && typeof value !== "number") ||
        (typeof value === "number" && !Number.isFinite(value))
      ) {
        throw new Error(
          `El campo ${String(criterion.field)} debe ser texto o un número finito.`,
        );
      }
      if (valueType !== undefined && valueType !== typeof value) {
        throw new Error(
          `El campo ${String(criterion.field)} debe tener el mismo tipo en todos los elementos.`,
        );
      }
      valueType = typeof value === "number" ? "number" : "string";
    }
  }

  return [...items].sort((first, second) => {
    for (const criterion of criteria) {
      const firstValue = first[criterion.field];
      const secondValue = second[criterion.field];
      if (
        (typeof firstValue === "string" && typeof secondValue === "string") ||
        (typeof firstValue === "number" && typeof secondValue === "number")
      ) {
        if (firstValue < secondValue) return -sortDirection(criterion.order);
        if (firstValue > secondValue) return sortDirection(criterion.order);
      } else {
        throw new Error(
          `El campo ${String(criterion.field)} debe tener el mismo tipo en todos los elementos.`,
        );
      }
    }
    return 0;
  });
}

export function filterProductsByWarehouse(
  products: Product[],
  warehouse: WarehouseLocation,
): Product[] {
  return products.filter((product) => product.warehouse === warehouse);
}

export function filterProductsByCategory(
  products: Product[],
  category: ProductCategory,
): Product[] {
  return products.filter((product) => product.category === category);
}

export function filterLowStockProducts(products: Product[]): Product[] {
  return products.filter(
    (product) => product.stockQuantity <= product.minStockThreshold,
  );
}

export function sortProductsByStock(
  products: Product[],
  order: "asc" | "desc",
): Product[] {
  const direction = sortDirection(order);
  return [...products].sort(
    (first, second) => direction * (first.stockQuantity - second.stockQuantity),
  );
}

export function sortCarriersByReliability(
  carriers: Carrier[],
  order: "asc" | "desc",
): Carrier[] {
  const direction = sortDirection(order);
  return [...carriers].sort(
    (first, second) => direction * (first.onTimeRate - second.onTimeRate),
  );
}
