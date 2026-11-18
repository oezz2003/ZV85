import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const productId = formData.get("productId") as string;

    // Here we can either invoke Whop SDK or redirect to the Whop hosted product link
    // For now, redirecting to the official Whop checkout for this boutique
    const checkoutUrl = `https://zv85.whop.site/checkout/${productId || "order"}`;
    
    return NextResponse.redirect(checkoutUrl, { status: 303 });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Unable to create payment session" }, { status: 500 });
  }
}
