import { NextResponse } from "next/server";
import { STEEL_PRODUCTS } from "@/data/catalog";
import { getCached } from "@/lib/redis";

export async function GET() {
  const products = await getCached("products:all", 300, async () => STEEL_PRODUCTS);
  return NextResponse.json({ data: products });
}
