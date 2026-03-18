export const PRODUCT_TYPES = [
  "cpu",
  "gpu",
  "ram",
  "motherboard",
  "psu",
  "case",
  "cooler",
  "fan",
  "storage",
] as const;

export const PRODUCT_STATUS = ["draft", "active", "archived"] as const;

export type ProductType = (typeof PRODUCT_TYPES)[number];
export type ProductStatus = (typeof PRODUCT_STATUS)[number];

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

export type ProductFilterInput = {
  type?: ProductType;
  status?: ProductStatus;
  search?: string;
  page?: number;
  pageSize?: number;
};

export type ProductInput = {
  id?: string;
  type: ProductType;
  status: ProductStatus;
  name: string;
  slug: string;
  brand: string;
  sku: string;
  price: number;
  stockQty: number;
  currency: string;
  shortDescription?: string;
  tags: string[];
  specs: JsonValue;
  compatibility?: JsonValue;
};

export type ProductItem = ProductInput & {
  id: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ProductListResponse = {
  items: ProductItem[];
  total: number;
  page: number;
  pageSize: number;
};

export type SuccessResponse = {
  success: boolean;
  message: string;
};

export type ProductMutationResponse = SuccessResponse & {
  item?: ProductItem | null;
};
