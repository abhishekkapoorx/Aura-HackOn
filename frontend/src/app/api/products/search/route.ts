import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { ProductModel, type MongoProduct } from "@/lib/mongo-models"
import { mongoProductToProduct } from "@/lib/mongo-mappers"
import type { ProductsApiResponse } from "@/lib/types"

export async function GET(request: NextRequest): Promise<NextResponse<ProductsApiResponse>> {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const category = searchParams.get("category")
    const minPrice = searchParams.get("minPrice")
    const maxPrice = searchParams.get("maxPrice")
    const minAuraScore = searchParams.get("minAuraScore")

    // Validate query parameters
    if (minPrice && isNaN(Number(minPrice))) {
      return NextResponse.json({ error: "Invalid minPrice" }, { status: 400 })
    }

    if (maxPrice && isNaN(Number(maxPrice))) {
      return NextResponse.json({ error: "Invalid maxPrice" }, { status: 400 })
    }

    if (minAuraScore && isNaN(Number(minAuraScore))) {
      return NextResponse.json({ error: "Invalid minAuraScore" }, { status: 400 })
    }

    const filter: Record<string, unknown> = {}
    if (query) {
      filter.ProductTitle = { $regex: escapeRegularExpression(query) }
    }
    if (category) {
      filter.Category = category
    }
    if (minPrice) {
      filter["Price.Amount"] = { $gte: Number.parseFloat(minPrice) }
    }
    if (maxPrice) {
      const currentPriceFilter = filter["Price.Amount"] as Record<string, number> | undefined
      filter["Price.Amount"] = { ...currentPriceFilter, $lte: Number.parseFloat(maxPrice) }
    }
    if (minAuraScore) {
      filter.CurrentAuraScore = { $gte: Number.parseInt(minAuraScore) }
    }

    await connectToDatabase()
    const productsFromDatabase = await ProductModel.find(filter).lean().exec()
    const products = productsFromDatabase.map((item) =>
      mongoProductToProduct(item as MongoProduct),
    )

    return NextResponse.json({ data: products })
  } catch (error) {
    console.error("Error searching products:", error)
    return NextResponse.json({ error: "Failed to search products" }, { status: 500 })
  }

  function escapeRegularExpression(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  }
}
