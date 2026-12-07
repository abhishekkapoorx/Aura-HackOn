// Test utility functions
import type {
  Product,
  ProductDetail,
  SellerDetailProfile,
  CustomerReview,
} from "@/lib/types"
import { jest } from "@jest/globals"

// --- Mock Data Factories ---

export const createMockCustomerReview = (overrides: Partial<CustomerReview> = {}): CustomerReview => ({
  id: `REVIEW#${Math.random().toString(36).substring(2, 11)}`,
  customerName: "John Doe",
  rating: 5,
  comment: "Excellent product, highly recommended!",
  date: new Date().toISOString(),
  verified: true,
  ...overrides,
})

export const createMockProduct = (overrides: Partial<Product> = {}): Product => ({
  id: "B08TEST123",
  productTitle: "Test Product",
  mainImageUrl: "/test-image.jpg",
  price: {
    amount: 29.99,
    currency: "USD",
  },
  rating: 4.5,
  reviewCount: 100,
  currentAuraScore: 85,
  sellerId: "SELL#TEST123",
  sellerName: "Test Seller",
  category: "Electronics",
  ...overrides,
})

export const createMockProductDetail = (overrides: Partial<ProductDetail> = {}): ProductDetail => ({
  ...createMockProduct(),
  brand: "Test Brand",
  additionalImages: ["/test-image-2.jpg", "/test-image-3.jpg"],
  inStock: true,
  currentAggregateScore: 85,
  bullet_points: ["Feature 1", "Feature 2", "Feature 3"],
  description_html: "<p>Test product description</p>",
  aura_trust_ledger: {
    pillarScores: {
      authenticityScore: 90,
      qualityScore: 85,
      complianceScore: 80,
      customerSatisfactionScore: 88,
    },
    diagnosticFactors: {
      listingCompleteness: 95,
      imageQuality: 90,
      reviewAuthenticity: 85,
      sellerReputation: 92,
      returnRate: 5, // Represented as a percentage score or a low number
    },
  },
  ...overrides,
})

// Updated to match the SellerDetailProfile interface from types.ts
export const createMockSellerDetailProfile = (overrides: Partial<SellerDetailProfile> = {}): SellerDetailProfile => ({
  id: "SELL#TEST123",
  sellerDisplayName: "Test Seller",
  businessName: "Test Seller Inc.",
  joinDate: "2022-01-15T12:00:00Z",
  location: "San Francisco, CA",
  description: "A trusted seller of high-quality electronics.",
  logo: "/seller-logo.png",
  coverImage: "/seller-cover.png",
  auraScore: 88,
  stats: {
    totalProducts: 50,
    totalSales: 150000,
    positiveRating: 98,
    responseTime: "2 hours",
    shippingTime: "1-2 days",
    returnRate: 2.5,
  },
  trustFactors: {
    authenticProducts: 99,
    fastShipping: 97,
    goodCommunication: 95,
    accurateDescription: 98,
    packaging: 96,
  },
  policies: {
    returns: "30-day free returns",
    shipping: "Ships within 24 hours",
    warranty: "1-year standard warranty",
  },
  certifications: ["ISO 9001", "Fair Trade Certified"],
  recentReviews: [createMockCustomerReview()],
  ...overrides,
})


// --- API Mocking Utilities ---

// Mocks a successful API response with the { data: ... } wrapper
export const mockApiResponse = <T>(data: T, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => ({ data }),
  text: async () => JSON.stringify({ data }),
})

// Mocks a failed API response with the { error: ... } wrapper
export const mockApiError = (message: string, status = 500) => ({
  ok: false,
  status,
  json: async () => ({ error: message }),
  text: async () => JSON.stringify({ error: message }),
})

export const mockFetch = (response: never) => {
  global.fetch = jest.fn().mockResolvedValue(response) as jest.MockedFunction<typeof fetch>
}

export const mockFetchError = (error: never) => {
  global.fetch = jest.fn().mockRejectedValue(error) as jest.MockedFunction<typeof fetch>
}


// --- General Test Helpers ---

export const waitFor = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// AURA Score validation helper
export const isValidAuraScore = (score: number): boolean => {
  return typeof score === 'number' &&
         !isNaN(score) &&
         isFinite(score) &&
         score >= 0 &&
         score <= 100
}


// --- Test Data Generators ---

export const generateRandomProducts = (count: number): Product[] => {
  return Array.from({ length: count }, (_, i) => createMockProduct({
    id: `B08TEST${i.toString().padStart(3, '0')}`,
    productTitle: `Test Product ${i + 1}`,
    currentAuraScore: Math.floor(Math.random() * 60) + 40, // Score between 40-100
    price: {
      amount: Math.round((Math.random() * 200 + 10) * 100) / 100, // Price between 10-210
      currency: 'USD',
    },
  }))
}

// Updated to generate SellerDetailProfile objects
export const generateRandomSellerProfiles = (count: number): SellerDetailProfile[] => {
  return Array.from({ length: count }, (_, i) => createMockSellerDetailProfile({
    id: `SELL#TEST${i.toString().padStart(3, '0')}`,
    sellerDisplayName: `Test Seller ${i + 1}`,
    auraScore: Math.floor(Math.random() * 60) + 40,
  }))
}


// --- Performance Testing Helpers ---

export const measureExecutionTime = async <T>(fn: () => Promise<T>): Promise<{ result: T; duration: number }> => {
  const start = performance.now()
  const result = await fn()
  const end = performance.now()
  const duration = end - start
  return { result, duration }
}

export const runConcurrentTests = async <T>(
  testFn: () => Promise<T>,
  concurrency: number
): Promise<T[]> => {
  const promises = Array.from({ length: concurrency }, () => testFn())
  return Promise.all(promises)
}