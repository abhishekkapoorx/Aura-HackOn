
import type {
  Product,
  ProductDetail,
  SellerDetailProfile,
  CustomerReview,
  StewardOverview,
  StewardKPIs,
  CategoryAnalytics,
  SuspiciousSeller,
  TrendingData,
} from "./types"

// --- Base DynamoDB Interfaces ---
export interface DynamoDBBaseItem {
  PK: string
  SK: string
  GSI1PK?: string
  GSI1SK?: string
  EntityType: string
  CreatedAt: string
  UpdatedAt: string
}

// --- DynamoDB Entity Schemas (PascalCase) ---

export interface DynamoProductItem extends DynamoDBBaseItem {
  ProductId: string
  ProductTitle: string
  Brand: string
  SellerId: string
  SellerName: string
  Category: string // Category is stored
  MainImageUrl: string
  AdditionalImages: string[]
  Price: { Amount: number; Currency: string }
  Rating: number
  ReviewCount: number
  InStock: boolean
  CurrentAuraScore: number
  CurrentAggregateScore: number
  BulletPoints: string[]
  DescriptionHtml: string
  AuraTrustLedger: {
    PillarScores: { [key: string]: number }
    DiagnosticFactors: { [key: string]: number }
  }
}

export interface DynamoSellerItem extends DynamoDBBaseItem {
  SellerId: string
  Email: string
  HashedPassword: string
  SellerDisplayName: string
  BusinessName: string
  JoinDate: string
  Location: string
  Description: string
  Logo: string
  CoverImage: string
  Stats: { [key: string]: number | string }
  AuraScore: number
  Certifications: string[]
  Policies: { [key: string]: string }
  TrustFactors: { [key: string]: number }
  AccountStatus: "Active" | "Suspended" | "Pending"
  SellerStartDate: string
}

// Added DynamoTrendingData to sync with frontend type
export interface DynamoTrendingData {
  Seasonal: Array<{
    Season: string;
    Category: string;
    Growth: number;
    Products: number;
  }>;
  AIPerformance: {
    SpamDetection: { [key: string]: number };
    TrustImprovement: { [key: string]: number };
  };
}

export interface DynamoStewardAnalyticsItem extends DynamoDBBaseItem {
  AnalyticsId: string
  AnalyticsType: "OVERVIEW"
  KPIs: { [key: string]: number }
  CategoryAnalytics: { [category: string]: { [key: string]: number } }
  SuspiciousSellersByCategory: { [category: string]: Array<{ [key: string]: string | number }> }
  SalesTrends: Array<{ [key: string]: string | number }>
  TrustMetrics: Array<{ [key: string]: string | number }>
  TrendingData: DynamoTrendingData // Added to sync with frontend
}


// --- TRANSFORMATION FUNCTIONS (Mappers) ---
// Use these in your API handlers to convert DynamoDB items to frontend types.

export function dynamoProductToProduct(item: DynamoProductItem): Product {
  return {
    id: item.ProductId,
    productTitle: item.ProductTitle,
    mainImageUrl: item.MainImageUrl,
    price: {
      amount: item.Price.Amount,
      currency: item.Price.Currency,
    },
    rating: item.Rating,
    reviewCount: item.ReviewCount,
    currentAuraScore: item.CurrentAuraScore,
    sellerId: item.SellerId,
    sellerName: item.SellerName,
    category: item.Category, // CORRECTLY MAPPED
  }
}

export function dynamoProductToProductDetail(item: DynamoProductItem): ProductDetail {
  return {
    id: item.ProductId,
    productTitle: item.ProductTitle,
    brand: item.Brand,
    sellerId: item.SellerId,
    sellerName: item.SellerName,
    category: item.Category, // CORRECTLY MAPPED
    mainImageUrl: item.MainImageUrl,
    additionalImages: item.AdditionalImages,
    price: {
      amount: item.Price.Amount,
      currency: item.Price.Currency,
    },
    rating: item.Rating,
    reviewCount: item.ReviewCount,
    inStock: item.InStock,
    currentAuraScore: item.CurrentAuraScore,
    currentAggregateScore: item.CurrentAggregateScore,
    bullet_points: item.BulletPoints,
    description_html: item.DescriptionHtml,
    aura_trust_ledger: {
      pillarScores: {
        authenticityScore: item.AuraTrustLedger.PillarScores.AuthenticityScore,
        qualityScore: item.AuraTrustLedger.PillarScores.QualityScore,
        complianceScore: item.AuraTrustLedger.PillarScores.ComplianceScore,
        customerSatisfactionScore: item.AuraTrustLedger.PillarScores.CustomerSatisfactionScore,
      },
      diagnosticFactors: {
        listingCompleteness: item.AuraTrustLedger.DiagnosticFactors.ListingCompleteness,
        imageQuality: item.AuraTrustLedger.DiagnosticFactors.ImageQuality,
        reviewAuthenticity: item.AuraTrustLedger.DiagnosticFactors.ReviewAuthenticity,
        sellerReputation: item.AuraTrustLedger.DiagnosticFactors.SellerReputation,
        returnRate: item.AuraTrustLedger.DiagnosticFactors.ReturnRate,
      },
    },
  }
}

