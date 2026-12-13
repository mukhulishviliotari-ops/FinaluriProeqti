import { NextResponse } from "next/server";
import { getAllProductData } from "@/lib/utils/getProductData";
import createProduct from "@/lib/utils/createProduct";
import editProduct from "@/lib/utils/editProduct";
import deleteProduct from "@/lib/utils/deleteProduct";
import validator from "@/lib/utils/validator";

export async function GET(req) {
  const searchParams = req.nextUrl.searchParams;
  const param = searchParams.get("category");

  const products = await getAllProductData(param);

  return NextResponse.json(products, {
    headers: { "Content-Type": "application/json" },
    status: 200,
  });
}

export async function POST(req) {
  try {
    const newProductData = await req.json();

    validator({ ...newProductData });

    const result = await createProduct({ ...newProductData });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}

export async function DELETE(req) {
  const searchParams = req.nextUrl.searchParams;
  const id = Number(searchParams.get("id"));
  try {
    const result = await deleteProduct(id);

    return NextResponse.json(result, { status: 410 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { id, title, description, category, price, image } = await req.json();
    validator({ title, description, category, price, image });

    const result = await editProduct(id, {
      title,
      description,
      category,
      price,
      image,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
