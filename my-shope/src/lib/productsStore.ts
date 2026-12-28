import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";
import { PRODUCTS, Product } from "@/data/siteData";

const dataDir = path.join(process.cwd(), "src", "data");
const productsFilePath = path.join(dataDir, "products.json");

export function formatProductPrice(raw: string): string {
  const trimmed = (raw || "").trim();
  const lower = trimmed.toLowerCase();
  if (!trimmed || lower === "contact us" || lower === "price on request") {
    return "Price on Request";
  }
  if (/^egp\s+/i.test(trimmed)) {
    return `EGP ${trimmed.replace(/^egp\s+/i, "").trim()}`;
  }
  const numeric = Number(trimmed.replace(/,/g, ""));
  if (!Number.isNaN(numeric) && numeric > 0) {
    return `EGP ${numeric.toLocaleString("en-US")}`;
  }
  return `EGP ${trimmed}`;
}

export async function getProducts(): Promise<Product[]> {
  try {
    const content = await readFile(productsFilePath, "utf-8");
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((p: Product) =>
        p.price && p.price.toLowerCase() === "contact us"
          ? { ...p, price: "Price on Request" }
          : p
      );
    }
  } catch {
    // File does not exist yet; seed from initial PRODUCTS
  }

  try {
    await saveProducts(PRODUCTS);
  } catch (err) {
    console.error("Failed to seed products.json:", err);
  }
  return PRODUCTS;
}

export async function saveProducts(products: Product[]): Promise<void> {
  await mkdir(dataDir, { recursive: true });
  await writeFile(productsFilePath, JSON.stringify(products, null, 2), "utf-8");
}
