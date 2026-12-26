import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "sakib-steel-limited",
    timestamp: new Date().toISOString(),
  });
}
