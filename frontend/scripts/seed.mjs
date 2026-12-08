import bcrypt from "bcrypt"
import { config } from "dotenv"
import mongoose from "mongoose"
import { resolve } from "node:path"

config({ path: resolve(process.cwd(), "../.env") })
config({ path: resolve(process.cwd(), ".env.local") })

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is required to seed MongoDB.")
}

function getDatabaseName(uri) {
  if (process.env.MONGODB_DB_NAME) {
    return process.env.MONGODB_DB_NAME
  }
  const uriDatabaseName = new URL(uri).pathname.split("/").filter(Boolean)[0]
  return uriDatabaseName ? decodeURIComponent(uriDatabaseName) : "aura"
}

// --- MOCK SELLERS ---
const mockSellers = [
  {
    id: "SELL#QNTM1ELEC",
    email: "support@quantumelectronics.com",
    sellerDisplayName: "Quantum Electronics",
    businessName: "Quantum Electronics LLC",
    joinDate: "2021-03-20",
    location: "San Jose, CA",
    description: "Authorized reseller of premium, brand-name electronics. We guarantee authenticity and provide expert customer support.",
    logo: "/seller-logos/quantum-logo.svg",
    coverImage: "/seller-covers/quantum-cover.jpg",
    stats: {
      totalProducts: 150,
      totalSales: 28450,
      positiveRating: 99.2,
      responseTime: "< 1 hour",
      shippingTime: "1-2 days",
      returnRate: 1.8,
    },
    auraScore: 96,
    certifications: ["Verified Reseller", "Top Rated Plus", "Tech Specialist"],
    policies: {
      returns: "45-day hassle-free return policy.",
      shipping: "Free 2-day shipping on all orders.",
      warranty: "1-year comprehensive warranty on top of manufacturer's.",
    },
    trustFactors: {
      authenticProducts: 99,
      fastShipping: 98,
      goodCommunication: 97,
      accurateDescription: 98,
      packaging: 95,
    },
    accountStatus: "Active",
    sellerStartDate: "2021-03-20T10:00:00Z",
  },
  {
    id: "SELL#VRDNT2LIFE",
    email: "hello@verdantliving.co",
    sellerDisplayName: "Verdant Living Co.",
    businessName: "Verdant Living Co.",
    joinDate: "2022-11-05",
    location: "Portland, OR",
    description: "Curated collection of eco-friendly, organic, and sustainable products for a conscious lifestyle.",
    logo: "/seller-logos/verdant-logo.svg",
    coverImage: "/seller-covers/verdant-cover.jpg",
    stats: {
      totalProducts: 85,
      totalSales: 9870,
      positiveRating: 98.7,
      responseTime: "< 4 hours",
      shippingTime: "2-3 days",
      returnRate: 2.5,
    },
    auraScore: 94,
    certifications: ["Eco-Friendly", "Small Business Certified", "Organic Sourced"],
    policies: {
      returns: "30-day return policy. We encourage mindful purchasing.",
      shipping: "Carbon-neutral shipping on all orders.",
      warranty: "Satisfaction guaranteed.",
    },
    trustFactors: {
      authenticProducts: 98,
      fastShipping: 92,
      goodCommunication: 95,
      accurateDescription: 96,
      packaging: 99, // Eco-friendly packaging
    },
    accountStatus: "Active",
    sellerStartDate: "2022-11-05T14:00:00Z",
  },
  {
    id: "SELL#APEX3GEAR",
    email: "gearup@apexoutfitters.net",
    sellerDisplayName: "Apex Outfitters",
    businessName: "Apex Outdoor Gear Inc.",
    joinDate: "2023-08-15",
    location: "Denver, CO",
    description: "Your one-stop shop for reliable hiking, camping, and outdoor adventure gear. From beginners to pros.",
    logo: "/seller-logos/apex-logo.svg",
    coverImage: "/seller-covers/apex-cover.jpg",
    stats: {
      totalProducts: 210,
      totalSales: 7500,
      positiveRating: 96.5,
      responseTime: "< 6 hours",
      shippingTime: "2-4 days",
      returnRate: 4.1,
    },
    auraScore: 82,
    certifications: ["Verified Seller", "Outdoor Pro"],
    policies: {
      returns: "30-day returns for unused items in original packaging.",
      shipping: "Free shipping on orders over $50.",
      warranty: "Manufacturer warranty applies to all products.",
    },
    trustFactors: {
      authenticProducts: 92,
      fastShipping: 88,
      goodCommunication: 85,
      accurateDescription: 90,
      packaging: 80,
    },
    accountStatus: "Active",
    sellerStartDate: "2023-08-15T09:00:00Z",
  },
  {
    id: "SELL#GLITZ4GADGET",
    email: "deals@gadgetglitz.shop",
    sellerDisplayName: "GadgetGlitz",
    businessName: "GadgetGlitz Holdings",
    joinDate: "2023-01-10",
    location: "Miami, FL",
    description: "Unbeatable prices on the latest gadgets and electronics. New deals daily! Flash sales and more.",
    logo: "/seller-logos/glitz-logo.svg",
    coverImage: "/seller-covers/glitz-cover.jpg",
    stats: {
      totalProducts: 450,
      totalSales: 19800,
      positiveRating: 78.1,
      responseTime: "1-2 days",
      shippingTime: "5-10 days",
      returnRate: 18.5,
    },
    auraScore: 38,
    certifications: ["Basic Seller"],
    policies: {
      returns: "14-day returns. Buyer pays return shipping. 15% restocking fee may apply.",
      shipping: "Standard shipping (allow for delays).",
      warranty: "No warranty provided. Contact manufacturer.",
    },
    trustFactors: {
      authenticProducts: 40,
      fastShipping: 45,
      goodCommunication: 35,
      accurateDescription: 55,
      packaging: 40,
    },
    accountStatus: "Under Review",
    sellerStartDate: "2023-01-10T18:00:00Z",
  },
  {
    id: "SELL#STYLE5SPRINT",
    email: "contact@stylesprint.biz",
    sellerDisplayName: "StyleSprint Fashions",
    businessName: "StyleSprint Global Trading",
    joinDate: "2022-05-22",
    location: "Los Angeles, CA",
    description: "Trending fashion at your fingertips. Get the latest looks for less. Fast fashion, faster delivery.",
    logo: "/seller-logos/sprint-logo.svg",
    coverImage: "/seller-covers/sprint-cover.jpg",
    stats: {
      totalProducts: 1200,
      totalSales: 35000,
      positiveRating: 82.4,
      responseTime: "< 24 hours",
      shippingTime: "4-8 days",
      returnRate: 22.3,
    },
    auraScore: 45,
    certifications: [],
    policies: {
      returns: "Returns accepted for store credit only within 7 days.",
      shipping: "Shipping calculated at checkout. Varies by location.",
      warranty: "All sales are final on clearance items.",
    },
    trustFactors: {
      authenticProducts: 50, // "Inspired by" items
      fastShipping: 60,
      goodCommunication: 55,
      accurateDescription: 48, // Sizing issues common
      packaging: 65,
    },
    accountStatus: "Active",
    sellerStartDate: "2022-05-22T11:00:00Z",
  },
];

