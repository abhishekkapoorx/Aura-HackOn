import { mongoProductToProduct, mongoProductToProductDetail } from "@/lib/mongo-mappers"
import type { MongoProduct } from "@/lib/mongo-models"

const product: MongoProduct = {
  _id: "PRODUCT#A1#PRODUCT#A1",
  ProductId: "A1",
  ProductTitle: "Sample product",
  Brand: "Sample brand",
  SellerId: "SELL#1",
  SellerName: "Sample seller",
  Category: "Home",
  MainImageUrl: "/sample.jpg",
  AdditionalImages: ["/sample-2.jpg"],
  Price: { Amount: 19.99, Currency: "USD" },
  Rating: 4.5,
  ReviewCount: 12,
  InStock: true,
  CurrentAuraScore: 90,
  CurrentAggregateScore: 89,
  BulletPoints: ["First feature"],
  DescriptionHtml: "<p>Sample</p>",
  AuraTrustLedger: {
    PillarScores: {
      AuthenticityScore: 90,
      QualityScore: 91,
      ComplianceScore: 92,
      CustomerSatisfactionScore: 93,
    },
    DiagnosticFactors: {
      ListingCompleteness: 94,
      ImageQuality: 95,
      ReviewAuthenticity: 96,
      SellerReputation: 97,
      ReturnRate: 4,
    },
  },
}

describe("MongoDB document mappings", () => {
  it("preserves the API product shape when mapping MongoDB documents", () => {
    expect(mongoProductToProduct(product)).toEqual({
      id: "A1",
      productTitle: "Sample product",
      mainImageUrl: "/sample.jpg",
      price: { amount: 19.99, currency: "USD" },
      rating: 4.5,
      reviewCount: 12,
      currentAuraScore: 90,
      sellerId: "SELL#1",
      sellerName: "Sample seller",
      category: "Home",
    })

    expect(mongoProductToProductDetail(product)).toMatchObject({
      id: "A1",
      currentAggregateScore: 89,
      aura_trust_ledger: {
        pillarScores: { authenticityScore: 90, qualityScore: 91 },
        diagnosticFactors: { listingCompleteness: 94, returnRate: 4 },
      },
    })
  })
})
