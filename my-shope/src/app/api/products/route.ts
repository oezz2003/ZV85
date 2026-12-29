import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getProducts, saveProducts, formatProductPrice } from "@/lib/productsStore";
import { Product, ProductVariant, ProductSpec } from "@/data/siteData";

function normalizeSpecs(raw: unknown): ProductSpec[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const cleaned: ProductSpec[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const s = item as Record<string, unknown>;
    const label = String(s.label || "").trim();
    const value = String(s.value || "").trim();
    if (!label || !value) continue;
    cleaned.push({ label, value });
  }
  return cleaned.length > 0 ? cleaned : undefined;
}

function normalizeVariants(raw: unknown): ProductVariant[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const cleaned: ProductVariant[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const v = item as Record<string, unknown>;
    const label = String(v.label || "").trim();
    if (!label) continue;
    const type: "SIZE" | "COLOR" = v.type === "COLOR" ? "COLOR" : "SIZE";
    const priceRaw = String(v.price || "").trim();
    const images = Array.isArray(v.images)
      ? v.images.map((u) => String(u || "").trim()).filter(Boolean)
      : undefined;
    cleaned.push({
      id: String(v.id || `var_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`),
      type,
      label,
      colorHex: type === "COLOR" && v.colorHex ? String(v.colorHex).trim() : undefined,
      price: priceRaw ? formatProductPrice(priceRaw) : undefined,
      images: images && images.length > 0 ? images : undefined,
    });
  }
  return cleaned.length > 0 ? cleaned : undefined;
}

const AUTH_COOKIE = "zv85_admin_token";
const TOKEN_VALUE = "authenticated_session_zv85";

function isAdminAuthenticated(req: NextRequest): boolean {
  const cookieHeader = req.headers.get("cookie") || "";
  return cookieHeader.includes(`${AUTH_COOKIE}=${TOKEN_VALUE}`);
}

function revalidateProductRoutes(href?: string) {
  revalidatePath("/");
  revalidatePath("/collections/all");
  revalidatePath("/collections/watches");
  revalidatePath("/collections/bags");
  if (href) {
    revalidatePath(href);
  }
}

export async function GET() {
  const products = await getProducts();
  return NextResponse.json(products);
}

function parseNumericPrice(price?: string): number | null {
  if (!price) return null;
  const cleaned = price.replace(/[^0-9.]/g, "");
  if (!cleaned) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function computeDiscountPercent(retailPrice?: string, ourPrice?: string, explicit?: unknown): number | undefined {
  if (explicit !== undefined && explicit !== null && String(explicit).trim() !== "") {
    const n = Number(explicit);
    if (Number.isFinite(n) && n > 0 && n < 100) return Math.round(n);
  }
  const retail = parseNumericPrice(retailPrice);
  const current = parseNumericPrice(ourPrice);
  if (retail && current && retail > current) {
    return Math.round(((retail - current) / retail) * 100);
  }
  return undefined;
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { name, brand, category, price, retailPrice, discountPercent, image, images, description, variants, specs, isPreOwned } = body;

    if (!name || !String(name).trim()) {
      return NextResponse.json({ error: "Product name is required" }, { status: 400 });
    }

    const products = await getProducts();
    const baseSlug = String(name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `piece-${Date.now()}`;

    let id = baseSlug;
    if (products.some((p) => p.id === id)) {
      id = `${baseSlug}-${Date.now().toString().slice(-4)}`;
    }

    const cleanImages = Array.isArray(images)
      ? images.map((u: unknown) => String(u || "").trim()).filter(Boolean)
      : [];
    const primaryImage =
      cleanImages[0] ||
      String(image || "").trim() ||
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800";

    const formattedPrice = formatProductPrice(String(price || "Price on Request"));
    const formattedRetailPrice =
      retailPrice && String(retailPrice).trim()
        ? formatProductPrice(String(retailPrice))
        : undefined;
    const finalDiscount = computeDiscountPercent(formattedRetailPrice, formattedPrice, discountPercent);

    const newProduct: Product = {
      id,
      name: String(name).trim(),
      brand: String(brand || "Boutique Selection").trim(),
      category: (category || "WATCHES") as Product["category"],
      price: formattedPrice,
      retailPrice: formattedRetailPrice && formattedRetailPrice !== "Price on Request" ? formattedRetailPrice : undefined,
      discountPercent: finalDiscount,
      href: `/products/${id}`,
      image: primaryImage,
      images: cleanImages.length > 0 ? cleanImages : [primaryImage],
      description: description ? String(description).trim() : undefined,
      variants: normalizeVariants(variants),
      specs: normalizeSpecs(specs),
      isPreOwned: Boolean(isPreOwned),
    };

    const updated = [newProduct, ...products];
    await saveProducts(updated);
    revalidateProductRoutes(newProduct.href);

    return NextResponse.json({ success: true, product: newProduct, products: updated });
  } catch (error) {
    console.error("Create product error:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  if (!isAdminAuthenticated(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id, name, brand, category, price, retailPrice, discountPercent, image, images, description, variants, specs, isPreOwned } = body;

    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const products = await getProducts();
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const existing = products[index];
    const cleanImages = Array.isArray(images)
      ? images.map((u: unknown) => String(u || "").trim()).filter(Boolean)
      : existing.images;
    const nextPrimaryImage =
      (cleanImages && cleanImages[0]) ||
      (image !== undefined ? String(image).trim() || existing.image : existing.image);

    const nextPrice = price !== undefined ? formatProductPrice(String(price)) : existing.price;
    const nextRetailRaw =
      retailPrice !== undefined
        ? String(retailPrice).trim()
          ? formatProductPrice(String(retailPrice))
          : undefined
        : existing.retailPrice;
    const nextRetailPrice =
      nextRetailRaw && nextRetailRaw !== "Price on Request" ? nextRetailRaw : undefined;
    const nextDiscount = computeDiscountPercent(
      nextRetailPrice,
      nextPrice,
      discountPercent !== undefined ? discountPercent : undefined
    );

    const updatedProduct: Product = {
      ...existing,
      name: name !== undefined ? String(name).trim() : existing.name,
      brand: brand !== undefined ? String(brand).trim() : existing.brand,
      category: (category !== undefined ? category : existing.category) as Product["category"],
      price: nextPrice,
      retailPrice: nextRetailPrice,
      discountPercent: nextDiscount,
      image: nextPrimaryImage,
      images: cleanImages && cleanImages.length > 0 ? cleanImages : [nextPrimaryImage],
      description:
        description !== undefined
          ? String(description).trim() || undefined
          : existing.description,
      variants: variants !== undefined ? normalizeVariants(variants) : existing.variants,
      specs: specs !== undefined ? normalizeSpecs(specs) : existing.specs,
      isPreOwned: isPreOwned !== undefined ? Boolean(isPreOwned) : existing.isPreOwned,
    };

    const updated = [...products];
    updated[index] = updatedProduct;
    await saveProducts(updated);
    revalidateProductRoutes(updatedProduct.href);

    return NextResponse.json({ success: true, product: updatedProduct, products: updated });
  } catch (error) {
    console.error("Update product error:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdminAuthenticated(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    let id = searchParams.get("id");

    if (!id) {
      const body = await req.json().catch(() => ({}));
      id = body.id;
    }

    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const products = await getProducts();
    const target = products.find((p) => p.id === id);
    if (!target) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const updated = products.filter((p) => p.id !== id);
    await saveProducts(updated);
    revalidateProductRoutes(target.href);

    return NextResponse.json({ success: true, products: updated });
  } catch (error) {
    console.error("Delete product error:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
