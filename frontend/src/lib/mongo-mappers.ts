import type { CustomerReview, Product, ProductDetail, SellerDetailProfile } from "./types"
import type { MongoProduct, MongoSeller } from "./mongo-models"

export function mongoProductToProduct(item: MongoProduct): Product {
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
    category: item.Category,
  }
}

export function mongoProductToProductDetail(item: MongoProduct): ProductDetail {
  return {
    id: item.ProductId,
    productTitle: item.ProductTitle,
    brand: item.Brand,
    sellerId: item.SellerId,
    sellerName: item.SellerName,
    category: item.Category,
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
        customerSatisfactionScore:
          item.AuraTrustLedger.PillarScores.CustomerSatisfactionScore,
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

export function mongoSellerToSellerDetail(
  item: MongoSeller,
  recentReviews: CustomerReview[] = [],
): SellerDetailProfile {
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
    recentReviews,
    trustFactors: {
      authenticProducts: item.TrustFactors.AuthenticProducts,
      fastShipping: item.TrustFactors.FastShipping,
      goodCommunication: item.TrustFactors.GoodCommunication,
      accurateDescription: item.TrustFactors.AccurateDescription,
      packaging: item.TrustFactors.Packaging,
    },
  }
}
