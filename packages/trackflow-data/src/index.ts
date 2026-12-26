export type {
  Carrier,
  Country,
  Destination,
  Dimensions,
  InventoryMovement,
  MovementType,
  Product,
  ProductCategory,
  ProductStatus,
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
  WarehouseLocation,
} from "./types/models.js";

export type { SortableField, SortCriterion } from "./utils/collections.js";

export {
  filterLowStockProducts,
  filterProductsByCategory,
  filterProductsByWarehouse,
  sortCarriersByReliability,
  sortByFields,
  sortProductsByStock,
} from "./utils/collections.js";
export {
  binarySearchProductByWeight,
  findProductBySKU,
  findShipmentById,
} from "./utils/search.js";
export {
  calculateAverageShipmentDistance,
  calculateShippingCost,
  calculateTotalInventoryValue,
  canCarrierHandleWeight,
  countProductsByCategory,
  findProductWithHighestStock,
  findProductWithLowestStock,
  findTopCarriers,
  groupShipmentsByStatus,
  scoreCarrierForShipment,
  selectAlternativeCarrier,
  selectBestCarrier,
} from "./utils/transformations.js";
export {
  validateCarrier,
  validateProduct,
  validateShipment,
} from "./utils/validations.js";
