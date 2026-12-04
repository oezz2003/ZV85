import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getBrands, saveBrands } from "@/lib/brandsStore";
import { getProducts, saveProducts } from "@/lib/productsStore";
import { Brand } from "@/data/siteData";

const AUTH_COOKIE = "zv85_admin_token";
const TOKEN_VALUE = "authenticated_session_zv85";

function isAdminAuthenticated(req: NextRequest): boolean {
  const cookieHeader = req.headers.get("cookie") || "";
  return cookieHeader.includes(`${AUTH_COOKIE}=${TOKEN_VALUE}`);
}

export async function GET() {
  const brands = await getBrands();
  return NextResponse.json(brands);
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { name, image, href, count } = body;

    if (!name || !String(name).trim()) {
      return NextResponse.json({ error: "Brand name is required" }, { status: 400 });
    }

    const brands = await getBrands();
    const trimmedName = String(name).trim();

    if (brands.some((b) => b.name.toLowerCase() === trimmedName.toLowerCase())) {
      return NextResponse.json({ error: "Brand already exists" }, { status: 400 });
    }

    const newBrand: Brand = {
      name: trimmedName,
      count: count ? String(count).trim() : "0 pieces in now",
      image:
        String(image || "").trim() ||
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800",
      href: String(href || "").trim() || "/collections/all",
    };

    const updated = [...brands, newBrand];
    await saveBrands(updated);
    revalidatePath("/");

    return NextResponse.json({ success: true, brand: newBrand, brands: updated });
  } catch (error) {
    console.error("Create brand error:", error);
    return NextResponse.json({ error: "Failed to create brand" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  if (!isAdminAuthenticated(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { originalName, name, image, href, count } = body;

    const targetKey = (originalName || name || "").trim();
    if (!targetKey) {
      return NextResponse.json({ error: "Brand name is required" }, { status: 400 });
    }

    const brands = await getBrands();
    const index = brands.findIndex(
      (b) => b.name.toLowerCase() === targetKey.toLowerCase()
    );

    if (index === -1) {
      return NextResponse.json({ error: "Brand not found" }, { status: 404 });
    }

    const existing = brands[index];
    const newName = name !== undefined ? String(name).trim() || existing.name : existing.name;

    const updatedBrand: Brand = {
      name: newName,
      image: image !== undefined ? String(image).trim() || existing.image : existing.image,
      href: href !== undefined ? String(href).trim() || existing.href : existing.href,
      count: count !== undefined ? String(count).trim() || existing.count : existing.count,
    };

    const updated = [...brands];
    updated[index] = updatedBrand;
    await saveBrands(updated);

    // If brand was renamed, update linked products so they stay connected
    if (newName !== existing.name) {
      const products = await getProducts();
      let changed = false;
      const updatedProducts = products.map((p) => {
        if (p.brand.toLowerCase() === existing.name.toLowerCase()) {
          changed = true;
          return { ...p, brand: newName };
        }
        return p;
      });
      if (changed) {
        await saveProducts(updatedProducts);
        revalidatePath("/collections/all");
        revalidatePath("/collections/watches");
        revalidatePath("/collections/bags");
      }
    }

    revalidatePath("/");
    return NextResponse.json({ success: true, brand: updatedBrand, brands: updated });
  } catch (error) {
    console.error("Update brand error:", error);
    return NextResponse.json({ error: "Failed to update brand" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdminAuthenticated(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const name = searchParams.get("name");

    if (!name) {
      return NextResponse.json({ error: "Brand name is required" }, { status: 400 });
    }

    const brands = await getBrands();
    const updated = brands.filter((b) => b.name.toLowerCase() !== name.toLowerCase());
    await saveBrands(updated);
    revalidatePath("/");

    return NextResponse.json({ success: true, brands: updated });
  } catch (error) {
    console.error("Delete brand error:", error);
    return NextResponse.json({ error: "Failed to delete brand" }, { status: 500 });
  }
}
