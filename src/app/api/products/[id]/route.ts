import { NextRequest, NextResponse } from "next/server";
import products from "@/data/products.json";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const productId = Number(id);

  // checking if id is valid
  if (Number.isNaN(productId)) {
    return NextResponse.json(
      { error: "Invalid product ID." },
      { status: 400 }
    );
  }

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return NextResponse.json(
      { error: "Product not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ product });
}
