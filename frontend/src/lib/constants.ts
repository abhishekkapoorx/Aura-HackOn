import type {
  MenuBarItem,
  Product,
  ProductDetail,
  StewardOverview,
  SellerDashboard,
  SellerDetailProfile,
} from "./types";

export const MENU_BAR_ITEMS: MenuBarItem[] = [
  { name: "Fresh", link: "#" },
  { name: "Sell", link: "/seller" },
  { name: "Bestsellers", link: "#" },
  { name: "Mobiles", link: "#" },
  { name: "Prime", link: "#" },
  { name: "AmazonBasics", link: "#" },
  { name: "MXPlayer", link: "#" },
  { name: "Electronics", link: "#" },
  { name: "Home Improvement", link: "#" },
  { name: "Health & Personal Care", link: "#" },
  { name: "Fashion", link: "#" },
  { name: "Kindle eBooks", link: "#" },
  { name: "Amazon Pay", link: "#" },
  { name: "Gift Cards", link: "#" },
  { name: "Buy Again", link: "#" },
  { name: "Browsing History", link: "#" },
  { name: "Today's Deals", link: "#" },
  { name: "Customer Service", link: "#" },
];

// Mock data for GET /api/products (Home Page)
// Enhanced with more specific titles and categories
export const mockProducts: Product[] = [
  {
    id: "B08N5N4KCW",
    productTitle:
      "AuthenticCraft Hand-Stitched Leather Wallet for Men - RFID Blocking",
    mainImageUrl: "/products/wallet-1.jpg",
    price: { amount: 49.99, currency: "USD" },
    rating: 4.8,
    reviewCount: 2150,
    currentAuraScore: 92,
    sellerId: "SELL#A2F1G2H3",
    sellerName: "Artisan's Guild",
    category: "Fashion",
  },
  {
    id: "B09KMXNQ7P",
    productTitle:
      "SuperCharge 20K Pro Power Bank - 20,000mAh with 45W USB-C PD",
    mainImageUrl: "/products/powerbank-1.jpg",
    price: { amount: 39.99, currency: "USD" },
    rating: 3.2,
    reviewCount: 4501,
    currentAuraScore: 25,
    sellerId: "SELL#C4H5I6J7",
    sellerName: "TechDeals Express",
    category: "Electronics",
  },
  {
    id: "B08PQRS9TU",
    productTitle:
      "AuraSound Pro - Over-Ear Wireless ANC Headphones, 40-Hour Playtime",
    mainImageUrl: "/products/headphones-1.jpg",
    price: { amount: 129.99, currency: "USD" },
    rating: 4.6,
    reviewCount: 8912,
    currentAuraScore: 85,
    sellerId: "SELL#D7E8F9G0",
    sellerName: "AudioTech Pro",
    category: "Electronics",
  },
  {
    id: "B07XYZNQ8M",
    productTitle:
      "TerraCase Eco-Friendly Bamboo iPhone 15 Case - Natural Finish",
    mainImageUrl: "/products/phonecase-1.jpg",
    price: { amount: 22.5, currency: "USD" },
    rating: 4.5,
    reviewCount: 1823,
    currentAuraScore: 88,
    sellerId: "SELL#L5M6N7O8",
    sellerName: "EcoLife Products",
    category: "Accessories",
  },
  {
    id: "B09VWXYZ12",
    productTitle:
      "FitTrack V5 - Smart Fitness Tracker with Heart Rate & SpO2 Monitor",
    mainImageUrl: "/products/fitnesstracker-1.jpg",
    price: { amount: 59.99, currency: "USD" },
    rating: 4.1,
    reviewCount: 2789,
    currentAuraScore: 65,
    sellerId: "SELL#H1I2J3K4",
    sellerName: "FitTech Solutions",
    category: "Sports & Outdoors",
  },
  {
    id: "B08ABCD34E",
    productTitle: "EverWear Organic Pima Cotton T-Shirt - Ultra-Soft Crewneck",
    mainImageUrl: "/products/tshirt-1.jpg",
    price: { amount: 24.99, currency: "USD" },
    rating: 4.9,
    reviewCount: 3567,
    currentAuraScore: 95,
    sellerId: "SELL#A2F1G2H3",
    sellerName: "Artisan's Guild",
    category: "Fashion",
  },
  {
    id: "B07EFGH56I",
    productTitle:
      "HydroFlow 32oz Insulated Stainless Steel Water Bottle - 24h Cold",
    mainImageUrl: "/products/bottle-1.jpg",
    price: { amount: 28.99, currency: "USD" },
    rating: 4.7,
    reviewCount: 12234,
    currentAuraScore: 91,
    sellerId: "SELL#L5M6N7O8",
    sellerName: "EcoLife Products",
    category: "Home & Kitchen",
  },
  {
    id: "B09JKLM78N",
    productTitle: "LumoTask LED Desk Lamp with Wireless Charger & USB Port",
    mainImageUrl: "/products/lamp-1.jpg",
    price: { amount: 44.95, currency: "USD" },
    rating: 4.3,
    reviewCount: 1890,
    currentAuraScore: 78,
    sellerId: "SELL#P9Q0R1S2",
    sellerName: "HomeLight Solutions",
    category: "Office Products",
  },
];

