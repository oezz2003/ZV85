import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-whop-signature");

    // Process whop event
    const event = JSON.parse(rawBody);
    console.log("Whop Webhook received:", event.action || event.type);

    // E.g. when payment succeeds, we can update order status or notify via WhatsApp/Telegram
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return NextResponse.json({ error: "Webhook handling failed" }, { status: 400 });
  }
}
