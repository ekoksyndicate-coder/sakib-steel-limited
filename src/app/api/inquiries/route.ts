import { NextResponse } from "next/server";
import { z } from "zod";

const inquirySchema = z.object({
  fullName: z.string().min(2).max(120),
  companyName: z.string().max(160).optional(),
  phone: z.string().min(6).max(30),
  email: z.string().email(),
  productSlug: z.string().min(1),
  quantityMt: z.number().positive().max(100000),
  location: z.string().min(2).max(200),
  message: z.string().max(1000).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid inquiry payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // In production, persist via Prisma: await prisma.orderInquiry.create({ data: parsed.data })
    return NextResponse.json(
      {
        status: "received",
        referenceId: `SSL-${Date.now().toString(36).toUpperCase()}`,
        inquiry: parsed.data,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Malformed JSON request" }, { status: 400 });
  }
}
