import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getCategories, saveCategories } from "@/lib/categoriesStore";

const AUTH_COOKIE = "zv85_admin_token";
const TOKEN_VALUE = "authenticated_session_zv85";

function isAdminAuthenticated(req: NextRequest): boolean {
  const cookieHeader = req.headers.get("cookie") || "";
  return cookieHeader.includes(`${AUTH_COOKIE}=${TOKEN_VALUE}`);
}

export async function GET() {
  const categories = await getCategories();
  return NextResponse.json(categories);
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const formatted = String(body.name || "").trim().toUpperCase();
    if (!formatted) {
      return NextResponse.json({ error: "Category name is required" }, { status: 400 });
    }

    const categories = await getCategories();
    if (categories.includes(formatted)) {
      return NextResponse.json({ error: "Category already exists" }, { status: 400 });
    }

    const updated = [...categories, formatted];
    await saveCategories(updated);
    revalidatePath("/");

    return NextResponse.json({ success: true, categories: updated });
  } catch (error) {
    console.error("Create category error:", error);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdminAuthenticated(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const name = (searchParams.get("name") || "").trim().toUpperCase();
    if (!name) {
      return NextResponse.json({ error: "Category name is required" }, { status: 400 });
    }

    const categories = await getCategories();
    const updated = categories.filter((c) => c !== name);
    await saveCategories(updated);
    revalidatePath("/");

    return NextResponse.json({ success: true, categories: updated });
  } catch (error) {
    console.error("Delete category error:", error);
    return NextResponse.json({ error: "Failed to delete category" }, { status: 500 });
  }
}