// --- MOCK PRODUCTS ---
const mockProducts = [
  {
    id: "ASIN#B098TVD2CR",
    productTitle: "Sony WH-1000XM5 Wireless Industry Leading Noise Canceling Headphones, Black",
    brand: "Sony",
    sellerId: "SELL#QNTM1ELEC",
    sellerName: "Quantum Electronics",
    mainImageUrl: "/products/sony-xm5-main.jpg",
    additionalImages: ["/products/sony-xm5-1.jpg", "/products/sony-xm5-2.jpg", "/products/sony-xm5-3.jpg"],
    price: { amount: 398.00, currency: "USD" },
    rating: 4.8,
    reviewCount: 18245,
    currentAuraScore: 97,
    inStock: true,
    category: "Electronics",
    bullet_points: [
      "Industry-leading noise cancellation with two processors and 8 microphones.",
      "Magnificent sound, engineered to perfection with the new Integrated Processor V1.",
      "Up to 30-hour battery life with quick charging (3 min charge for 3 hours of playback).",
      "Crystal clear hands-free calling with 4 beamforming microphones and AI-based noise reduction.",
    ],
    description_html: "<h2>The World's Best Noise Cancelation, Redefined.</h2><p>The WH-1000XM5 headphones rewrite the rules for distraction-free listening. Experience a new level of audio immersion and call clarity. Sold by an authorized Sony reseller.</p>",
    aura_trust_ledger: {
      pillarScores: { authenticityScore: 99, qualityScore: 98, complianceScore: 95, customerSatisfactionScore: 96 },
      diagnosticFactors: { listingCompleteness: 98, imageQuality: 95, reviewAuthenticity: 94, sellerReputation: 96, returnRate: 98 },
    },
  },
  {
    id: "ASIN#B0862YHJ56",
    productTitle: "Anker PowerCore Essential 20000 PD, 20W USB-C Power Bank",
    brand: "Anker",
    sellerId: "SELL#QNTM1ELEC",
    sellerName: "Quantum Electronics",
    mainImageUrl: "/products/anker-powercore-main.jpg",
    additionalImages: ["/products/anker-powercore-1.jpg", "/products/anker-powercore-2.jpg"],
    price: { amount: 59.99, currency: "USD" },
    rating: 4.7,
    reviewCount: 75980,
    currentAuraScore: 95,
    inStock: true,
    category: "Electronics",
    bullet_points: [
      "Ultra-High Capacity: The massive 20,000mAh capacity provides more than 5 charges for iPhone 12.",
      "High-Speed Charging: Deliver a 20W high-speed charge to phones, Tablets, and more via the USB-C Power Delivery port.",
      "Certified Safe: Anker's MultiProtect safety system ensures complete protection for you and your devices.",
    ],
    description_html: "<p>The durable and powerful choice for keeping your devices charged on the go. Backed by Anker's renowned quality and Quantum Electronics' top-tier service.</p>",
    aura_trust_ledger: {
      pillarScores: { authenticityScore: 99, qualityScore: 96, complianceScore: 98, customerSatisfactionScore: 92 },
      diagnosticFactors: { listingCompleteness: 95, imageQuality: 90, reviewAuthenticity: 90, sellerReputation: 96, returnRate: 97 },
    },
  },
  {
    id: "ASIN#B0B1V2X6M3",
    productTitle: "VerdantGlow Hand-Poured Soy Wax Candle, Lavender & Chamomile, 8oz",
    brand: "VerdantGlow",
    sellerId: "SELL#VRDNT2LIFE",
    sellerName: "Verdant Living Co.",
    mainImageUrl: "/products/candle-main.jpg",
    additionalImages: ["/products/candle-1.jpg", "/products/candle-2.jpg"],
    price: { amount: 24.50, currency: "USD" },
    rating: 4.9,
    reviewCount: 3150,
    currentAuraScore: 95,
    inStock: true,
    category: "Home & Kitchen",
    bullet_points: [
      "100% Natural Soy Wax for a clean, non-toxic burn.",
      "Infused with pure lavender and chamomile essential oils for ultimate relaxation.",
      "Hand-poured in small batches in Portland, OR.",
      "Approx. 50-hour burn time. Cotton, lead-free wick.",
    ],
    description_html: "<h3>Unwind and De-stress Naturally</h3><p>Our signature Lavender & Chamomile candle is crafted to create a tranquil sanctuary in your home. Made with sustainable materials and pure intentions by Verdant Living Co.</p>",
    aura_trust_ledger: {
      pillarScores: { authenticityScore: 99, qualityScore: 97, complianceScore: 92, customerSatisfactionScore: 94 },
      diagnosticFactors: { listingCompleteness: 95, imageQuality: 96, reviewAuthenticity: 93, sellerReputation: 94, returnRate: 96 },
    },
  },
  {
    id: "ASIN#B09P1T5J8Y",
    productTitle: "ApexTrail 40L Ultralight Hiking Backpack, Water-Resistant Daypack",
    brand: "ApexTrail",
    sellerId: "SELL#APEX3GEAR",
    sellerName: "Apex Outfitters",
    mainImageUrl: "/products/backpack-main.jpg",
    additionalImages: ["/products/backpack-1.jpg", "/products/backpack-2.jpg"],
    price: { amount: 69.95, currency: "USD" },
    rating: 4.5,
    reviewCount: 1289,
    currentAuraScore: 84,
    inStock: true,
    category: "Sports & Outdoors",
    bullet_points: [
      "Lightweight & Durable: Made from rip-stop nylon to minimize weight without sacrificing durability.",
      "Comfortable Carry: Padded shoulder straps, hip belt, and breathable mesh back panel.",
      "40L Capacity: Multiple compartments including a main pocket, front pocket, and two side mesh pockets.",
      "Rain Cover Included: A waterproof rain cover is stored in a bottom pocket.",
    ],
    description_html: "<p>The perfect companion for your day hikes and weekend adventures. The ApexTrail 40L pack offers a fantastic balance of comfort, capacity, and weight for any trailblazer. Sold by Apex Outfitters.</p>",
    aura_trust_ledger: {
      pillarScores: { authenticityScore: 90, qualityScore: 88, complianceScore: 85, customerSatisfactionScore: 80 },
      diagnosticFactors: { listingCompleteness: 90, imageQuality: 85, reviewAuthenticity: 82, sellerReputation: 82, returnRate: 88 },
    },
  },
  {
    id: "ASIN#B0C5R6F7G8",
    productTitle: 'Aura-Band Pro Fitness Tracker Watch - Heart Rate & O2 Monitor - "Smart" Notifications',
    brand: "Aura-Band",
    sellerId: "SELL#GLITZ4GADGET",
    sellerName: "GadgetGlitz",
    mainImageUrl: "/products/fitwatch-main.jpg",
    additionalImages: ["/products/fitwatch-1.jpg"],
    price: { amount: 29.99, currency: "USD" },
    rating: 3.1,
    reviewCount: 2540,
    currentAuraScore: 35,
    inStock: true,
    category: "Electronics",
    bullet_points: [
      "Track all your activity! Steps, calories, and more!",
      "Monitor heart rate 24/7.",
      "Connects to your phone for notifications.",
      "Super long battery life!!!",
    ],
    description_html: "<p><b>Why pay more?</b> Get all the features of a premium smart watch for a fraction of the price. The Aura-Band Pro is your key to a healthier life. Limited stock, buy now!</p>",
    aura_trust_ledger: {
      pillarScores: { authenticityScore: 40, qualityScore: 35, complianceScore: 50, customerSatisfactionScore: 25 },
      diagnosticFactors: { listingCompleteness: 60, imageQuality: 45, reviewAuthenticity: 20, sellerReputation: 38, returnRate: 30 },
    },
  },
  {
    id: "ASIN#B0BKLDP13J",
    productTitle: 'X-Treme Bass Buds Pro - True Wireless Earphones - Charging Case - AMAZING SOUND',
    brand: "Generic",
    sellerId: "SELL#GLITZ4GADGET",
    sellerName: "GadgetGlitz",
    mainImageUrl: "/products/earbuds-main.jpg",
    additionalImages: [],
    price: { amount: 19.99, currency: "USD" },
    rating: 3.4,
    reviewCount: 4102,
    currentAuraScore: 28,
    inStock: false,
    category: "Electronics",
    bullet_points: [
      "Deep, powerful bass you can feel.",
      "Stable Bluetooth 5.0 connection.",
      "Includes compact charging case for all-day power.",
    ],
    description_html: "<p>Experience earth-shattering bass with the X-Treme Bass Buds Pro. Perfect for the gym, commute, or just jamming out. An unbeatable deal from GadgetGlitz.</p>",
    aura_trust_ledger: {
      pillarScores: { authenticityScore: 30, qualityScore: 25, complianceScore: 45, customerSatisfactionScore: 20 },
      diagnosticFactors: { listingCompleteness: 40, imageQuality: 30, reviewAuthenticity: 15, sellerReputation: 38, returnRate: 25 },
    },
  },
  {
    id: "ASIN#B0C1D2E3F4",
    productTitle: '"OAKLEY" Inspired Velocity Sport Sunglasses - UV400 Polarized',
    brand: "StyleVision",
    sellerId: "SELL#STYLE5SPRINT",
    sellerName: "StyleSprint Fashions",
    mainImageUrl: "/products/sunglasses-main.jpg",
    additionalImages: ["/products/sunglasses-1.jpg"],
    price: { amount: 22.50, currency: "USD" },
    rating: 3.8,
    reviewCount: 890,
    currentAuraScore: 48,
    inStock: true,
    category: "Fashion",
    bullet_points: [
      "Get the pro look for less with our Velocity sport sunglasses.",
      "Polarized lenses with UV400 protection.",
      "Lightweight frame for all-day comfort.",
      "Perfect for cycling, running, and driving.",
    ],
    description_html: "<p>Capture the iconic style of high-end sports sunglasses without the high-end price tag. These 'Oakley-inspired' shades from StyleSprint offer great looks and solid UV protection.</p>",
    aura_trust_ledger: {
      pillarScores: { authenticityScore: 45, qualityScore: 50, complianceScore: 60, customerSatisfactionScore: 40 },
      diagnosticFactors: { listingCompleteness: 70, imageQuality: 65, reviewAuthenticity: 35, sellerReputation: 45, returnRate: 50 },
    },
  },
  {
    id: "ASIN#B0C4G5H6J7",
    productTitle: "Men's Vintage Graphic Tee - Soft Washed Cotton (Multiple Designs)",
    brand: "Urban Threads",
    sellerId: "SELL#STYLE5SPRINT",
    sellerName: "StyleSprint Fashions",
    mainImageUrl: "/products/tshirt-main.jpg",
    additionalImages: ["/products/tshirt-1.jpg", "/products/tshirt-2.jpg"],
    price: { amount: 18.99, currency: "USD" },
    rating: 4.1,
    reviewCount: 1530,
    currentAuraScore: 52,
    inStock: true,
    category: "Fashion",
    bullet_points: [
      "Super soft, pre-washed 100% cotton material.",
      "Vintage-style graphics for a retro look.",
      "Comfortable, modern fit. Please check size chart - runs small.",
    ],
    description_html: "<p>A must-have staple for any wardrobe. This graphic tee from StyleSprint is soft, comfortable, and stylish. Note: Customers recommend sizing up for a better fit.</p>",
    aura_trust_ledger: {
      pillarScores: { authenticityScore: 60, qualityScore: 55, complianceScore: 65, customerSatisfactionScore: 45 },
      diagnosticFactors: { listingCompleteness: 75, imageQuality: 70, reviewAuthenticity: 40, sellerReputation: 45, returnRate: 40 },
    },
  },
  {
    id: "ASIN#B07YF2K13X",
    productTitle: "HydroFlow Insulated Stainless Steel Water Bottle, 32 oz, Wide Mouth",
    brand: "HydroFlow",
    sellerId: "SELL#APEX3GEAR",
    sellerName: "Apex Outfitters",
    mainImageUrl: "/products/bottle-main.jpg",
    additionalImages: ["/products/bottle-1.jpg"],
    price: { amount: 28.95, currency: "USD" },
    rating: 4.7,
    reviewCount: 21543,
    currentAuraScore: 88,
    inStock: true,
    category: "Sports & Outdoors",
    bullet_points: [
      "Double-Wall Vacuum Insulation keeps drinks cold for 24 hours or hot for 12 hours.",
      "Pro-Grade 18/8 Stainless Steel construction ensures pure taste and no flavor transfer.",
      "BPA-Free and Phthalate-Free. Wide mouth for easy cleaning and adding ice cubes.",
      "Durable, sweat-proof powder coat finish.",
    ],
    description_html: "<p>Stay hydrated on any adventure with the HydroFlow bottle. A reliable and durable alternative to more expensive brands, brought to you by the gear experts at Apex Outfitters.</p>",
    aura_trust_ledger: {
      pillarScores: { authenticityScore: 94, qualityScore: 90, complianceScore: 92, customerSatisfactionScore: 85 },
      diagnosticFactors: { listingCompleteness: 92, imageQuality: 88, reviewAuthenticity: 85, sellerReputation: 82, returnRate: 90 },
    },
  },
  {
    id: "ASIN#B09XN2L5WR",
    productTitle: "Artisan Roast Organic Coffee Beans - Ethiopian Yirgacheffe, Whole Bean, 12oz Bag",
    brand: "Artisan Roast",
    sellerId: "SELL#VRDNT2LIFE",
    sellerName: "Verdant Living Co.",
    mainImageUrl: "/products/coffee-main.jpg",
    additionalImages: ["/products/coffee-1.jpg"],
    price: { amount: 18.99, currency: "USD" },
    rating: 4.8,
    reviewCount: 4500,
    currentAuraScore: 96,
    inStock: true,
    category: "Groceries",
    bullet_points: [
      "USDA Certified Organic, single-origin Ethiopian Yirgacheffe beans.",
      "Tasting Notes: Bright, floral, and citrus with a clean finish.",
      "Medium-light roast profile, perfect for pour-over or drip coffee.",
      "Roasted in small batches to guarantee freshness upon arrival.",
    ],
    description_html: "<h3>Elevate Your Morning Ritual</h3><p>Sourced from fair-trade farms and roasted with care, our Artisan Roast coffee beans offer a superior tasting experience. A signature product from the Verdant Living Co. collection.</p>",
    aura_trust_ledger: {
      pillarScores: { authenticityScore: 99, qualityScore: 98, complianceScore: 96, customerSatisfactionScore: 95 },
      diagnosticFactors: { listingCompleteness: 96, imageQuality: 95, reviewAuthenticity: 94, sellerReputation: 94, returnRate: 97 },
    },
  },
];

