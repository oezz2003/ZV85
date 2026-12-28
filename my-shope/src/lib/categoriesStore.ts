import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "src", "data");
const categoriesFilePath = path.join(dataDir, "categories.json");

export const DEFAULT_CATEGORIES = ["WATCHES", "BAGS", "ACCESSORIES", "JEWELRY"];

export async function getCategories(): Promise<string[]> {
  try {
    const content = await readFile(categoriesFilePath, "utf-8");
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((c) => String(c).trim().toUpperCase()).filter(Boolean);
    }
  } catch {
    // Seed from DEFAULT_CATEGORIES
  }

  try {
    await saveCategories(DEFAULT_CATEGORIES);
  } catch (err) {
    console.error("Failed to seed categories.json:", err);
  }
  return DEFAULT_CATEGORIES;
}

export async function saveCategories(categories: string[]): Promise<void> {
  await mkdir(dataDir, { recursive: true });
  await writeFile(categoriesFilePath, JSON.stringify(categories, null, 2), "utf-8");
}
