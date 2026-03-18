import { GraphQLError, GraphQLScalarType, Kind, type ValueNode } from "graphql";

import {
  PRODUCT_STATUS,
  PRODUCT_TYPES,
  type ProductFilterInput,
  type ProductInput,
} from "@/modules/products/product.types";

function parseLiteral(ast: ValueNode): unknown {
  switch (ast.kind) {
    case Kind.STRING:
    case Kind.BOOLEAN:
      return ast.value;
    case Kind.INT:
    case Kind.FLOAT:
      return Number(ast.value);
    case Kind.OBJECT:
      return Object.fromEntries(
        ast.fields.map((field) => [field.name.value, parseLiteral(field.value)]),
      );
    case Kind.LIST:
      return ast.values.map(parseLiteral);
    case Kind.NULL:
      return null;
    default:
      return null;
  }
}

const jsonScalar = new GraphQLScalarType({
  name: "JSON",
  description: "Arbitrary JSON value",
  serialize: (value) => value,
  parseValue: (value) => value,
  parseLiteral: (ast) => parseLiteral(ast),
});

export const typeDefs = `#graphql
  scalar JSON

  enum ProductType {
    cpu
    gpu
    ram
    motherboard
    psu
    case
    cooler
    fan
    storage
  }

  enum ProductStatus {
    draft
    active
    archived
  }

  type Product {
    id: ID!
    type: ProductType!
    status: ProductStatus!
    name: String!
    slug: String!
    brand: String!
    sku: String!
    price: Float!
    stockQty: Int!
    currency: String!
    shortDescription: String
    tags: [String!]!
    specs: JSON!
    compatibility: JSON
    createdAt: String
    updatedAt: String
  }

  input ProductFilterInput {
    type: ProductType
    status: ProductStatus
    search: String
    page: Int = 1
    pageSize: Int = 20
  }

  input ProductInput {
    id: ID
    type: ProductType!
    status: ProductStatus!
    name: String!
    slug: String!
    brand: String!
    sku: String!
    price: Float!
    stockQty: Int!
    currency: String!
    shortDescription: String
    tags: [String!]!
    specs: JSON!
    compatibility: JSON
  }

  type SuccessResponse {
    success: Boolean!
    message: String!
  }

  type ProductMutationResponse {
    success: Boolean!
    message: String!
    item: Product
  }

  type ProductListResponse {
    items: [Product!]!
    total: Int!
    page: Int!
    pageSize: Int!
  }

  type Query {
    productTypes: [ProductType!]!
    productStatuses: [ProductStatus!]!
    products(filter: ProductFilterInput): ProductListResponse!
    product(id: ID!): Product
  }

  type Mutation {
    upsertProduct(input: ProductInput!): ProductMutationResponse!
    deleteProduct(id: ID!): SuccessResponse!
  }
`;

export const resolvers = {
  JSON: jsonScalar,
  Query: {
    productTypes: () => PRODUCT_TYPES,
    productStatuses: () => PRODUCT_STATUS,
    products: (_: unknown, args: { filter?: ProductFilterInput }) => {
      return {
        items: [],
        total: 0,
        page: args.filter?.page ?? 1,
        pageSize: args.filter?.pageSize ?? 20,
      };
    },
    product: () => null,
  },
  Mutation: {
    upsertProduct: (_: unknown, args: { input: ProductInput }) => {
      if (!args.input.name.trim()) {
        throw new GraphQLError("Product name is required.");
      }

      return {
        success: true,
        message: "upsertProduct resolver is ready for implementation.",
        item: null,
      };
    },
    deleteProduct: (_: unknown, args: { id: string }) => {
      if (!args.id.trim()) {
        throw new GraphQLError("Product id is required.");
      }

      return {
        success: true,
        message: "deleteProduct resolver is ready for implementation.",
      };
    },
  },
};