// This is a dictionary/map for easy lookup by product ID.
export const mockProductDetails: { [key: string]: ProductDetail } = {
  B08N5N4KCW: {
    id: "B08N5N4KCW",
    productTitle:
      "AuthenticCraft Hand-Stitched Leather Wallet for Men - RFID Blocking",
    brand: "AuthenticCraft",
    currentAggregateScore: 92,
    sellerId: "SELL#A2F1G2H3",
    sellerName: "Artisan's Guild",
    mainImageUrl: "/products/wallet-1.jpg",
    additionalImages: [
      "/products/wallet-2.jpg",
      "/products/wallet-3.jpg",
      "/products/wallet-4.jpg",
    ],
    price: { amount: 49.99, currency: "USD" },
    rating: 4.8,
    reviewCount: 2150,
    inStock: true,
    currentAuraScore: 92,
    bullet_points: [
      "100% Full-Grain Cowhide Leather: Sourced from the finest tanneries for a rich patina that develops over time.",
      "Meticulous Hand-Stitching: Every wallet is sewn by hand with durable thread for unmatched longevity.",
      "Advanced RFID Blocking: Lined with military-grade shielding to protect your cards from electronic theft.",
      'Slim & Functional Design: Features 6 card slots, a full-length bill compartment, and 2 hidden pockets. Measures 4.3" x 3.5".',
      "Gift-Ready Packaging: Arrives in a premium gift box, making it the perfect present for any occasion.",
    ],
    description_html:
      "<p>Experience timeless craftsmanship with the AuthenticCraft Wallet. Unlike mass-produced alternatives, our wallets are built by skilled artisans who prioritize quality over everything. The rich scent of genuine leather and the precision of each stitch speak to a heritage of excellence. It's not just a wallet; it's a statement piece that gets better with age.</p>",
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
  },
  B09KMXNQ7P: {
    id: "B09KMXNQ7P",
    productTitle:
      "SuperCharge 20K Pro Power Bank - 20,000mAh with 45W USB-C PD",
    brand: "SuperCharge",
    sellerId: "SELL#C4H5I6J7",
    currentAggregateScore: 25,
    sellerName: "TechDeals Express",
    mainImageUrl: "/products/powerbank-1.jpg",
    additionalImages: [
      "/products/powerbank-2.jpg",
      "/products/powerbank-3.jpg",
    ],
    price: { amount: 39.99, currency: "USD" },
    rating: 3.2,
    reviewCount: 4501,
    inStock: true,
    currentAuraScore: 25,
    bullet_points: [
      "High Capacity 20000mAh: Charge your phone multiple times.",
      "Fast Charging: 45W USB-C Power Delivery for fast charging of devices.",
      "Dual Ports: Charge two devices at once.",
      "Universal Compatibility: Works with most phones and tablets.",
      "Led display shows battery level.",
    ],
    description_html:
      "<p>Get power on the go with the SuperCharge 20K. Big capacity for a low price. Fast charging gets your devices up to 50% in 30 minutes. Order now for a great deal.</p>",
    aura_trust_ledger: {
      pillarScores: {
        authenticityScore: 40,
        qualityScore: 30,
        complianceScore: 50,
        customerSatisfactionScore: 20,
      },
      diagnosticFactors: {
        listingCompleteness: 60,
        imageQuality: 55,
        reviewAuthenticity: 15,
        sellerReputation: 25,
        returnRate: 22,
      },
    },
  },
  B08PQRS9TU: {
    id: "B08PQRS9TU",
    productTitle:
      "AuraSound Pro - Over-Ear Wireless ANC Headphones, 40-Hour Playtime",
    brand: "AuraSound",
    sellerId: "SELL#D7E8F9G0",
    currentAggregateScore: 85,
    sellerName: "AudioTech Pro",
    mainImageUrl: "/products/headphones-1.jpg",
    additionalImages: [
      "/products/headphones-2.jpg",
      "/products/headphones-3.jpg",
      "/products/headphones-4.jpg",
    ],
    price: { amount: 129.99, currency: "USD" },
    rating: 4.6,
    reviewCount: 8912,
    inStock: true,
    currentAuraScore: 85,
    bullet_points: [
      "Hybrid Active Noise Cancellation: Blocks out up to 95% of ambient noise for immersive listening.",
      "Hi-Res Audio Certified: Custom 40mm dynamic drivers deliver crystal-clear sound with deep, rich bass.",
      "40-Hour Extended Playtime: A single charge provides up to 40 hours of music (ANC on). Quick 10-min charge for 5 hours.",
      "All-Day Comfort: Plush memory foam earcups and an adjustable headband ensure a pressure-free fit.",
      "Crystal-Clear Calls: 5 built-in microphones with cVc 8.0 noise reduction for superior call quality.",
    ],
    description_html:
      "<p>Silence the world and dive into your music with AuraSound Pro. Engineered for audiophiles and commuters alike, these headphones offer an unparalleled combination of sound quality, noise cancellation, and comfort. Whether you're on a long flight or a busy office, the AuraSound Pro creates your personal oasis of sound.</p>",
    aura_trust_ledger: {
      pillarScores: {
        authenticityScore: 90,
        qualityScore: 92,
        complianceScore: 88,
        customerSatisfactionScore: 85,
      },
      diagnosticFactors: {
        listingCompleteness: 94,
        imageQuality: 90,
        reviewAuthenticity: 88,
        sellerReputation: 91,
        returnRate: 6,
      },
    },
  },
  // ... You would continue this pattern for every product in mockProducts ...
};

