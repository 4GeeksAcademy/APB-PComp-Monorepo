import type { Carrier, Product, Shipment } from "../types/models.js";

type ValidationResult = { valid: boolean; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function checkString(value: unknown, field: string, errors: string[]): void {
  if (typeof value !== "string") {
    errors.push(`El campo ${field} debe ser una cadena de texto.`);
  }
}

function checkBoolean(value: unknown, field: string, errors: string[]): void {
  if (typeof value !== "boolean") {
    errors.push(`El campo ${field} debe ser verdadero o falso.`);
  }
}

function checkChoice(
  value: unknown,
  field: string,
  choices: readonly string[],
  errors: string[],
): void {
  if (typeof value !== "string" || !choices.includes(value)) {
    errors.push(`El campo ${field} debe ser uno de: ${choices.join(", ")}.`);
  }
}

function checkNumber(
  value: unknown,
  field: string,
  errors: string[],
  options: { allowZero: boolean; max?: number },
): void {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    errors.push(`El campo ${field} debe ser un número finito.`);
    return;
  }
  if (value < 0 || (!options.allowZero && value === 0)) {
    const minimum = options.allowZero ? "mayor o igual que" : "mayor que";
    errors.push(`El campo ${field} debe ser ${minimum} 0.`);
  }
  if (options.max !== undefined && value > options.max) {
    errors.push(`El campo ${field} debe ser menor o igual que ${options.max}.`);
  }
}

function checkChoices(
  value: unknown,
  field: string,
  choices: readonly string[],
  errors: string[],
  requireItem = false,
): void {
  if (!Array.isArray(value)) {
    errors.push(`El campo ${field} debe ser un array.`);
    return;
  }

  const items: unknown[] = value;
  if (requireItem && items.length === 0) {
    errors.push(`El campo ${field} debe contener al menos un elemento.`);
  }
  for (const [index, item] of items.entries()) {
    checkChoice(item, `${field}[${index}]`, choices, errors);
  }
}

export function validateProduct(product: Product): ValidationResult;
export function validateProduct(product: unknown): ValidationResult;
export function validateProduct(product: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isRecord(product)) {
    return { valid: false, errors: ["El producto debe ser un objeto."] };
  }

  if (typeof product.sku !== "string" || product.sku.trim().length === 0) {
    errors.push("El campo sku debe ser una cadena de texto no vacía.");
  }
  checkString(product.name, "name", errors);
  checkChoice(
    product.category,
    "category",
    ["Fashion", "Electronics", "Cosmetics", "Home", "Other"],
    errors,
  );
  checkNumber(product.weightKg, "weightKg", errors, {
    allowZero: false,
    max: 100,
  });
  if (isRecord(product.dimensions)) {
    checkNumber(product.dimensions.lengthCm, "dimensions.lengthCm", errors, {
      allowZero: false,
      max: 200,
    });
    checkNumber(product.dimensions.widthCm, "dimensions.widthCm", errors, {
      allowZero: false,
      max: 200,
    });
    checkNumber(product.dimensions.heightCm, "dimensions.heightCm", errors, {
      allowZero: false,
      max: 200,
    });
  } else {
    errors.push("El campo dimensions debe ser un objeto.");
  }
  checkChoice(
    product.warehouse,
    "warehouse",
    ["Los Angeles", "Zaragoza"],
    errors,
  );
  checkNumber(product.stockQuantity, "stockQuantity", errors, {
    allowZero: true,
  });
  checkNumber(product.minStockThreshold, "minStockThreshold", errors, {
    allowZero: true,
  });
  checkNumber(product.unitCostUSD, "unitCostUSD", errors, { allowZero: false });
  checkBoolean(product.isFragile, "isFragile", errors);
  checkChoice(
    product.status,
    "status",
    ["Active", "Low stock", "Out of stock", "Discontinued"],
    errors,
  );

  return { valid: errors.length === 0, errors };
}

export function validateShipment(shipment: Shipment): ValidationResult;
export function validateShipment(shipment: unknown): ValidationResult;
export function validateShipment(shipment: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isRecord(shipment)) {
    return { valid: false, errors: ["El envío debe ser un objeto."] };
  }

  checkString(shipment.id, "id", errors);
  checkString(shipment.sku, "sku", errors);
  checkNumber(shipment.quantity, "quantity", errors, { allowZero: false });
  checkChoice(
    shipment.origin,
    "origin",
    ["Los Angeles", "Zaragoza"],
    errors,
  );
  if (isRecord(shipment.destination)) {
    checkString(shipment.destination.city, "destination.city", errors);
    checkChoice(
      shipment.destination.country,
      "destination.country",
      ["United States", "Spain"],
      errors,
    );
    checkString(
      shipment.destination.postalCode,
      "destination.postalCode",
      errors,
    );
    checkNumber(
      shipment.destination.distanceKm,
      "destination.distanceKm",
      errors,
      { allowZero: true },
    );
  } else {
    errors.push("El campo destination debe ser un objeto.");
  }
  checkChoice(
    shipment.priority,
    "priority",
    ["Standard", "Express", "Same-day"],
    errors,
  );
  checkNumber(shipment.declaredValueUSD, "declaredValueUSD", errors, {
    allowZero: false,
  });
  if (shipment.carrier !== null) {
    checkString(shipment.carrier, "carrier", errors);
  }
  checkChoice(
    shipment.status,
    "status",
    ["Pending", "Assigned", "In transit", "Delivered", "Failed"],
    errors,
  );
  if (
    !(shipment.createdAt instanceof Date) ||
    Number.isNaN(shipment.createdAt.getTime())
  ) {
    errors.push("El campo createdAt debe ser una fecha válida.");
  }

  return { valid: errors.length === 0, errors };
}

export function validateCarrier(carrier: Carrier): ValidationResult;
export function validateCarrier(carrier: unknown): ValidationResult;
export function validateCarrier(carrier: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isRecord(carrier)) {
    return { valid: false, errors: ["El transportista debe ser un objeto."] };
  }

  checkString(carrier.id, "id", errors);
  checkString(carrier.name, "name", errors);
  checkChoices(
    carrier.operatesIn,
    "operatesIn",
    ["United States", "Spain"],
    errors,
    true,
  );
  checkNumber(carrier.baseRateUSD, "baseRateUSD", errors, { allowZero: true });
  checkNumber(carrier.ratePerKgUSD, "ratePerKgUSD", errors, {
    allowZero: true,
  });
  checkNumber(carrier.ratePerKmUSD, "ratePerKmUSD", errors, {
    allowZero: true,
  });
  checkNumber(carrier.avgDeliveryDays, "avgDeliveryDays", errors, {
    allowZero: false,
  });
  checkNumber(carrier.onTimeRate, "onTimeRate", errors, {
    allowZero: true,
    max: 100,
  });
  checkNumber(carrier.maxWeightKg, "maxWeightKg", errors, {
    allowZero: false,
  });
  checkBoolean(carrier.handlesFragile, "handlesFragile", errors);
  checkChoices(
    carrier.acceptsPriority,
    "acceptsPriority",
    ["Standard", "Express", "Same-day"],
    errors,
  );

  return { valid: errors.length === 0, errors };
}
