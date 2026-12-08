import mongoose, { Schema } from "mongoose"

export interface MongoProduct {
  _id: string
  PK?: string
  SK?: string
  EntityType?: string
  CreatedAt?: string
  UpdatedAt?: string
  ProductId: string
  ProductTitle: string
  Brand: string
  SellerId: string
  SellerName: string
  Category: string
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
    PillarScores: Record<string, number>
    DiagnosticFactors: Record<string, number>
  }
}

export interface MongoSeller {
  _id: string
  PK?: string
  SK?: string
  EntityType?: string
  CreatedAt?: string
  UpdatedAt?: string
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
  Stats: Record<string, number | string>
  AuraScore: number
  Certifications: string[]
  Policies: Record<string, string>
  TrustFactors: Record<string, number>
  AccountStatus: "Active" | "Suspended" | "Pending"
  SellerStartDate: string
}

export interface MongoStewardAnalytics {
  _id: string
  PK?: string
  SK?: string
  EntityType?: string
  CreatedAt?: string
  UpdatedAt?: string
  AnalyticsId: string
  AnalyticsType: "OVERVIEW"
  KPIs: Record<string, number>
  CategoryAnalytics: Record<string, Record<string, number>>
  SuspiciousSellersByCategory: Record<string, Array<Record<string, string | number>>>
  SalesTrends: Array<Record<string, string | number>>
  TrustMetrics: Array<Record<string, string | number>>
  TrendingData: {
    Seasonal: Array<{ Season: string; Category: string; Growth: number; Products: number }>
    AIPerformance: {
      SpamDetection: Record<string, number>
      TrustImprovement: Record<string, number>
    }
  }
}

export interface MongoSellerAuraScore {
  _id: string
  PK?: string
  SK?: string
  EntityType?: string
  SellerId?: string
  [key: string]: unknown
}

const looseOptions = {
  strict: false,
  versionKey: false as const,
  minimize: false,
}

const productSchema = new Schema<MongoProduct>(
  {
    _id: { type: String, required: true },
    ProductId: { type: String, required: true },
    ProductTitle: { type: String, required: true },
    Brand: { type: String, default: "" },
    SellerId: { type: String, required: true },
    SellerName: { type: String, default: "" },
    Category: { type: String, required: true },
    MainImageUrl: { type: String, default: "" },
    AdditionalImages: { type: [String], default: [] },
    Price: {
      Amount: { type: Number, required: true },
      Currency: { type: String, required: true },
    },
    Rating: { type: Number, default: 0 },
    ReviewCount: { type: Number, default: 0 },
    InStock: { type: Boolean, default: true },
    CurrentAuraScore: { type: Number, default: 0 },
    CurrentAggregateScore: { type: Number, default: 0 },
    BulletPoints: { type: [String], default: [] },
    DescriptionHtml: { type: String, default: "" },
    AuraTrustLedger: {
      PillarScores: { type: Schema.Types.Mixed, default: {} },
      DiagnosticFactors: { type: Schema.Types.Mixed, default: {} },
    },
  },
  { ...looseOptions, collection: "products" },
)
productSchema.index({ ProductId: 1 }, { unique: true })
productSchema.index({ SellerId: 1 })
productSchema.index({ Category: 1, CurrentAuraScore: -1 })
productSchema.index({ "Price.Amount": 1 })

const sellerSchema = new Schema<MongoSeller>(
  {
    _id: { type: String, required: true },
    SellerId: { type: String, required: true },
    Email: { type: String, required: true, select: false },
    HashedPassword: { type: String, required: true, select: false },
    SellerDisplayName: { type: String, required: true },
    BusinessName: { type: String, default: "" },
    JoinDate: { type: String, default: "" },
    Location: { type: String, default: "" },
    Description: { type: String, default: "" },
    Logo: { type: String, default: "" },
    CoverImage: { type: String, default: "" },
    Stats: { type: Schema.Types.Mixed, default: {} },
    AuraScore: { type: Number, default: 0 },
    Certifications: { type: [String], default: [] },
    Policies: { type: Schema.Types.Mixed, default: {} },
    TrustFactors: { type: Schema.Types.Mixed, default: {} },
    AccountStatus: { type: String, enum: ["Active", "Suspended", "Pending"], default: "Pending" },
    SellerStartDate: { type: String, default: "" },
  },
  { ...looseOptions, collection: "sellers" },
)
sellerSchema.index({ SellerId: 1 }, { unique: true })
sellerSchema.index({ Email: 1 }, { unique: true })

const analyticsSchema = new Schema<MongoStewardAnalytics>(
  {
    _id: { type: String, required: true },
    AnalyticsId: { type: String, required: true },
    AnalyticsType: { type: String, enum: ["OVERVIEW"], required: true },
    KPIs: { type: Schema.Types.Mixed, required: true },
    CategoryAnalytics: { type: Schema.Types.Mixed, default: {} },
    SuspiciousSellersByCategory: { type: Schema.Types.Mixed, default: {} },
    SalesTrends: { type: Schema.Types.Mixed, default: [] },
    TrustMetrics: { type: Schema.Types.Mixed, default: [] },
    TrendingData: { type: Schema.Types.Mixed, default: {} },
  },
  { ...looseOptions, collection: "steward_analytics" },
)
analyticsSchema.index({ AnalyticsId: 1 }, { unique: true })

const sellerAuraScoreSchema = new Schema<MongoSellerAuraScore>(
  {
    _id: { type: String, required: true },
    SellerId: { type: String, required: true },
    EntityType: { type: String, default: "SELLER_AURA" },
  },
  { ...looseOptions, collection: "seller_aura_scores" },
)
sellerAuraScoreSchema.index({ SellerId: 1 })

export const ProductModel =
  mongoose.models.Product ?? mongoose.model<MongoProduct>("Product", productSchema)
export const SellerModel =
  mongoose.models.Seller ?? mongoose.model<MongoSeller>("Seller", sellerSchema)
export const AnalyticsModel =
  mongoose.models.StewardAnalytics ??
  mongoose.model<MongoStewardAnalytics>("StewardAnalytics", analyticsSchema)
export const SellerAuraScoreModel =
  mongoose.models.SellerAuraScore ??
  mongoose.model<MongoSellerAuraScore>("SellerAuraScore", sellerAuraScoreSchema)
