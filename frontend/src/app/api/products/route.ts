import { NextRequest, NextResponse } from "next/server";
import { getDynamoClient, TABLE_NAME } from "@/lib/dynamodb";
import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import {
  DynamoProductItem,
  dynamoProductToProduct,
} from "@/lib/dynamodb-schemas";
import type { ProductsApiResponse } from "@/lib/types";

export async function GET(request: NextRequest): Promise<NextResponse<ProductsApiResponse>> {
  try {
    // get limit from query parameters if needed
    const searchParams = request.nextUrl.searchParams;
    const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!) : undefined;
    const dynamoClient = getDynamoClient();

    const command = new ScanCommand({
      TableName: TABLE_NAME,
      FilterExpression: "EntityType = :entityType",
      ExpressionAttributeValues: {
        ":entityType": "PRODUCT",
      },
      Limit: limit !== undefined ? limit : 100, // default limit to 100 if not specified
    });

    const result = await dynamoClient.send(command);

    if (!result.Items) {
      return NextResponse.json({ data: [] });
    }

    const products = result.Items.map((item) =>
      dynamoProductToProduct(item as DynamoProductItem)
    );

    return NextResponse.json({ data: products });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
