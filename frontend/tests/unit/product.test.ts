import { describe, it, expect, beforeEach } from "@jest/globals"

// Mock Product interfaces
interface Product {
  id: string
  productTitle: string
  mainImageUrl: string
  price: {
    amount: number
    currency: string
  }
  rating: number
  reviewCount: number
  currentAuraScore: number
  sellerId?: string
  sellerName?: string
  category?: string
}

interface ProductDetail extends Product {
  brand: string
  additionalImages: string[]
  inStock: boolean
  currentAggregateScore: number
  bullet_points: string[]
  description_html: string
  aura_trust_ledger: {
    pillarScores: {
      authenticityScore: number
      qualityScore: number
      complianceScore: number
      customerSatisfactionScore: number
    }
    diagnosticFactors: {
      listingCompleteness: number
      imageQuality: number
      reviewAuthenticity: number
      sellerReputation: number
      returnRate: number
    }
  }
}

// Mock validation functions
function validateProduct(product: Product): { isValid: boolean; errors: string[] } {
  const errors: string[] = []

  // ID validation
  if (!product.id || typeof product.id !== "string" || product.id.trim().length === 0) {
    errors.push("Product ID is required and must be a non-empty string")
  }

  // Title validation
  if (!product.productTitle || typeof product.productTitle !== "string" || product.productTitle.trim().length < 3) {
    errors.push("Product title must be at least 3 characters long")
  }

  // Price validation
  if (!product.price || typeof product.price.amount !== "number" || product.price.amount < 0) {
    errors.push("Price amount must be a non-negative number")
  }

  if (!product.price.currency || typeof product.price.currency !== "string") {
    errors.push("Price currency is required")
  }

  // Rating validation
  if (typeof product.rating !== "number" || product.rating < 0 || product.rating > 5) {
    errors.push("Rating must be a number between 0 and 5")
  }

  // Review count validation
  if (typeof product.reviewCount !== "number" || product.reviewCount < 0 || !Number.isInteger(product.reviewCount)) {
    errors.push("Review count must be a non-negative integer")
  }

  // AURA score validation
  if (typeof product.currentAuraScore !== "number" || product.currentAuraScore < 0 || product.currentAuraScore > 100) {
    errors.push("AURA score must be a number between 0 and 100")
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

function validateProductDetail(productDetail: ProductDetail): { isValid: boolean; errors: string[] } {
  const baseValidation = validateProduct(productDetail)
  const errors = [...baseValidation.errors]

  // Brand validation
  if (!productDetail.brand || typeof productDetail.brand !== "string" || productDetail.brand.trim().length === 0) {
    errors.push("Brand is required and must be a non-empty string")
  }

  // Additional images validation
  if (!Array.isArray(productDetail.additionalImages)) {
    errors.push("Additional images must be an array")
  }

  // Stock validation
  if (typeof productDetail.inStock !== "boolean") {
    errors.push("inStock must be a boolean value")
  }

  // Bullet points validation
  if (!Array.isArray(productDetail.bullet_points) || productDetail.bullet_points.length === 0) {
    errors.push("Bullet points must be a non-empty array")
  }

  // Description validation
  if (!productDetail.description_html || typeof productDetail.description_html !== "string") {
    errors.push("Description HTML is required")
  }

  // AURA trust ledger validation
  const { pillarScores, diagnosticFactors } = productDetail.aura_trust_ledger

  // Validate pillar scores
  const pillarKeys = ["authenticityScore", "qualityScore", "complianceScore", "customerSatisfactionScore"]
  pillarKeys.forEach((key) => {
    const score = pillarScores[key as keyof typeof pillarScores]
    if (typeof score !== "number" || score < 0 || score > 100) {
      errors.push(`${key} must be a number between 0 and 100`)
    }
  })

  // Validate diagnostic factors
  const diagnosticKeys = ["listingCompleteness", "imageQuality", "reviewAuthenticity", "sellerReputation", "returnRate"]
  diagnosticKeys.forEach((key) => {
    const score = diagnosticFactors[key as keyof typeof diagnosticFactors]
    if (typeof score !== "number" || score < 0 || score > 100) {
      errors.push(`${key} must be a number between 0 and 100`)
    }
  })

  return {
    isValid: errors.length === 0,
    errors,
  }
}

function sanitizeProductInput(input: any): Partial<Product> {
  return {
    id: typeof input.id === "string" ? input.id.trim() : "",
    productTitle: typeof input.productTitle === "string" ? input.productTitle.trim() : "",
    mainImageUrl: typeof input.mainImageUrl === "string" ? input.mainImageUrl.trim() : "",
    price: {
      amount: typeof input.price?.amount === "number" ? Math.max(0, input.price.amount) : 0,
      currency: typeof input.price?.currency === "string" ? input.price.currency.toUpperCase() : "USD",
    },
    rating: typeof input.rating === "number" ? Math.max(0, Math.min(5, input.rating)) : 0,
    reviewCount: typeof input.reviewCount === "number" ? Math.max(0, Math.floor(input.reviewCount)) : 0,
    currentAuraScore:
      typeof input.currentAuraScore === "number" ? Math.max(0, Math.min(100, input.currentAuraScore)) : 0,
    sellerId: typeof input.sellerId === "string" ? input.sellerId.trim() : undefined,
    sellerName: typeof input.sellerName === "string" ? input.sellerName.trim() : undefined,
    category: typeof input.category === "string" ? input.category.trim() : undefined,
  }
}

describe("Product Data Validation", () => {
  let validProduct: Product
  let validProductDetail: ProductDetail

  beforeEach(() => {
    validProduct = {
      id: "B08N5N4KCW",
      productTitle: "AuthenticCraft Hand-Stitched Leather Wallet",
      mainImageUrl: "/products/wallet-1.jpg",
      price: {
        amount: 49.99,
        currency: "USD",
      },
      rating: 4.8,
      reviewCount: 2150,
      currentAuraScore: 92,
      sellerId: "SELL#A2F1G2H3",
      sellerName: "Artisan's Guild",
      category: "Fashion",
    }

    validProductDetail = {
      ...validProduct,
      brand: "AuthenticCraft",
      additionalImages: ["/products/wallet-2.jpg", "/products/wallet-3.jpg"],
      inStock: true,
      currentAggregateScore: 92,
      bullet_points: ["100% Full-Grain Cowhide Leather", "Meticulous Hand-Stitching", "Advanced RFID Blocking"],
      description_html: "<p>Experience timeless craftsmanship with the AuthenticCraft Wallet.</p>",
      aura_trust_ledger: {
        pillarScores: {
          authenticityScore: 98,
          qualityScore: 95,
          complianceScore: 90,
          customerSatisfactionScore: 94,
        },
        diagnosticFactors: {
          listingCompleteness: 95,
          imageQuality: 92,
          reviewAuthenticity: 97,
          sellerReputation: 99,
          returnRate: 3,
        },
      },
    }
  })

  describe("Valid Product Validation", () => {
    it("should validate a correct product", () => {
      const result = validateProduct(validProduct)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it("should validate a correct product detail", () => {
      const result = validateProductDetail(validProductDetail)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })
  })

  describe("Product ID Validation", () => {
    it("should reject empty product ID", () => {
      const invalidProduct = { ...validProduct, id: "" }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Product ID is required and must be a non-empty string")
    })

    it("should reject null product ID", () => {
      const invalidProduct = { ...validProduct, id: null as any }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Product ID is required and must be a non-empty string")
    })

    it("should reject whitespace-only product ID", () => {
      const invalidProduct = { ...validProduct, id: "   " }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Product ID is required and must be a non-empty string")
    })
  })

  describe("Product Title Validation", () => {
    it("should reject short product titles", () => {
      const invalidProduct = { ...validProduct, productTitle: "AB" }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Product title must be at least 3 characters long")
    })

    it("should reject empty product title", () => {
      const invalidProduct = { ...validProduct, productTitle: "" }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Product title must be at least 3 characters long")
    })

    it("should accept minimum length title", () => {
      const validMinProduct = { ...validProduct, productTitle: "ABC" }
      const result = validateProduct(validMinProduct)
      expect(result.isValid).toBe(true)
    })
  })

  describe("Price Validation", () => {
    it("should reject negative prices", () => {
      const invalidProduct = { ...validProduct, price: { amount: -10, currency: "USD" } }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Price amount must be a non-negative number")
    })

    it("should accept zero price", () => {
      const freeProduct = { ...validProduct, price: { amount: 0, currency: "USD" } }
      const result = validateProduct(freeProduct)
      expect(result.isValid).toBe(true)
    })

    it("should reject missing currency", () => {
      const invalidProduct = { ...validProduct, price: { amount: 49.99, currency: "" } }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Price currency is required")
    })

    it("should reject non-numeric price", () => {
      const invalidProduct = { ...validProduct, price: { amount: "expensive" as any, currency: "USD" } }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Price amount must be a non-negative number")
    })
  })

  describe("Rating Validation", () => {
    it("should reject ratings below 0", () => {
      const invalidProduct = { ...validProduct, rating: -1 }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Rating must be a number between 0 and 5")
    })

    it("should reject ratings above 5", () => {
      const invalidProduct = { ...validProduct, rating: 6 }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Rating must be a number between 0 and 5")
    })

    it("should accept boundary values", () => {
      const minRating = { ...validProduct, rating: 0 }
      const maxRating = { ...validProduct, rating: 5 }

      expect(validateProduct(minRating).isValid).toBe(true)
      expect(validateProduct(maxRating).isValid).toBe(true)
    })

    it("should accept decimal ratings", () => {
      const decimalRating = { ...validProduct, rating: 4.7 }
      const result = validateProduct(decimalRating)
      expect(result.isValid).toBe(true)
    })
  })

  describe("Review Count Validation", () => {
    it("should reject negative review counts", () => {
      const invalidProduct = { ...validProduct, reviewCount: -5 }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Review count must be a non-negative integer")
    })

    it("should reject decimal review counts", () => {
      const invalidProduct = { ...validProduct, reviewCount: 10.5 }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Review count must be a non-negative integer")
    })

    it("should accept zero review count", () => {
      const newProduct = { ...validProduct, reviewCount: 0 }
      const result = validateProduct(newProduct)
      expect(result.isValid).toBe(true)
    })
  })

  describe("AURA Score Validation", () => {
    it("should reject AURA scores below 0", () => {
      const invalidProduct = { ...validProduct, currentAuraScore: -10 }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("AURA score must be a number between 0 and 100")
    })

    it("should reject AURA scores above 100", () => {
      const invalidProduct = { ...validProduct, currentAuraScore: 150 }
      const result = validateProduct(invalidProduct)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("AURA score must be a number between 0 and 100")
    })

    it("should accept boundary AURA scores", () => {
      const minScore = { ...validProduct, currentAuraScore: 0 }
      const maxScore = { ...validProduct, currentAuraScore: 100 }

      expect(validateProduct(minScore).isValid).toBe(true)
      expect(validateProduct(maxScore).isValid).toBe(true)
    })
  })

  describe("Product Detail Specific Validation", () => {
    it("should reject empty brand", () => {
      const invalidDetail = { ...validProductDetail, brand: "" }
      const result = validateProductDetail(invalidDetail)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Brand is required and must be a non-empty string")
    })

    it("should reject non-array additional images", () => {
      const invalidDetail = { ...validProductDetail, additionalImages: "not-an-array" as any }
      const result = validateProductDetail(invalidDetail)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Additional images must be an array")
    })

    it("should reject non-boolean stock status", () => {
      const invalidDetail = { ...validProductDetail, inStock: "yes" as any }
      const result = validateProductDetail(invalidDetail)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("inStock must be a boolean value")
    })

    it("should reject empty bullet points", () => {
      const invalidDetail = { ...validProductDetail, bullet_points: [] }
      const result = validateProductDetail(invalidDetail)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("Bullet points must be a non-empty array")
    })
  })

  describe("AURA Trust Ledger Validation", () => {
    it("should reject invalid pillar scores", () => {
      const invalidDetail = {
        ...validProductDetail,
        aura_trust_ledger: {
          ...validProductDetail.aura_trust_ledger,
          pillarScores: {
            ...validProductDetail.aura_trust_ledger.pillarScores,
            authenticityScore: 150,
          },
        },
      }

      const result = validateProductDetail(invalidDetail)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("authenticityScore must be a number between 0 and 100")
    })

    it("should reject invalid diagnostic factors", () => {
      const invalidDetail = {
        ...validProductDetail,
        aura_trust_ledger: {
          ...validProductDetail.aura_trust_ledger,
          diagnosticFactors: {
            ...validProductDetail.aura_trust_ledger.diagnosticFactors,
            returnRate: -5,
          },
        },
      }

      const result = validateProductDetail(invalidDetail)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain("returnRate must be a number between 0 and 100")
    })
  })

  describe("Input Sanitization", () => {
    it("should sanitize malicious input", () => {
      const maliciousInput = {
        id: '  <script>alert("xss")</script>  ',
        productTitle: "  Product<script>  ",
        price: { amount: -100, currency: "usd" },
        rating: 10,
        reviewCount: -5.5,
        currentAuraScore: 150,
      }

      const sanitized = sanitizeProductInput(maliciousInput)

      expect(sanitized.id).toBe('<script>alert("xss")</script>')
      expect(sanitized.productTitle).toBe("Product<script>")
      expect(sanitized.price?.amount).toBe(0)
      expect(sanitized.price?.currency).toBe("USD")
      expect(sanitized.rating).toBe(5)
      expect(sanitized.reviewCount).toBe(0)
      expect(sanitized.currentAuraScore).toBe(100)
    })

    it("should handle null and undefined values", () => {
      const nullInput = {
        id: null,
        productTitle: undefined,
        price: null,
        rating: null,
        reviewCount: undefined,
        currentAuraScore: null,
      }

      const sanitized = sanitizeProductInput(nullInput)

      expect(sanitized.id).toBe("")
      expect(sanitized.productTitle).toBe("")
      expect(sanitized.price?.amount).toBe(0)
      expect(sanitized.price?.currency).toBe("USD")
      expect(sanitized.rating).toBe(0)
      expect(sanitized.reviewCount).toBe(0)
      expect(sanitized.currentAuraScore).toBe(0)
    })

    it("should preserve valid input", () => {
      const validInput = {
        id: "B08N5N4KCW",
        productTitle: "Valid Product",
        price: { amount: 29.99, currency: "EUR" },
        rating: 4.5,
        reviewCount: 100,
        currentAuraScore: 85,
      }

      const sanitized = sanitizeProductInput(validInput)

      expect(sanitized.id).toBe("B08N5N4KCW")
      expect(sanitized.productTitle).toBe("Valid Product")
      expect(sanitized.price?.amount).toBe(29.99)
      expect(sanitized.price?.currency).toBe("EUR")
      expect(sanitized.rating).toBe(4.5)
      expect(sanitized.reviewCount).toBe(100)
      expect(sanitized.currentAuraScore).toBe(85)
    })
  })

  describe("Edge Cases and Performance", () => {
    it("should handle extremely long product titles", () => {
      const longTitle = "A".repeat(10000)
      const longTitleProduct = { ...validProduct, productTitle: longTitle }

      const result = validateProduct(longTitleProduct)
      expect(result.isValid).toBe(true) // Should not fail on length alone
    })

    it("should handle very large numbers", () => {
      const largeNumberProduct = {
        ...validProduct,
        price: { amount: Number.MAX_SAFE_INTEGER, currency: "USD" },
        reviewCount: Number.MAX_SAFE_INTEGER,
      }

      const result = validateProduct(largeNumberProduct)
      expect(result.isValid).toBe(true)
    })

    it("should validate products efficiently", () => {
      const startTime = performance.now()

      // Validate 1000 products
      for (let i = 0; i < 1000; i++) {
        validateProduct(validProduct)
      }

      const endTime = performance.now()
      const duration = endTime - startTime

      // Should complete 1000 validations in under 100ms
      expect(duration).toBeLessThan(100)
    })
  })
})
