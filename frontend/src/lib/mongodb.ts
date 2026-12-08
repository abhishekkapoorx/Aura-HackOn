import { config } from "dotenv"
import mongoose from "mongoose"
import { resolve } from "node:path"
import { AnalyticsModel, ProductModel, SellerAuraScoreModel, SellerModel } from "./mongo-models"

if (process.env.NODE_ENV !== "test") {
  config({ path: resolve(process.cwd(), "../.env") })
}

interface MongooseCache {
  connection: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
  indexes: Promise<void> | null
}

function getDatabaseName(uri: string): string {
  if (process.env.MONGODB_DB_NAME) {
    return process.env.MONGODB_DB_NAME
  }

  const uriDatabaseName = new URL(uri).pathname.split("/").filter(Boolean)[0]
  return uriDatabaseName ? decodeURIComponent(uriDatabaseName) : "aura"
}

declare global {
  var mongooseCache: MongooseCache | undefined
}

const cache = global.mongooseCache ?? {
  connection: null,
  promise: null,
  indexes: null,
}

global.mongooseCache = cache

export async function connectToDatabase(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error("MONGODB_URI is required to connect to MongoDB.")
  }

  if (cache.connection) {
    return cache.connection
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, {
      dbName: getDatabaseName(uri),
      serverSelectionTimeoutMS: 10000,
    })
  }

  try {
    const connection = await cache.promise
    if (!cache.indexes) {
      cache.indexes = Promise.all([
        ProductModel.createIndexes(),
        SellerModel.createIndexes(),
        AnalyticsModel.createIndexes(),
        SellerAuraScoreModel.createIndexes(),
      ]).then(() => undefined)
    }
    await cache.indexes
    cache.connection = connection
    return connection
  } catch (error) {
    cache.promise = null
    cache.indexes = null
    throw error
  }
}
