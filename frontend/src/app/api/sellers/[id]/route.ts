import { type NextRequest, NextResponse } from "next/server"
import { getDynamoClient, TABLE_NAME } from "@/lib/dynamodb"
import { GetCommand } from "@aws-sdk/lib-dynamodb"
import { DynamoSellerItem, dynamoSellerToSellerDetail } from "@/lib/dynamodb-schemas"
import type { SellerDetailApiResponse, CustomerReview } from "@/lib/types"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse<SellerDetailApiResponse>> {
  try {
    const { id } = await params
    const dynamoClient = getDynamoClient()

    // Get seller details
    const sellerCommand = new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        PK: `SELLER#${id}`,
        SK: `SELLER#${id}`,
      },
    })

    const sellerResult = await dynamoClient.send(sellerCommand)

    if (!sellerResult.Item) {
      return NextResponse.json({ error: "Seller not found" }, { status: 404 })
    }

    // Get seller's reviews (mock for now - would need proper review structure)
    const mockReviews: CustomerReview[] = [
      {
        id: "REV001",
        customerName: "Sarah M.",
        rating: 5,
        comment: "Excellent seller with high-quality products!",
        date: "2024-01-10",
        verified: true,
      },
      {
        id: "REV002",
        customerName: "Mike R.",
        rating: 5,
        comment: "Fast shipping and great customer service.",
        date: "2024-01-08",
        verified: true,
      },
    ]

    const sellerDetail = dynamoSellerToSellerDetail(sellerResult.Item as DynamoSellerItem)
    sellerDetail.recentReviews = mockReviews

    return NextResponse.json({ data: sellerDetail })
  } catch (error) {
    console.error("Error fetching seller detail:", error)
    return NextResponse.json({ error: "Failed to fetch seller detail" }, { status: 500 })
  }
}
