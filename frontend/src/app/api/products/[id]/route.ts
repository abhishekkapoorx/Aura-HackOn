import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { ProductModel } from "@/lib/mongo-models"
import { mongoProductToProductDetail } from "@/lib/mongo-mappers"
import type { ProductDetailApiResponse } from "@/lib/types"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse<ProductDetailApiResponse>> {
  try {
    const { id } = await params

    // handling malformed IDs
    if (!id || id.length < 3) {
      return NextResponse.json({ error: "Invalid product ID" }, { status: 400 })
    }

    await connectToDatabase()
    const product = await ProductModel.findOne({ ProductId: id }).lean().exec()

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    const productDetail = mongoProductToProductDetail(product)

    return NextResponse.json({ data: productDetail })
  } catch (error) {
    console.error("Error fetching product detail:", error)
    return NextResponse.json({ error: "Failed to fetch product detail" }, { status: 500 })
  }
}
