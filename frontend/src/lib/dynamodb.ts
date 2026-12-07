import { DynamoDBClient } from "@aws-sdk/client-dynamodb"
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb"

// Singleton DynamoDB Document Client
let dynamoClient: DynamoDBDocumentClient | null = null

export function getDynamoClient(): DynamoDBDocumentClient {
  if (!dynamoClient) {
    const client = new DynamoDBClient({
      region: process.env.AWS_REGION || "ap-south-1",
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    })

    dynamoClient = DynamoDBDocumentClient.from(client)
  }

  return dynamoClient
}

export const TABLE_NAME = process.env.DYNAMODB_TABLE_NAME || "ProjectAura_Hackathon"

// Entity type constants for consistent PK/SK patterns
export const ENTITY_TYPES = {
  PRODUCT: "PRODUCT",
  SELLER: "SELLER",
  ORDER: "ORDER",
  REVIEW: "REVIEW",
  STEWARD_ANALYTICS: "STEWARD_ANALYTICS",
  CATEGORY: "CATEGORY",
} as const

// Helper functions for key generation
export const createProductPK = (productId: string) => `${ENTITY_TYPES.PRODUCT}#${productId}`
export const createSellerPK = (sellerId: string) => `${ENTITY_TYPES.SELLER}#${sellerId}`
export const createOrderPK = (orderId: string) => `${ENTITY_TYPES.ORDER}#${orderId}`
export const createReviewPK = (reviewId: string) => `${ENTITY_TYPES.REVIEW}#${reviewId}`

// Access pattern helpers
export const createSellerProductsSK = (productId: string) => `PRODUCT#${productId}`
export const createProductReviewsSK = (reviewId: string) => `REVIEW#${reviewId}`
export const createCategoryProductsSK = (productId: string) => `PRODUCT#${productId}`
