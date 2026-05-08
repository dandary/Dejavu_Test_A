import { NextResponse } from "next/server";

type BodyPayload = {
  fullName?: string;
  phone?: string;
  address?: string;
  email?: string;
  cart?: Record<string, number>;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BodyPayload;
    const name = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";

    const errors: string[] = [];
    if (name.length < 3) errors.push("fullName");
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) errors.push("phone");
    if (address.length < 5) errors.push("address");

    if (errors.length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const orderId = `VST-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    return NextResponse.json({
      ok: true,
      orderId,
      message: "Демо-заказ принят (без реальной оплаты и доставки).",
    });
  } catch {
    return NextResponse.json({ ok: false, errors: ["parse"] }, { status: 400 });
  }
}
