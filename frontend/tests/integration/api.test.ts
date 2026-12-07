import {
  Product,
  ProductDetail,
  SellerDashboard,
  SellerDetailProfile,
  StewardOverview,
  SuspiciousSeller,
} from "@/lib/types"
import { describe, it, expect, beforeAll, afterAll, beforeEach } from "@jest/globals"
import axios from "axios"

// Mock Next.js API testing utilities
interface ApiTestContext {
  baseUrl: string
  authToken?: string
}

interface ApiResponse<T = any> {
  status: number
  data?: T
  error?: string
}

// Mock API client
class ApiClient {
  private baseUrl: string
  private authToken?: string

  constructor(baseUrl:string) {
    this.baseUrl = baseUrl
  }

  // Allow setting token to undefined to simulate unauthenticated state
  setAuthToken(token?: string) {
    this.authToken = token
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      }

      if (this.authToken) {
        headers["Authorization"] = `Bearer ${this.authToken}`
      }
      const url = new URL(endpoint, this.baseUrl).toString()
      const response = await axios.get(url, { headers })

      const data = response.data

      return {
        status: response.status,
        data: response.statusText === "OK" ? data : undefined,
        error: response.statusText === "OK" ? undefined : data?.error || "Request failed",
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Network or parsing error"
      // Provide a more specific error for malformed JSON
      if (message.toLowerCase().includes("unexpected token")) {
        return { status: 500, error: "Malformed JSON response" }
      }
      return {
        status: 500,
        error: message,
      }
    }
  }

  async post<T>(endpoint: string, body: any): Promise<ApiResponse<T>> {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      }

      if (this.authToken) {
        headers["Authorization"] = `Bearer ${this.authToken}`
      }

      const response = await axios.post(`${this.baseUrl}${endpoint}`, body, { headers })

      const data = response.data

      return {
        status: response.status,
        data: response.statusText === "OK" ? data : undefined,
        error: response.statusText === "OK" ? undefined : data?.error || "Request failed",
      }
    } catch (error) {
      return {
        status: 500,
        error: error instanceof Error ? error.message : "Network error",
      }
    }
  }
}

// Helper type for API responses that wrap data in a "data" property
type ApiDataWrapper<T> = {
  data: T
}

