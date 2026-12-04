import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";
import { BRANDS, Brand } from "@/data/siteData";

const dataDir = path.join(process.cwd(), "src", "data");
const brandsFilePath = path.join(dataDir, "brands.json");

export async function getBrands(): Promise<Brand[]> {
  try {
    const content = await readFile(brandsFilePath, "utf-8");
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Seed from initial BRANDS
  }

  try {
    await saveBrands(BRANDS);
  } catch (err) {
    console.error("Failed to seed brands.json:", err);
  }
  return BRANDS;
}

export async function saveBrands(brands: Brand[]): Promise<void> {
  await mkdir(dataDir, { recursive: true });
  await writeFile(brandsFilePath, JSON.stringify(brands, null, 2), "utf-8");
}
