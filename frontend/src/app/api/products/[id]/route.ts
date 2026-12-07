import { type NextRequest, NextResponse } from "next/server"
import { getDynamoClient, TABLE_NAME } from "@/lib/dynamodb"
import { GetCommand } from "@aws-sdk/lib-dynamodb"
import { DynamoProductItem, dynamoProductToProductDetail } from "@/lib/dynamodb-schemas"
import type { ProductDetailApiResponse } from "@/lib/types"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse<ProductDetailApiResponse>> {
  try {
    const { id } = await params

    // handling malformed IDs
    if (!id || id.length < 3) {
      return NextResponse.json({ error: "Invalid product ID" }, { status: 400 })
    }

    const dynamoClient = getDynamoClient()

    const command = new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        PK: `PRODUCT#${id}`,
        SK: `PRODUCT#${id}`,
      },
    })

    const result = await dynamoClient.send(command)

    if (!result.Item) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    const productDetail = dynamoProductToProductDetail(result.Item as DynamoProductItem)

    return NextResponse.json({ data: productDetail })
  } catch (error) {
    console.error("Error fetching product detail:", error)
    return NextResponse.json({ error: "Failed to fetch product detail" }, { status: 500 })
  }
}
