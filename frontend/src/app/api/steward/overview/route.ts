import { NextResponse } from "next/server"
import { getDynamoClient, TABLE_NAME } from "@/lib/dynamodb"
import { GetCommand } from "@aws-sdk/lib-dynamodb"
import type { StewardOverviewApiResponse, StewardOverview, SuspiciousSeller } from "@/lib/types"
import { DynamoStewardAnalyticsItem } from "@/lib/dynamodb-schemas"

export async function GET(): Promise<NextResponse<StewardOverviewApiResponse>> {
  try {
    const dynamoClient = getDynamoClient()

    const command = new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        PK: "STEWARD_ANALYTICS#OVERVIEW",
        SK: "STEWARD_ANALYTICS#OVERVIEW",
      },
    })

    const result = await dynamoClient.send(command)

    if (!result.Item) {
      return NextResponse.json({ error: "Steward analytics not found" }, { status: 404 })
    }

    const item = result.Item as DynamoStewardAnalyticsItem

    // Transform DynamoDB item to frontend format
    const stewardOverview: StewardOverview = {
      kpis: {
        totalFlagsActive: item.KPIs.TotalFlagsActive,
        criticalRisks: item.KPIs.CriticalRisks,
        avgPlatformAuraScore: item.KPIs.AvgPlatformAuraScore,
        suspiciousListings_24h: item.KPIs.SuspiciousListings24h,
        totalSellers: item.KPIs.TotalSellers,
        activeSellers_30d: item.KPIs.ActiveSellers30d,
        totalProducts: item.KPIs.TotalProducts,
        totalOrders_30d: item.KPIs.TotalOrders30d,
        platformRevenue_30d: item.KPIs.PlatformRevenue30d,
        customerSatisfaction: item.KPIs.CustomerSatisfaction,
        aiBlockedSpam_30d: item.KPIs.AIBlockedSpam30d,
        aiImprovedListings_30d: item.KPIs.AIImprovedListings30d,
        trustScoreImprovement_30d: item.KPIs.TrustScoreImprovement30d,
      },
      categoryAnalytics: Object.entries(item.CategoryAnalytics).reduce((acc, [key, value]) => {
        acc[key] = {
          totalSellers: value.TotalSellers,
          avgAuraScore: value.AvgAuraScore,
          salesGrowth_30d: value.SalesGrowth30d,
          scamReports: value.ScamReports,
          userVisits_30d: value.UserVisits30d,
          profitMargin: value.ProfitMargin,
        }
        return acc
      }, {} as StewardOverview["categoryAnalytics"]),
      trendingData: {
        seasonal: [],
        aiPerformance: {
          spamDetection: {
            reviews: 8945,
            sellers: 234,
            products: 1567,
            accuracy: 94.2,
          },
          trustImprovement: {
            sellersHelped: 5678,
            listingsImproved: 12345,
            userTrustIncrease: 8.3,
            connectionsMade: 23456,
          },
        },
      },
      suspiciousSellersByCategory: Object.entries(item.SuspiciousSellersByCategory).reduce(
        (acc, [key, value]) => {
          acc[key] = value.map((seller) => ({
            sellerId: seller.SellerId,
            sellerName: seller.SellerName,
            threatScore: seller.ThreatScore,
            reason: seller.Reason,
            category: seller.Category,
            flaggedDate: seller.FlaggedDate,
          } as SuspiciousSeller))
          return acc
        },
        {} as StewardOverview["suspiciousSellersByCategory"],
      ),
      salesTrends: item.SalesTrends.map((trend) => ({
        month: trend.Month,
        sales: trend.Sales,
        orders: trend.Orders,
      } as StewardOverview["salesTrends"][number])),
      trustMetrics: item.TrustMetrics.map((metric) => ({
        category: metric.Category,
        trustScore: metric.TrustScore,
        improvement: metric.Improvement,
      } as StewardOverview["trustMetrics"][number])),
    }

    return NextResponse.json({ data: stewardOverview })
  } catch (error) {
    console.error("Error fetching steward overview:", error)
    return NextResponse.json({ error: "Failed to fetch steward overview" }, { status: 500 })
  }
}