// Enhanced Seller Details for all sellers in the product list
export const mockSellerDetails: { [key: string]: SellerDetailProfile } = {
  "SELL#A2F1G2H3": {
    id: "SELL#A2F1G2H3",
    sellerDisplayName: "Artisan's Guild",
    businessName: "Artisan's Guild LLC",
    joinDate: "2022-01-15",
    location: "Asheville, NC",
    description:
      "We are a collective of passionate artisans dedicated to creating high-quality, handcrafted goods that blend traditional techniques with modern design. Quality is our promise.",
    logo: "/logos/artisan-guild.png",
    coverImage: "/covers/artisan-cover.jpg",
    stats: {
      totalProducts: 24,
      totalSales: 15432,
      positiveRating: 98.5,
      responseTime: "< 2 hours",
      shippingTime: "1-2 days",
      returnRate: 2.1,
    },
    auraScore: 92,
    certifications: ["Verified Seller", "Handmade Specialist", "Top Rated"],
    policies: {
      returns: "30-day hassle-free returns.",
      shipping: "Free shipping on orders over $50.",
      warranty: "1-year warranty on all craftsmanship.",
    },
    recentReviews: [
      {
        id: "REV001",
        customerName: "Sarah M.",
        rating: 5,
        comment:
          "Absolutely stunning quality! The wallet feels and smells amazing. Worth every penny.",
        date: "2024-05-10",
        verified: true,
      },
      {
        id: "REV002",
        customerName: "David K.",
        rating: 5,
        comment:
          "This is my second purchase from Artisan's Guild. Their products are consistently excellent.",
        date: "2024-05-08",
        verified: true,
      },
    ],
    trustFactors: {
      authenticProducts: 99,
      fastShipping: 95,
      goodCommunication: 98,
      accurateDescription: 99,
      packaging: 97,
    },
  },
  "SELL#C4H5I6J7": {
    id: "SELL#C4H5I6J7",
    sellerDisplayName: "TechDeals Express",
    businessName: "Express Deals Inc.",
    joinDate: "2023-11-01",
    location: "Shenzhen, CN",
    description:
      "Bringing you the latest tech at unbeatable prices. We source directly to pass the savings on to you. Fast shipping worldwide.",
    logo: "/logos/techdeals.png",
    coverImage: "/covers/tech-cover.jpg",
    stats: {
      totalProducts: 250,
      totalSales: 28934,
      positiveRating: 84.1,
      responseTime: "24-48 hours",
      shippingTime: "7-15 days",
      returnRate: 22.5,
    },
    auraScore: 25,
    certifications: ["Verified Seller"],
    policies: {
      returns: "15-day returns, buyer pays shipping.",
      shipping: "International shipping available.",
      warranty: "30-day limited warranty.",
    },
    recentReviews: [
      {
        id: "REV101",
        customerName: "Tom B.",
        rating: 2,
        comment: "It works, but feels very cheap. Took forever to arrive.",
        date: "2024-05-05",
        verified: true,
      },
      {
        id: "REV102",
        customerName: "jason_w",
        rating: 4,
        comment: "for the price its ok. charges fast.",
        date: "2024-05-04",
        verified: true,
      },
      {
        id: "REV103",
        customerName: "Anonymous",
        rating: 1,
        comment: "Broke after a week. Don't buy.",
        date: "2024-05-01",
        verified: false,
      },
    ],
    trustFactors: {
      authenticProducts: 40,
      fastShipping: 35,
      goodCommunication: 50,
      accurateDescription: 60,
      packaging: 45,
    },
  },
  "SELL#D7E8F9G0": {
    id: "SELL#D7E8F9G0",
    sellerDisplayName: "AudioTech Pro",
    businessName: "AudioTech Professionals LLC",
    joinDate: "2021-06-20",
    location: "Los Angeles, CA",
    description:
      "By audiophiles, for audiophiles. We provide premium audio equipment that delivers pristine sound without compromise.",
    logo: "/logos/audiotech.png",
    coverImage: "/covers/audio-cover.jpg",
    stats: {
      totalProducts: 45,
      totalSales: 51234,
      positiveRating: 97.2,
      responseTime: "< 6 hours",
      shippingTime: "1-3 days",
      returnRate: 4.8,
    },
    auraScore: 85,
    certifications: ["Verified Seller", "Hi-Res Audio Partner", "Top Rated"],
    policies: {
      returns: "45-day satisfaction guarantee.",
      shipping: "Free 2-day shipping.",
      warranty: "2-year manufacturer warranty.",
    },
    recentReviews: [
      {
        id: "REV201",
        customerName: "Gina R.",
        rating: 5,
        comment:
          "The noise cancellation is unreal! Sound quality is crisp and clear. Highly recommend.",
        date: "2024-05-11",
        verified: true,
      },
    ],
    trustFactors: {
      authenticProducts: 95,
      fastShipping: 96,
      goodCommunication: 92,
      accurateDescription: 98,
      packaging: 94,
    },
  },
  // ... and so on for EcoLife, FitTech, HomeLight etc.
};