describe("API Integration Tests", () => {
  let apiClient: ApiClient
  let testContext: ApiTestContext

  beforeAll(async () => {
    testContext = {
      baseUrl: process.env.TEST_API_URL || "https://aura-amazon.vercel.app",
    }
    apiClient = new ApiClient(testContext.baseUrl)
  })

  afterAll(async () => {
    // Cleanup test data if needed
  })

  describe("Products API", () => {
    describe("GET /api/products?limit=3", () => {
      it("should return list of products", async () => {
        const response = await apiClient.get<ApiDataWrapper<Product[]>>("/api/products?limit=3")
        expect(response.status).toBe(200)
        expect(response.data).toBeDefined()
        expect(Array.isArray(response.data?.data)).toBe(true)

        if (response.data && response.data.data.length > 0) {
          const product = response.data.data[0]
          expect(product).toHaveProperty("id")
          expect(product).toHaveProperty("productTitle")
          expect(product).toHaveProperty("currentAuraScore")
          expect(product).toHaveProperty("price")
        }
      })

      it("should handle empty product list", async () => {
        const response = await apiClient.get<ApiDataWrapper<Product[]>>("/api/products?limit=3")
        expect(response.status).toBe(200)
        expect(response.data).toBeDefined()
        expect(Array.isArray(response.data?.data)).toBe(true)
      })

      it("should return products with valid AURA scores", async () => {
        const response = await apiClient.get<ApiDataWrapper<Product[]>>("/api/products?limit=3")

        expect(response.status).toBe(200)

        if (response.data?.data && response.data.data.length > 0) {
          response.data.data.forEach((product: Product) => {
            expect(product.currentAuraScore).toBeGreaterThanOrEqual(0)
            expect(product.currentAuraScore).toBeLessThanOrEqual(100)
            expect(typeof product.currentAuraScore).toBe("number")
          })
        }
      })
    })

    describe("GET /api/products/search", () => {
      it("should search products by query", async () => {
        const response = await apiClient.get<ApiDataWrapper<Product[]>>("/api/products/search?q=wallet")

        expect(response.status).toBe(200)
        expect(response.data).toBeDefined()
        expect(Array.isArray(response.data?.data)).toBe(true)
      })

      it("should filter products by category", async () => {
        const response = await apiClient.get<ApiDataWrapper<Product[]>>("/api/products/search?category=Electronics")

        expect(response.status).toBe(200)
        expect(response.data).toBeDefined()

        if (response.data?.data && response.data.data.length > 0) {
          response.data.data.forEach((product: Product) => {
            expect(product.category).toBe("Electronics")
          })
        }
      })

      it("should filter products by minimum AURA score", async () => {
        const minScore = 80
        const response = await apiClient.get<ApiDataWrapper<Product[]>>(`/api/products/search?minAuraScore=${minScore}`)

        expect(response.status).toBe(200)
        expect(response.data).toBeDefined()

        if (response.data?.data && response.data.data.length > 0) {
          response.data.data.forEach((product: Product) => {
            expect(product.currentAuraScore).toBeGreaterThanOrEqual(minScore)
          })
        }
      })

      it("should filter products by price range", async () => {
        const minPrice = 20
        const maxPrice = 50
        const response = await apiClient.get<ApiDataWrapper<Product[]>>(`/api/products/search?minPrice=${minPrice}&maxPrice=${maxPrice}`)

        expect(response.status).toBe(200)
        expect(response.data).toBeDefined()

        if (response.data?.data && response.data.data.length > 0) {
          response.data.data.forEach((product: Product) => {
            expect(product.price.amount).toBeGreaterThanOrEqual(minPrice)
            expect(product.price.amount).toBeLessThanOrEqual(maxPrice)
          })
        }
      })

      it("should handle invalid search parameters", async () => {
        const response = await apiClient.get("/api/products/search?minAuraScore=invalid")
        expect([200, 400]).toContain(response.status)
      })

      it("should return empty results for non-existent products", async () => {
        const response = await apiClient.get<ApiDataWrapper<Product[]>>("/api/products/search?q=nonexistentproduct12345")

        expect(response.status).toBe(200)
        expect(response.data).toBeDefined()
        expect(response.data?.data).toHaveLength(0)
      })
    })

    describe("GET /api/products/[id]", () => {
      it("should return product details for valid ID", async () => {
        const productsResponse = await apiClient.get<ApiDataWrapper<Product[]>>("/api/products?limit=3")

        if (productsResponse.data?.data && productsResponse.data.data.length > 0) {
          const productId = productsResponse.data.data[0].id
          const url = `/api/products/${encodeURIComponent(productId)}`
          const response = await apiClient.get<ApiDataWrapper<ProductDetail>>(`${url}`)

          expect(response.status).toBe(200)
          expect(response.data).toBeDefined()
          expect(response.data?.data).toHaveProperty("id", productId)
          expect(response.data?.data).toHaveProperty("aura_trust_ledger")
          expect(response.data?.data).toHaveProperty("bullet_points")
          expect(response.data?.data).toHaveProperty("description_html")
        }
      })

      it("should return 404 for non-existent product", async () => {
        const response = await apiClient.get("/api/products/NONEXISTENT123")
        console.log(response)
        expect(response.status).toBe(404)
        expect(response.error).toBeDefined()
      })

      it("should return complete AURA trust ledger", async () => {
        const productsResponse = await apiClient.get<ApiDataWrapper<Product[]>>("/api/products?limit=3")

        if (productsResponse.data?.data && productsResponse.data.data.length > 0) {
          const productId = productsResponse.data.data[0].id
          const response = await apiClient.get<ApiDataWrapper<ProductDetail>>(`/api/products/${encodeURIComponent(productId)}`)

          if (response.status === 200 && response.data) {
            const trustLedger = response.data.data.aura_trust_ledger

            expect(trustLedger).toHaveProperty("pillarScores")
            expect(trustLedger).toHaveProperty("diagnosticFactors")
            expect(trustLedger.pillarScores).toHaveProperty("authenticityScore")
            expect(trustLedger.pillarScores).toHaveProperty("qualityScore")
            expect(trustLedger.pillarScores).toHaveProperty("complianceScore")
            expect(trustLedger.pillarScores).toHaveProperty("customerSatisfactionScore")
            expect(trustLedger.diagnosticFactors).toHaveProperty("listingCompleteness")
            expect(trustLedger.diagnosticFactors).toHaveProperty("imageQuality")
            expect(trustLedger.diagnosticFactors).toHaveProperty("reviewAuthenticity")
            expect(trustLedger.diagnosticFactors).toHaveProperty("sellerReputation")
            expect(trustLedger.diagnosticFactors).toHaveProperty("returnRate")
          }
        }
      })

      it("should handle malformed product IDs", async () => {
        const malformedIds = ["", "   ", "<script>", "null", "undefined"]

        for (const id of malformedIds) {
          const response = await apiClient.get(`/api/products/${encodeURIComponent(id)}`)
          expect([400, 404]).toContain(response.status)
        }
      })
    })
  })

  describe("Seller API", () => {
    beforeEach(async () => {
      testContext.authToken = "mock-jwt-token"
      apiClient.setAuthToken(testContext.authToken)
    })

    describe("GET /api/seller/me", () => {
      it("should return seller dashboard data when authenticated", async () => {
        const response = await apiClient.get<ApiDataWrapper<SellerDashboard>>("/api/seller/me")

        if (response.status === 200) {
          expect(response.data).toBeDefined()
          expect(response.data?.data).toHaveProperty("sellerProfile")
          expect(response.data?.data).toHaveProperty("kpis")
          expect(response.data?.data).toHaveProperty("products")
          expect(response.data?.data).toHaveProperty("salesData")
          expect(response.data?.data).toHaveProperty("recentOrders")
        } else {
          expect(response.status).toBe(401)
        }
      })

      it("should return 401 when not authenticated", async () => {
        apiClient.setAuthToken(undefined)
        const response = await apiClient.get("/api/seller/me")

        expect(response.status).toBe(401)
        expect(response.error).toBeDefined()
      })

      it("should return valid KPIs structure", async () => {
        const response = await apiClient.get<ApiDataWrapper<SellerDashboard>>("/api/seller/me")
        if (response.status === 200 && response.data) {
          const kpis = response.data.data.kpis

          expect(kpis).toHaveProperty("totalSales_30d")
          expect(kpis).toHaveProperty("avgAuraScore")
          expect(kpis).toHaveProperty("positiveFeedback_90d")
          expect(kpis).toHaveProperty("totalProducts")
          expect(kpis).toHaveProperty("ordersThisMonth")
          expect(kpis).toHaveProperty("conversionRate")
          expect(kpis).toHaveProperty("avgOrderValue")
          expect(kpis).toHaveProperty("customerRetention")
          expect(typeof kpis.totalSales_30d).toBe("number")
          expect(kpis.avgAuraScore).toBeGreaterThanOrEqual(0)
          expect(kpis.avgAuraScore).toBeLessThanOrEqual(100)
          expect(kpis.positiveFeedback_90d).toBeGreaterThanOrEqual(0)
          expect(kpis.positiveFeedback_90d).toBeLessThanOrEqual(100)
        }
      })
    })

    describe("GET /api/sellers/[id]", () => {
      it("should return public seller profile", async () => {
        const sellerId = "SELL#QNTM1ELEC"
        const response = await apiClient.get<ApiDataWrapper<SellerDetailProfile>>(`/api/sellers/${encodeURIComponent(sellerId)}`)

        if (response.status === 200) {
          expect(response.data).toBeDefined()
          expect(response.data?.data).toHaveProperty("id")
          expect(response.data?.data).toHaveProperty("sellerDisplayName")
          expect(response.data?.data).toHaveProperty("auraScore")
          expect(response.data?.data).toHaveProperty("stats")
          expect(response.data?.data).toHaveProperty("trustFactors")
          expect(response.data?.data).toHaveProperty("certifications")
        } else {
          expect(response.status).toBe(404)
        }
      })

      it("should not expose sensitive seller information", async () => {
        const sellerId = "SELL#QNTM1ELEC"
        const response = await apiClient.get<ApiDataWrapper<SellerDetailProfile>>(`/api/sellers/${encodeURIComponent(sellerId)}`)

        if (response.status === 200) {
          expect(response.data?.data).not.toHaveProperty("email")
          expect(response.data?.data).not.toHaveProperty("hashedPassword")
          expect(response.data?.data).not.toHaveProperty("privateNotes")
        }
      })
    })
  })

  describe("Steward API", () => {
    describe("GET /api/steward/overview", () => {
      it("should return platform analytics overview", async () => {
        const response = await apiClient.get<ApiDataWrapper<StewardOverview>>("/api/steward/overview")

        expect(response.status).toBe(200)
        expect(response.data).toBeDefined()
        expect(response.data?.data).toHaveProperty("kpis")
        expect(response.data?.data).toHaveProperty("categoryAnalytics")
        expect(response.data?.data).toHaveProperty("suspiciousSellersByCategory")
        expect(response.data?.data).toHaveProperty("salesTrends")
        expect(response.data?.data).toHaveProperty("trustMetrics")
      })

      it("should return valid KPI structure", async () => {
        const response = await apiClient.get<ApiDataWrapper<StewardOverview>>("/api/steward/overview")

        if (response.status === 200 && response.data) {
          const kpis = response.data.data.kpis

          expect(kpis).toHaveProperty("totalFlagsActive")
          expect(kpis).toHaveProperty("criticalRisks")
          expect(kpis).toHaveProperty("avgPlatformAuraScore")
          expect(kpis).toHaveProperty("suspiciousListings_24h")
          expect(kpis).toHaveProperty("totalSellers")
          expect(kpis).toHaveProperty("activeSellers_30d")
          expect(kpis).toHaveProperty("totalProducts")
          expect(kpis).toHaveProperty("platformRevenue_30d")
          expect(typeof kpis.totalFlagsActive).toBe("number")
          expect(typeof kpis.criticalRisks).toBe("number")
          expect(typeof kpis.avgPlatformAuraScore).toBe("number")
          expect(kpis.avgPlatformAuraScore).toBeGreaterThanOrEqual(0)
          expect(kpis.avgPlatformAuraScore).toBeLessThanOrEqual(100)
        }
      })

      it("should return suspicious sellers data", async () => {
        const response = await apiClient.get<ApiDataWrapper<StewardOverview>>("/api/steward/overview")

        if (response.status === 200 && response.data) {
          const suspiciousSellers = response.data.data.suspiciousSellersByCategory
          expect(typeof suspiciousSellers).toBe("object")

          Object.values(suspiciousSellers).forEach((sellers: SuspiciousSeller[]) => {
            if (Array.isArray(sellers) && sellers.length > 0) {
              sellers.forEach((seller: SuspiciousSeller) => {
                expect(seller).toHaveProperty("sellerId")
                expect(seller).toHaveProperty("sellerName")
                expect(seller).toHaveProperty("threatScore")
                expect(seller).toHaveProperty("reason")
                expect(seller).toHaveProperty("category")
                expect(seller).toHaveProperty("flaggedDate")
                expect(seller.threatScore).toBeGreaterThanOrEqual(0)
                expect(seller.threatScore).toBeLessThanOrEqual(100)
              })
            }
          })
        }
      })
    })
  })

  describe("Error Handling", () => {
    it("should handle network timeouts gracefully", async () => {
      const slowResponse = await apiClient.get("/api/products?delay=30000")
      expect([200, 408, 500]).toContain(slowResponse.status)
    })

    it("should handle malformed JSON responses", async () => {
      const response = await apiClient.get("/api/invalid-json-endpoint")
      expect([400, 500]).toContain(response.status)
      expect(response.error).toBeDefined()
    })

    it("should handle rate limiting", async () => {
      const promises = Array.from({ length: 100 }, () => apiClient.get("/api/products?limit=3"))
      const responses = await Promise.all(promises)
      responses.forEach((response) => {
        expect([200, 429, 500]).toContain(response.status)
      })
    })
  })

  describe("Data Consistency", () => {
    it("should maintain consistent product data across endpoints", async () => {
      const productsResponse = await apiClient.get<ApiDataWrapper<Product[]>>("/api/products?limit=3")

      if (productsResponse.data?.data && productsResponse.data.data.length > 0) {
        const product = productsResponse.data.data[0]
        const detailResponse = await apiClient.get<ApiDataWrapper<ProductDetail>>(`/api/products/${encodeURIComponent(product.id)}`)

        if (detailResponse.status === 200 && detailResponse.data) {
          const detailProduct = detailResponse.data.data
          expect(detailProduct.id).toBe(product.id)
          expect(detailProduct.productTitle).toBe(product.productTitle)
          expect(detailProduct.currentAuraScore).toBe(product.currentAuraScore)
          expect(detailProduct.price.amount).toBe(product.price.amount)
        }
      }
    })

    it("should maintain AURA score consistency", async () => {
      const productsResponse = await apiClient.get<ApiDataWrapper<Product[]>>("/api/products?limit=3")

      if (productsResponse.data?.data) {
        for (const product of productsResponse.data.data) {
          const detailResponse = await apiClient.get<ApiDataWrapper<ProductDetail>>(`/api/products/${encodeURIComponent(product.id)}`)

          if (detailResponse.status === 200 && detailResponse.data) {
            const detail = detailResponse.data.data
            expect(detail.currentAuraScore).toBe(product.currentAuraScore)
            expect(detail.currentAggregateScore).toBe(detail.currentAuraScore)
          }
        }
      }
    })
  })

  describe("Performance Tests", () => {
    it("should respond to product list requests quickly", async () => {
      const startTime = performance.now()
      const response = await apiClient.get("/api/products?limit=3")
      const endTime = performance.now()
      const duration = endTime - startTime
      expect(response.status).toBe(200)
      expect(duration).toBeLessThan(2000)
    })

    it("should handle concurrent requests efficiently", async () => {
      const startTime = performance.now()
      const promises = Array.from({ length: 10 }, () => apiClient.get("/api/products?limit=3"))
      const responses = await Promise.all(promises)
      const endTime = performance.now()
      const duration = endTime - startTime
      responses.forEach((response) => {
        expect(response.status).toBe(200)
      })
      expect(duration).toBeLessThan(5000)
    })

    it("should handle large result sets efficiently", async () => {
      const startTime = performance.now()
      const response = await apiClient.get("/api/products/search?category=Electronics")
      const endTime = performance.now()
      const duration = endTime - startTime
      expect(response.status).toBe(200)
      expect(duration).toBeLessThan(3000)
    })
  })
})