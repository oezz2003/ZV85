import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "src", "data");
const partnersFilePath = path.join(dataDir, "partner_applications.json");

async function getApplications(): Promise<any[]> {
  try {
    const content = await readFile(partnersFilePath, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

async function saveApplications(apps: any[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(partnersFilePath, JSON.stringify(apps, null, 2), "utf-8");
}

export async function GET() {
  const apps = await getApplications();
  return NextResponse.json(apps);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, storeName, phone, email, category, instagram, inventorySize, message } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: "Name and phone are required" }, { status: 400 });
    }

    const apps = await getApplications();
    const newApp = {
      id: "app_" + Date.now(),
      name,
      storeName: storeName || "",
      phone,
      email: email || "",
      category: category || "Watches",
      instagram: instagram || "",
      inventorySize: inventorySize || "1-5 pieces",
      message: message || "",
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };

    apps.unshift(newApp);
    await saveApplications(apps);

    return NextResponse.json({ success: true, application: newApp });
  } catch (error) {
    console.error("Save partner application error:", error);
    return NextResponse.json({ error: "Failed to save application" }, { status: 500 });
  }
}