export function dynamoSellerToSellerDetail(item: DynamoSellerItem, recentReviews: CustomerReview[] = []): SellerDetailProfile {
  // Note: `recentReviews` are passed in separately, as they are likely stored
  // as different items in DynamoDB and need to be fetched with a separate query.
  return {
    id: item.SellerId,
    sellerDisplayName: item.SellerDisplayName,
    businessName: item.BusinessName,
    joinDate: item.JoinDate,
    location: item.Location,
    description: item.Description,
    logo: item.Logo,
    coverImage: item.CoverImage,
    stats: {
      totalProducts: item.Stats.TotalProducts as number,
      totalSales: item.Stats.TotalSales as number,
      positiveRating: item.Stats.PositiveRating as number,
      responseTime: item.Stats.ResponseTime as string,
      shippingTime: item.Stats.ShippingTime as string,
      returnRate: item.Stats.ReturnRate as number,
    },
    auraScore: item.AuraScore,
    certifications: item.Certifications,
    policies: {
      returns: item.Policies.Returns,
      shipping: item.Policies.Shipping,
      warranty: item.Policies.Warranty,
    },
    recentReviews: recentReviews, // CORRECTLY MAPPED from parameter
    trustFactors: {
      authenticProducts: item.TrustFactors.AuthenticProducts,
      fastShipping: item.TrustFactors.FastShipping,
      goodCommunication: item.TrustFactors.GoodCommunication,
      accurateDescription: item.TrustFactors.AccurateDescription,
      packaging: item.TrustFactors.Packaging,
    },
  }
}

// --- NEW MAPPERS for Steward Analytics ---

function dynamoKpisToStewardKpis(kpis: { [key: string]: number }): StewardKPIs {
  return {
    totalFlagsActive: kpis.TotalFlagsActive,
    criticalRisks: kpis.CriticalRisks,
    avgPlatformAuraScore: kpis.AvgPlatformAuraScore,
    suspiciousListings_24h: kpis.SuspiciousListings24h,
    totalSellers: kpis.TotalSellers,
    activeSellers_30d: kpis.ActiveSellers30d,
    totalProducts: kpis.TotalProducts,
    totalOrders_30d: kpis.TotalOrders30d,
    platformRevenue_30d: kpis.PlatformRevenue30d,
    customerSatisfaction: kpis.CustomerSatisfaction,
    aiBlockedSpam_30d: kpis.AIBlockedSpam30d,
    aiImprovedListings_30d: kpis.AIImprovedListings30d,
    trustScoreImprovement_30d: kpis.TrustScoreImprovement30d,
  };
}

function dynamoCategoryAnalyticsToCategoryAnalytics(data: { [category: string]: { [key: string]: number } }): { [category: string]: CategoryAnalytics } {
    const result: { [category: string]: CategoryAnalytics } = {};
    for(const category in data) {
        const item = data[category];
        result[category] = {
            totalSellers: item.TotalSellers,
            avgAuraScore: item.AvgAuraScore,
            salesGrowth_30d: item.SalesGrowth30d,
            scamReports: item.ScamReports,
            userVisits_30d: item.UserVisits30d,
            profitMargin: item.ProfitMargin
        }
    }
    return result;
}

function dynamoSuspiciousSellersToSuspiciousSellers(data: { [category: string]: Array<{ [key: string]: string | number }> }): { [category: string]: SuspiciousSeller[] } {
    const result: { [category: string]: SuspiciousSeller[] } = {};
    for (const category in data) {
        result[category] = data[category].map(seller => ({
            sellerId: seller.SellerId as string,
            sellerName: seller.SellerName as string,
            threatScore: seller.ThreatScore as number,
            reason: seller.Reason as string,
            category: seller.Category as string,
            flaggedDate: seller.FlaggedDate as string,
        }));
    }
    return result;
}

function dynamoTrendingToTrendingData(data: DynamoTrendingData): TrendingData {
    return {
        seasonal: data.Seasonal.map(s => ({
            season: s.Season,
            category: s.Category,
            growth: s.Growth,
            products: s.Products,
        })),
        aiPerformance: {
            spamDetection: {
                reviews: data.AIPerformance.SpamDetection.Reviews,
                sellers: data.AIPerformance.SpamDetection.Sellers,
                products: data.AIPerformance.SpamDetection.Products,
                accuracy: data.AIPerformance.SpamDetection.Accuracy,
            },
            trustImprovement: {
                sellersHelped: data.AIPerformance.TrustImprovement.SellersHelped,
                listingsImproved: data.AIPerformance.TrustImprovement.ListingsImproved,
                userTrustIncrease: data.AIPerformance.TrustImprovement.UserTrustIncrease,
                connectionsMade: data.AIPerformance.TrustImprovement.ConnectionsMade,
            }
        }
    }
}


export function dynamoAnalyticsToStewardOverview(item: DynamoStewardAnalyticsItem): StewardOverview {
  return {
    kpis: dynamoKpisToStewardKpis(item.KPIs),
    categoryAnalytics: dynamoCategoryAnalyticsToCategoryAnalytics(item.CategoryAnalytics),
    suspiciousSellersByCategory: dynamoSuspiciousSellersToSuspiciousSellers(item.SuspiciousSellersByCategory),
    salesTrends: item.SalesTrends.map(trend => ({
        month: trend.Month as string,
        sales: trend.Sales as number,
        orders: trend.Orders as number,
    })),
    trustMetrics: item.TrustMetrics.map(metric => ({
        category: metric.Category as string,
        trustScore: metric.TrustScore as number,
        improvement: metric.Improvement as number,
    })),
    trendingData: dynamoTrendingToTrendingData(item.TrendingData)
  }
}