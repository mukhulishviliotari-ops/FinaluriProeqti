import { NextResponse } from "next/server";
import getSingleProduct from "@/lib/utils/getSingleProduct";

export async function GET(req, { params }) {
  const { id } = await params;
  const product = await getSingleProduct(id);
  return NextResponse.json(product[0]);
}

export async function PUT(req, { params }) {
  return NextResponse.json(
    { message: "Single Product Updated" },
    { status: 201 },
  );
}
