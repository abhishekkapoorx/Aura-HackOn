import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { getDynamoClient, TABLE_NAME } from "@/lib/dynamodb"
import { GetCommand, QueryCommand } from "@aws-sdk/lib-dynamodb"
import type { SellerDashboardApiResponse, SellerDashboard } from "@/lib/types"
import { DynamoSellerItem } from "@/lib/dynamodb-schemas"
declare module "next-auth" {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      sellerDisplayName?: string | null
    }
  }
}

export async function GET(): Promise<NextResponse<SellerDashboardApiResponse>> {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const sellerId = session.user.id
    const dynamoClient = getDynamoClient()

    // Get seller profile
    const sellerCommand = new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        PK: `SELLER#${sellerId}`,
        SK: `SELLER#${sellerId}`,
      },
    })

    const sellerResult = await dynamoClient.send(sellerCommand)

    if (!sellerResult.Item) {
      return NextResponse.json({ error: "Seller not found" }, { status: 404 })
    }

    const seller = sellerResult.Item as DynamoSellerItem

    // Get seller's products
    const productsCommand = new QueryCommand({
      TableName: TABLE_NAME,
      IndexName: "GSI1",
      KeyConditionExpression: "GSI1PK = :sellerId",
      ExpressionAttributeValues: {
        ":sellerId": `SELLER#${sellerId}`,
      },
    })

    const productsResult = await dynamoClient.send(productsCommand)
    const products = productsResult.Items?.filter((item) => item.EntityType === "PRODUCT") || []

    // Transform to dashboard format
    const sellerDashboard: SellerDashboard = {
      sellerProfile: {
        id: seller.SellerId,
        sellerDisplayName: seller.SellerDisplayName,
        accountStatus: seller.AccountStatus,
        sellerStartDate: seller.SellerStartDate,
      },
      kpis: {
        totalSales_30d: 15432.5,
        avgAuraScore: seller.AuraScore,
        positiveFeedback_90d: parseInt(seller.Stats.PositiveRating.toString()),
        totalProducts: products.length,
        ordersThisMonth: 156,
        conversionRate: 3.2,
        avgOrderValue: 45.67,
        customerRetention: 78.5,
      },
      products: products.map((product) => ({
        productId: product.ProductId,
        productTitle: product.ProductTitle,
        productAuraScore: product.CurrentAuraScore,
        sales_30d: Math.floor(Math.random() * 200) + 50,
        revenue_30d: Math.floor(Math.random() * 5000) + 1000,
        recommendations:
          product.CurrentAuraScore > 80
            ? ["Excellent AURA score! Keep up the great work."]
            : ["Consider improving product images and descriptions."],
      })),
      salesData: [
        { month: "Jan", sales: 12000, orders: 263 },
        { month: "Feb", sales: 13500, orders: 295 },
        { month: "Mar", sales: 15432, orders: 338 },
        { month: "Apr", sales: 14200, orders: 311 },
        { month: "May", sales: 16800, orders: 368 },
        { month: "Jun", sales: 18900, orders: 414 },
      ],
      recentOrders: [
        { id: "ORD001", product: "Recent Product", amount: 29.99, status: "Shipped", date: "2024-01-15" },
        { id: "ORD002", product: "Another Product", amount: 24.99, status: "Processing", date: "2024-01-15" },
      ],
    }

    return NextResponse.json({ data: sellerDashboard })
  } catch (error) {
    console.error("Error fetching seller dashboard:", error)
    return NextResponse.json({ error: "Failed to fetch seller dashboard" }, { status: 500 })
  }
}