// Helper functions
function getPriceRange(amount) {
  if (amount < 25) return "0-25"
  if (amount < 50) return "25-50"
  if (amount < 100) return "50-100"
  if (amount < 200) return "100-200"
  return "200+"
}

function getAuraScoreRange(score) {
  if (score >= 76) return "76-100"
  if (score >= 40) return "40-75"
  return "0-39"
}

async function seedDatabase() {
  console.log("Starting MongoDB seeding...")
  await mongoose.connect(process.env.MONGODB_URI, {
    dbName: getDatabaseName(process.env.MONGODB_URI),
    serverSelectionTimeoutMS: 10000,
  })

  const items = []
  const now = new Date().toISOString()

  // Hash default password for all sellers
  const defaultPassword = "password123"
  const hashedPassword = await bcrypt.hash(defaultPassword, 12)

  // Transform sellers to the MongoDB document format.
  for (const seller of mockSellers) {
    const sellerItem = {
      PK: `SELLER#${seller.id}`,
      SK: `SELLER#${seller.id}`,
      GSI1PK: `SELLER_EMAIL#${seller.email}`,
      GSI1SK: `SELLER#${seller.id}`,
      GSI2PK: `SELLER_AURA#${getAuraScoreRange(seller.auraScore)}`,
      GSI2SK: `AURA#${seller.auraScore.toString().padStart(3, '0')}`,
      EntityType: "SELLER",
      CreatedAt: now,
      UpdatedAt: now,

      // Seller Data
      SellerId: seller.id,
      Email: seller.email,
      HashedPassword: hashedPassword,
      SellerDisplayName: seller.sellerDisplayName,
      BusinessName: seller.businessName,
      JoinDate: seller.joinDate,
      Location: seller.location,
      Description: seller.description,
      Logo: seller.logo,
      CoverImage: seller.coverImage,
      Stats: {
        TotalProducts: seller.stats.totalProducts,
        TotalSales: seller.stats.totalSales,
        PositiveRating: seller.stats.positiveRating,
        ResponseTime: seller.stats.responseTime,
        ShippingTime: seller.stats.shippingTime,
        ReturnRate: seller.stats.returnRate,
      },
      AuraScore: seller.auraScore,
      Certifications: seller.certifications,
      Policies: {
        Returns: seller.policies.returns,
        Shipping: seller.policies.shipping,
        Warranty: seller.policies.warranty,
      },
      TrustFactors: {
        AuthenticProducts: seller.trustFactors.authenticProducts,
        FastShipping: seller.trustFactors.fastShipping,
        GoodCommunication: seller.trustFactors.goodCommunication,
        AccurateDescription: seller.trustFactors.accurateDescription,
        Packaging: seller.trustFactors.packaging,
      },
      AccountStatus: seller.accountStatus,
      SellerStartDate: seller.sellerStartDate,
    }

    items.push(sellerItem)
  }

  // Transform products to the MongoDB document format.
  for (const product of mockProducts) {
    const productItem = {
      PK: `PRODUCT#${product.id}`,
      SK: `PRODUCT#${product.id}`,
      GSI1PK: `SELLER#${product.sellerId}`,
      GSI1SK: `PRODUCT#${product.id}`,
      GSI2PK: `CATEGORY#${product.category}`,
      GSI2SK: `AURA#${product.currentAuraScore.toString().padStart(3, '0')}`,
      EntityType: "PRODUCT",
      CreatedAt: now,
      UpdatedAt: now,

      // Product Data
      ProductId: product.id,
      ProductTitle: product.productTitle,
      Brand: product.brand,
      SellerId: product.sellerId,
      SellerName: product.sellerName,
      MainImageUrl: product.mainImageUrl,
      AdditionalImages: product.additionalImages,
      Price: {
        Amount: product.price.amount,
        Currency: product.price.currency,
      },
      Rating: product.rating,
      ReviewCount: product.reviewCount,
      InStock: product.inStock,
      Category: product.category,
      CurrentAuraScore: product.currentAuraScore,
      CurrentAggregateScore: product.currentAuraScore,
      BulletPoints: product.bullet_points,
      DescriptionHtml: product.description_html,
      AuraTrustLedger: {
        PillarScores: {
          AuthenticityScore: product.aura_trust_ledger.pillarScores.authenticityScore,
          QualityScore: product.aura_trust_ledger.pillarScores.qualityScore,
          ComplianceScore: product.aura_trust_ledger.pillarScores.complianceScore,
          CustomerSatisfactionScore: product.aura_trust_ledger.pillarScores.customerSatisfactionScore,
        },
        DiagnosticFactors: {
          ListingCompleteness: product.aura_trust_ledger.diagnosticFactors.listingCompleteness,
          ImageQuality: product.aura_trust_ledger.diagnosticFactors.imageQuality,
          ReviewAuthenticity: product.aura_trust_ledger.diagnosticFactors.reviewAuthenticity,
          SellerReputation: product.aura_trust_ledger.diagnosticFactors.sellerReputation,
          ReturnRate: product.aura_trust_ledger.diagnosticFactors.returnRate,
        },
      },
      SearchKeywords: product.productTitle.toLowerCase().split(' '),
      PriceRange: getPriceRange(product.price.amount),
      AuraScoreRange: getAuraScoreRange(product.currentAuraScore),
    }

    items.push(productItem)
  }

  // Add Steward Analytics
  const stewardAnalytics = {
    PK: "STEWARD_ANALYTICS#OVERVIEW",
    SK: "STEWARD_ANALYTICS#OVERVIEW",
    GSI1PK: "ANALYTICS#OVERVIEW",
    GSI1SK: `DATE#${now}`,
    EntityType: "STEWARD_ANALYTICS",
    CreatedAt: now,
    UpdatedAt: now,

    AnalyticsId: "OVERVIEW",
    AnalyticsType: "OVERVIEW",
    KPIs: {
      TotalFlagsActive: 1247,
      CriticalRisks: 23,
      AvgPlatformAuraScore: 78.5,
      SuspiciousListings24h: 156,
      TotalSellers: 45678,
      ActiveSellers30d: 38945,
      TotalProducts: 2456789,
      TotalOrders30d: 1234567,
      PlatformRevenue30d: 45678900,
      CustomerSatisfaction: 4.2,
      AIBlockedSpam30d: 12456,
      AIImprovedListings30d: 8934,
      TrustScoreImprovement30d: 5.2,
    },
    CategoryAnalytics: {
      Electronics: {
        TotalSellers: 8945,
        AvgAuraScore: 72.3,
        SalesGrowth30d: 15.2,
        ScamReports: 89,
        UserVisits30d: 456789,
        ProfitMargin: 18.5,
      },
      Fashion: {
        TotalSellers: 12456,
        AvgAuraScore: 81.7,
        SalesGrowth30d: 22.8,
        ScamReports: 34,
        UserVisits30d: 678901,
        ProfitMargin: 25.3,
      },
    },
    SuspiciousSellersByCategory: {
      "Counterfeit Products": [
        {
          SellerId: "SELL#SUSPICIOUS1",
          SellerName: "QuickDeals Express",
          ThreatScore: 95,
          Reason: "Multiple reports of counterfeit electronics",
          Category: "Electronics",
          FlaggedDate: "2024-01-15",
        },
      ],
    },
    SalesTrends: [
      { Month: "Nov", Sales: 4600000, Orders: 125000 },
      { Month: "Dec", Sales: 5200000, Orders: 142000 },
    ],
    TrustMetrics: [
      { Category: "Electronics", TrustScore: 72, Improvement: 5.2 },
      { Category: "Fashion", TrustScore: 81, Improvement: 8.1 },
    ],
  }

  items.push(stewardAnalytics)

  const collectionByEntityType = {
    SELLER: "sellers",
    PRODUCT: "products",
    STEWARD_ANALYTICS: "steward_analytics",
  }

  const database = mongoose.connection.db
  if (!database) {
    throw new Error("MongoDB connection did not provide a database.")
  }

  for (const [entityType, collectionName] of Object.entries(collectionByEntityType)) {
    const collectionItems = items.filter(item => item.EntityType === entityType)
    if (collectionItems.length === 0) continue

    await database.collection(collectionName).bulkWrite(
      collectionItems.map(item => ({
        replaceOne: {
          filter: { _id: `${item.PK}#${item.SK}` },
          replacement: { ...item, _id: `${item.PK}#${item.SK}` },
          upsert: true,
        },
      })),
      { ordered: true },
    )
  }

  console.log(`MongoDB seeding completed: ${items.length} documents written.`)
  console.log("\nSeeded Data Summary:")
  console.log(`- ${mockSellers.length} Sellers (password: ${defaultPassword})`)
  console.log(`- ${mockProducts.length} Products`)
  console.log("- 1 Steward Analytics Overview")

  console.log("\nTest Login Credentials:")
  mockSellers.forEach(seller => {
    console.log(`- Email: ${seller.email} | Password: ${defaultPassword}`)
  })
}

// Run the seeding
seedDatabase()
  .catch(error => {
    console.error("MongoDB seeding failed:", error)
    process.exitCode = 1
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect()
    }
  })
