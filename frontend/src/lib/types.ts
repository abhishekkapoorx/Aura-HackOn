// --- Core UI and Component Types ---
export type MenuBarItem = {
  name: string;
  link: string;
  icon?: string;
  external?: boolean;
};

// --- API Response Wrapper ---
// A generic wrapper for all API responses.
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// --- Product Types ---
export interface Product {
  id: string;
  productTitle: string;
  mainImageUrl: string;
  price: {
    amount: number;
    currency: string;
  };
  rating: number;
  reviewCount: number;
  currentAuraScore: number;
  category?: string;
  sellerId?: string;
  sellerName?: string;
}

export interface ProductDetail extends Product {
  brand: string;
  additionalImages: string[];
  inStock: boolean;
  currentAggregateScore: number;
  bullet_points: string[];
  description_html: string;
  aura_trust_ledger: {
    pillarScores: {
      authenticityScore: number;
      qualityScore: number;
      complianceScore: number;
      customerSatisfactionScore: number;
    };
    diagnosticFactors: {
      listingCompleteness: number;
      imageQuality: number;
      reviewAuthenticity: number;
      sellerReputation: number;
      returnRate: number;
    };
  };
}

// --- Seller Types ---
export type Seller = {
  id: string;
  sellerDisplayName: string;
  email: string;
  auraScore: number;
  stats: {
    totalProducts: number;
    totalSales: number;
    positiveRating: number;
    responseTime: string;
    shippingTime: string;
    returnRate: number;
  };
  trustFactors?: {
    authenticProducts?: number;
    fastShipping?: number;
    goodCommunication?: number;
    accurateDescription?: number;
    packaging?: number;
  };
};

export interface SellerProfile {
  id: string;
  sellerDisplayName: string;
  accountStatus: string;
  sellerStartDate: string;
}

export interface SellerKPIs {
  totalSales_30d: number;
  avgAuraScore: number;
  positiveFeedback_90d: number;
  totalProducts: number;
  ordersThisMonth: number;
  conversionRate: number;
  avgOrderValue: number;
  customerRetention: number;
}

export interface SellerProduct {
  productId: string;
  productTitle: string;
  productAuraScore: number;
  sales_30d: number;
  revenue_30d: number;
  recommendations: string[];
}

export interface RecentOrder {
  id: string;
  product: string;
  amount: number;
  status: string;
  date: string;
}

export interface SellerDashboard {
  sellerProfile: SellerProfile;
  kpis: SellerKPIs;
  products: SellerProduct[];
  salesData: SalesData[]; // Re-uses SalesData from Steward types
  recentOrders: RecentOrder[];
}

export interface SellerDetailProfile {
  id: string;
  sellerDisplayName: string;
  businessName: string;
  joinDate: string;
  location: string;
  description: string;
  logo: string;
  coverImage: string;
  stats: {
    totalProducts: number;
    totalSales: number;
    positiveRating: number;
    responseTime: string;
    shippingTime: string;
    returnRate: number;
  };
  auraScore: number;
  certifications: string[];
  policies: {
    returns: string;
    shipping: string;
    warranty: string;
  };
  recentReviews: CustomerReview[];
  trustFactors: {
    authenticProducts: number;
    fastShipping: number;
    goodCommunication: number;
    accurateDescription: number;
    packaging: number;
  };
}

export interface CustomerReview {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

// --- Steward & Analytics Types ---
export interface SalesData {
  month: string;
  sales: number;
  orders: number;
}

export interface TrustMetrics {
  category: string;
  trustScore: number;
  improvement: number;
}

export interface StewardKPIs {
  totalFlagsActive: number;
  criticalRisks: number;
  avgPlatformAuraScore: number;
  suspiciousListings_24h: number;
  totalSellers: number;
  activeSellers_30d: number;
  totalProducts: number;
  totalOrders_30d: number;
  platformRevenue_30d: number;
  customerSatisfaction: number;
  aiBlockedSpam_30d: number;
  aiImprovedListings_30d: number;
  trustScoreImprovement_30d: number;
}

export interface CategoryAnalytics {
  totalSellers: number;
  avgAuraScore: number;
  salesGrowth_30d: number;
  scamReports: number;
  userVisits_30d: number;
  profitMargin: number;
}

export interface SuspiciousSeller {
  sellerId: string;
  sellerName: string;
  threatScore: number;
  reason: string;
  category: string;
  flaggedDate: string;
}

export interface TrendingData {
  seasonal: Array<{
    season: string;
    category: string;
    growth: number;
    products: number;
  }>;
  aiPerformance: {
    spamDetection: {
      reviews: number;
      sellers: number;
      products: number;
      accuracy: number;
    };
    trustImprovement: {
      sellersHelped: number;
      listingsImproved: number;
      userTrustIncrease: number;
      connectionsMade: number;
    };
  };
}

export interface StewardOverview {
  kpis: StewardKPIs;
  categoryAnalytics: {
    [category: string]: CategoryAnalytics;
  };
  trendingData: TrendingData;
  suspiciousSellersByCategory: {
    [category: string]: SuspiciousSeller[];
  };
  salesTrends: SalesData[];
  trustMetrics: TrustMetrics[];
}

export type ProductsApiResponse = ApiResponse<Product[]>;
export type ProductDetailApiResponse = ApiResponse<ProductDetail>;
export type StewardOverviewApiResponse = ApiResponse<StewardOverview>;
export type SellerDashboardApiResponse = ApiResponse<SellerDashboard>;
export type SellerDetailApiResponse = ApiResponse<SellerDetailProfile>;