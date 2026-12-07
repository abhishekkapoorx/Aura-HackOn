import { type NextRequest, NextResponse } from "next/server"
import { getDynamoClient, TABLE_NAME } from "@/lib/dynamodb"
import { ScanCommand } from "@aws-sdk/lib-dynamodb"
import { DynamoProductItem, dynamoProductToProduct } from "@/lib/dynamodb-schemas"
import type { ProductsApiResponse } from "@/lib/types"

export async function GET(request: NextRequest): Promise<NextResponse<ProductsApiResponse>> {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const category = searchParams.get("category")
    const minPrice = searchParams.get("minPrice")
    const maxPrice = searchParams.get("maxPrice")
    const minAuraScore = searchParams.get("minAuraScore")

    // Validate query parameters
    if (minPrice && isNaN(Number(minPrice))) {
      return NextResponse.json({ error: "Invalid minPrice" }, { status: 400 })
    }

    if (maxPrice && isNaN(Number(maxPrice))) {
      return NextResponse.json({ error: "Invalid maxPrice" }, { status: 400 })
    }

    if (minAuraScore && isNaN(Number(minAuraScore))) {
      return NextResponse.json({ error: "Invalid minAuraScore" }, { status: 400 })
    }

    const dynamoClient = getDynamoClient()

    let filterExpression = "EntityType = :entityType"
    const expressionAttributeValues: Record<string, string | number> = {
      ":entityType": "PRODUCT",
    }

    // Add search filters
    if (query) {
      filterExpression += " AND contains(ProductTitle, :query)"
      expressionAttributeValues[":query"] = query
    }

    if (category) {
      filterExpression += " AND Category = :category"
      expressionAttributeValues[":category"] = category
    }

    if (minPrice) {
      filterExpression += " AND Price.Amount >= :minPrice"
      expressionAttributeValues[":minPrice"] = Number.parseFloat(minPrice)
    }

    if (maxPrice) {
      filterExpression += " AND Price.Amount <= :maxPrice"
      expressionAttributeValues[":maxPrice"] = Number.parseFloat(maxPrice)
    }

    if (minAuraScore) {
      filterExpression += " AND CurrentAuraScore >= :minAuraScore"
      expressionAttributeValues[":minAuraScore"] = Number.parseInt(minAuraScore)
    }

    const command = new ScanCommand({
      TableName: TABLE_NAME,
      FilterExpression: filterExpression,
      ExpressionAttributeValues: expressionAttributeValues,
    })

    const result = await dynamoClient.send(command)

    if (!result.Items) {
      return NextResponse.json({ data: [] })
    }

    const products = result.Items.map((item) => dynamoProductToProduct(item as DynamoProductItem))

    return NextResponse.json({ data: products })
  } catch (error) {
    console.error("Error searching products:", error)
    return NextResponse.json({ error: "Failed to search products" }, { status: 500 })
  }
}
