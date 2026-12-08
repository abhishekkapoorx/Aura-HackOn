import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { ProductModel } from "@/lib/mongo-models";
import { mongoProductToProduct } from "@/lib/mongo-mappers";
import type { ProductsApiResponse } from "@/lib/types";

export async function GET(request: NextRequest): Promise<NextResponse<ProductsApiResponse>> {
  try {
    // get limit from query parameters if needed
    const searchParams = request.nextUrl.searchParams;
    const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!) : undefined;
    await connectToDatabase();
    const records = await ProductModel.find({})
      .limit(limit !== undefined ? limit : 100)
      .lean()
      .exec();
    const products = records.map(mongoProductToProduct);

    return NextResponse.json({ data: products });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