// Enhanced Steward Overview with comprehensive data
export const mockStewardOverview: StewardOverview = {
  kpis: {
    totalFlagsActive: 1247,
    criticalRisks: 23,
    avgPlatformAuraScore: 78.5,
    suspiciousListings_24h: 156,
    totalSellers: 45678,
    activeSellers_30d: 38945,
    totalProducts: 2456789,
    totalOrders_30d: 1234567,
    platformRevenue_30d: 45678900,
    customerSatisfaction: 4.2,
    aiBlockedSpam_30d: 12456,
    aiImprovedListings_30d: 8934,
    trustScoreImprovement_30d: 5.2,
  },
  categoryAnalytics: {
    Electronics: {
      totalSellers: 8945,
      avgAuraScore: 72.3,
      salesGrowth_30d: 15.2,
      scamReports: 89,
      userVisits_30d: 456789,
      profitMargin: 18.5,
    },
    Fashion: {
      totalSellers: 12456,
      avgAuraScore: 81.7,
      salesGrowth_30d: 22.8,
      scamReports: 34,
      userVisits_30d: 678901,
      profitMargin: 25.3,
    },
    "Home & Kitchen": {
      totalSellers: 9876,
      avgAuraScore: 85.2,
      salesGrowth_30d: 18.9,
      scamReports: 12,
      userVisits_30d: 345678,
      profitMargin: 22.1,
    },
    Books: {
      totalSellers: 5432,
      avgAuraScore: 91.4,
      salesGrowth_30d: 8.3,
      scamReports: 3,
      userVisits_30d: 234567,
      profitMargin: 15.7,
    },
    Sports: {
      totalSellers: 6789,
      avgAuraScore: 76.8,
      salesGrowth_30d: 28.4,
      scamReports: 45,
      userVisits_30d: 567890,
      profitMargin: 19.9,
    },
  },
  trendingData: {
    seasonal: [
      { season: "Winter", category: "Fashion", growth: 45.2, products: 12456 },
      {
        season: "Winter",
        category: "Electronics",
        growth: 32.1,
        products: 8934,
      },
      {
        season: "Winter",
        category: "Home & Kitchen",
        growth: 28.7,
        products: 6789,
      },
    ],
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
  suspiciousSellersByCategory: {
    "Counterfeit Products": [
      {
        sellerId: "SUSPICIOUS1",
        sellerName: "QuickDeals Express",
        threatScore: 95,
        reason:
          "Multiple reports of counterfeit electronics, abnormal pricing patterns",
        category: "Electronics",
        flaggedDate: "2024-01-15",
      },
      {
        sellerId: "SUSPICIOUS2",
        sellerName: "BargainHub Central",
        threatScore: 87,
        reason:
          "Selling branded items at 70% below market price, new seller account",
        category: "Fashion",
        flaggedDate: "2024-01-14",
      },
    ],
    "Review Manipulation": [
      {
        sellerId: "SUSPICIOUS3",
        sellerName: "TechGadget Pro",
        threatScore: 82,
        reason:
          "Sudden spike in 5-star reviews, reviewer pattern analysis flagged",
        category: "Electronics",
        flaggedDate: "2024-01-13",
      },
      {
        sellerId: "SUSPICIOUS4",
        sellerName: "HomeEssentials Plus",
        threatScore: 78,
        reason: "Multiple products with identical review timestamps",
        category: "Home & Kitchen",
        flaggedDate: "2024-01-12",
      },
    ],
    "Policy Violations": [
      {
        sellerId: "SUSPICIOUS5",
        sellerName: "GlobalImports LLC",
        threatScore: 91,
        reason: "Restricted category violations, incomplete documentation",
        category: "Electronics",
        flaggedDate: "2024-01-11",
      },
    ],
  },
  salesTrends: [
    { month: "Jul", sales: 3200000, orders: 89000 },
    { month: "Aug", sales: 3450000, orders: 95000 },
    { month: "Sep", sales: 3800000, orders: 102000 },
    { month: "Oct", sales: 4100000, orders: 108000 },
    { month: "Nov", sales: 4600000, orders: 125000 },
    { month: "Dec", sales: 5200000, orders: 142000 },
  ],
  trustMetrics: [
    { category: "Electronics", trustScore: 72, improvement: 5.2 },
    { category: "Fashion", trustScore: 81, improvement: 8.1 },
    { category: "Home & Kitchen", trustScore: 85, improvement: 3.4 },
    { category: "Books", trustScore: 91, improvement: 2.1 },
    { category: "Sports", trustScore: 76, improvement: 6.8 },
  ],
};
// Mock data for Seller Dashboard
export const mockSellerDashboard: SellerDashboard = {
  sellerProfile: {
    id: "A2F1G2H3",
    sellerDisplayName: "Artisan's Guild",
    accountStatus: "Active",
    sellerStartDate: "2022-01-15T12:00:00Z",
  },
  kpis: {
    totalSales_30d: 15432.5,
    avgAuraScore: 89,
    positiveFeedback_90d: 99,
    totalProducts: 24,
    ordersThisMonth: 156,
    conversionRate: 3.2,
    avgOrderValue: 45.67,
    customerRetention: 78.5,
  },
  products: [
    {
      productId: "B08N5N4KCW",
      productTitle: "AuthenticCraft Hand-Stitched Leather Wallet",
      productAuraScore: 92,
      sales_30d: 234,
      revenue_30d: 7019.66,
      recommendations: [
        "Your AURA Score is excellent! Keep up the great work with quality and customer service.",
        "Consider adding more product images to showcase craftsmanship details.",
      ],
    },
    {
      productId: "B08ABCD34E",
      productTitle: "Organic Cotton T-Shirt - Comfortable Everyday Wear",
      productAuraScore: 75,
      sales_30d: 156,
      revenue_30d: 3898.44,
      recommendations: [
        "Add 2+ high-resolution images to improve your 'Listing Completeness' factor.",
        "Consider adding a product video to showcase fabric quality.",
        "Update product description with more detailed specifications and care instructions.",
        "Add size chart and fit guide to reduce returns.",
      ],
    },
    {
      productId: "B07EFGH56I",
      productTitle: "Stainless Steel Water Bottle - Insulated Design",
      productAuraScore: 83,
      sales_30d: 89,
      revenue_30d: 1690.11,
      recommendations: [
        "Great product performance! Consider expanding to similar products in the hydration category.",
        "Add customer Q&A section to improve engagement and address common questions.",
        "Include temperature retention test results to boost credibility.",
      ],
    },
    {
      productId: "B09NEWPROD1",
      productTitle: "Handcrafted Wooden Phone Stand",
      productAuraScore: 68,
      sales_30d: 45,
      revenue_30d: 824.55,
      recommendations: [
        "Improve product photography with lifestyle shots showing the stand in use.",
        "Add compatibility information for different phone sizes.",
        "Consider bundling with other desk accessories for higher order value.",
      ],
    },
  ],
  salesData: [
    { month: "Jan", sales: 12000, orders: 263 },
    { month: "Feb", sales: 13500, orders: 295 },
    { month: "Mar", sales: 15432, orders: 338 },
    { month: "Apr", sales: 14200, orders: 311 },
    { month: "May", sales: 16800, orders: 368 },
    { month: "Jun", sales: 18900, orders: 414 },
  ],
  recentOrders: [
    {
      id: "ORD001",
      product: "Leather Wallet",
      amount: 29.99,
      status: "Shipped",
      date: "2024-01-15",
    },
    {
      id: "ORD002",
      product: "Cotton T-Shirt",
      amount: 24.99,
      status: "Processing",
      date: "2024-01-15",
    },
    {
      id: "ORD003",
      product: "Water Bottle",
      amount: 18.99,
      status: "Delivered",
      date: "2024-01-14",
    },
    {
      id: "ORD004",
      product: "Phone Stand",
      amount: 18.99,
      status: "Shipped",
      date: "2024-01-14",
    },
    {
      id: "ORD005",
      product: "Leather Wallet",
      amount: 29.99,
      status: "Processing",
      date: "2024-01-13",
    },
  ],
};
// Additional mock data for enhanced features
export const mockNotifications = [
  {
    id: "NOTIF001",
    type: "success" as const,
    title: "Order Shipped",
    message: "Order #ORD001 has been shipped successfully",
    timestamp: "2024-01-15T10:30:00Z",
    read: false,
  },
  {
    id: "NOTIF002",
    type: "warning" as const,
    title: "Low Inventory",
    message: "Leather Wallet inventory is running low (5 units remaining)",
    timestamp: "2024-01-15T09:15:00Z",
    read: false,
  },
  {
    id: "NOTIF003",
    type: "info" as const,
    title: "AURA Score Update",
    message: "Your average AURA score has improved to 89",
    timestamp: "2024-01-14T16:45:00Z",
    read: true,
  },
];

export const mockCategories = [
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Books",
  "Sports & Outdoors",
  "Health & Beauty",
  "Toys & Games",
  "Automotive",
  "Garden & Outdoor",
  "Office Products",
];

export const mockPriceRanges = [
  { label: "Under $25", min: 0, max: 25 },
  { label: "$25 - $50", min: 25, max: 50 },
  { label: "$50 - $100", min: 50, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "Over $200", min: 200, max: Number.POSITIVE_INFINITY },
];

export const mockAuraScoreRanges = [
  { label: "Excellent (76-100)", min: 76, max: 100 },
  { label: "Good (40-75)", min: 40, max: 75 },
  { label: "Needs Improvement (0-39)", min: 0, max: 39 },
];
