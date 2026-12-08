import { DynamoDBClient } from "@aws-sdk/client-dynamodb"
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb"
import { config } from "dotenv"
import mongoose from "mongoose"
import { resolve } from "node:path"

const frontendDirectory = process.cwd()
config({ path: resolve(frontendDirectory, "../.env") })
config({ path: resolve(frontendDirectory, "../models/.env") })

const applyChanges = process.argv.includes("--apply")
const mongoUri = process.env.MONGODB_URI
const tableName = process.env.DYNAMODB_TABLE_NAME || "ProjectAura_Hackathon"
const region = process.env.AWS_REGION

if (!mongoUri) {
  throw new Error("MONGODB_URI is required to import DynamoDB data.")
}
if (!region) {
  throw new Error("AWS_REGION must be set to the region containing the DynamoDB table.")
}

function getDatabaseName(uri) {
  if (process.env.MONGODB_DB_NAME) {
    return process.env.MONGODB_DB_NAME
  }
  const uriDatabaseName = new URL(uri).pathname.split("/").filter(Boolean)[0]
  return uriDatabaseName ? decodeURIComponent(uriDatabaseName) : "aura"
}

const credentials =
  process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
    ? {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      }
    : undefined

const dynamoClient = DynamoDBDocumentClient.from(
  new DynamoDBClient({ region, credentials }),
)

const knownCollectionsByEntityType = {
  PRODUCT: "products",
  SELLER: "sellers",
  STEWARD_ANALYTICS: "steward_analytics",
  SELLER_AURA: "seller_aura_scores",
}

function getCollectionName(entityType) {
  if (Object.prototype.hasOwnProperty.call(knownCollectionsByEntityType, entityType)) {
    return knownCollectionsByEntityType[entityType]
  }
  if (typeof entityType !== "string" || !/^[A-Z][A-Z0-9_]*$/.test(entityType)) {
    throw new Error(`Unsupported DynamoDB entity type: ${entityType || "(missing)"}`)
  }
  return `legacy_${entityType.toLowerCase()}`
}

function getMongoDocument(item) {
  if (!item.PK || !item.SK || !item.EntityType) {
    throw new Error("DynamoDB item is missing a primary key or entity type.")
  }
  return { ...item, _id: `${item.PK}#${item.SK}` }
}

async function scanTable() {
  const groupedItems = new Map()
  let exclusiveStartKey
  let pageCount = 0

  do {
    const result = await dynamoClient.send(
      new ScanCommand({
        TableName: tableName,
        ExclusiveStartKey: exclusiveStartKey,
      }),
    )
    pageCount += 1

    for (const item of result.Items || []) {
      getCollectionName(item.EntityType)
      if (!groupedItems.has(item.EntityType)) {
        groupedItems.set(item.EntityType, [])
      }
      groupedItems.get(item.EntityType).push(getMongoDocument(item))
    }

    exclusiveStartKey = result.LastEvaluatedKey
  } while (exclusiveStartKey)

  return { groupedItems, pageCount }
}

async function writeCollection(collection, documents) {
  const batchSize = 500
  for (let offset = 0; offset < documents.length; offset += batchSize) {
    const batch = documents.slice(offset, offset + batchSize)
    await collection.bulkWrite(
      batch.map(document => ({
        replaceOne: {
          filter: { _id: document._id },
          replacement: document,
          upsert: true,
        },
      })),
      { ordered: true },
    )
  }
}

async function validateImport(database, groupedItems) {
  for (const [entityType, expectedDocuments] of groupedItems) {
    const collectionName = getCollectionName(entityType)
    const collection = database.collection(collectionName)
    let importedCount = 0
    for (let offset = 0; offset < expectedDocuments.length; offset += 500) {
      const batch = expectedDocuments.slice(offset, offset + 500)
      importedCount += await collection.countDocuments({
        _id: { $in: batch.map(document => document._id) },
        EntityType: entityType,
      })
    }

    if (importedCount !== expectedDocuments.length) {
      throw new Error(
        `${collectionName} count mismatch: expected ${expectedDocuments.length}, found ${importedCount}.`,
      )
    }

    for (const expected of expectedDocuments.slice(0, 3)) {
      const actual = await collection.findOne(
        { _id: expected._id },
        { projection: { _id: 1, PK: 1, EntityType: 1, ProductId: 1, SellerId: 1, AnalyticsId: 1 } },
      )
      if (!actual || actual.PK !== expected.PK || actual.EntityType !== entityType) {
        throw new Error(`Sample validation failed for ${collectionName}.`)
      }
    }
  }
}

async function main() {
  await mongoose.connect(mongoUri, {
    dbName: getDatabaseName(mongoUri),
    serverSelectionTimeoutMS: 10000,
  })
  const database = mongoose.connection.db
  if (!database) {
    throw new Error("MongoDB connection did not provide a database.")
  }

  const { groupedItems, pageCount } = await scanTable()
  const counts = Object.fromEntries(
    Array.from(groupedItems, ([entityType, items]) => [entityType, items.length]),
  )
  console.log(`Scanned ${pageCount} DynamoDB page(s) from ${tableName}.`)
  console.log("Source record counts:", counts)

  if (!applyChanges) {
    console.log("Dry run only. Re-run with --apply to write records to MongoDB.")
    return
  }

  for (const [entityType, documents] of groupedItems) {
    await writeCollection(database.collection(getCollectionName(entityType)), documents)
  }

  await validateImport(database, groupedItems)
  console.log("MongoDB import and validation succeeded.")
}

main()
  .catch(error => {
    console.error("DynamoDB to MongoDB import failed:", error)
    process.exitCode = 1
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect()
    }
    dynamoClient.destroy()
  })
