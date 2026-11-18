import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "src", "data");
const leadsFilePath = path.join(dataDir, "leads.json");

async function getLeads(): Promise<any[]> {
  try {
    const content = await readFile(leadsFilePath, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

async function saveLeads(leads: any[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(leadsFilePath, JSON.stringify(leads, null, 2), "utf-8");
}

export async function GET() {
  const leads = await getLeads();
  return NextResponse.json(leads);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, interests, source } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const leads = await getLeads();
    const newLead = {
      id: "lead_" + Date.now(),
      email,
      interests: interests || [],
      source: source || "welcome_popup",
      createdAt: new Date().toISOString(),
    };

    leads.unshift(newLead);
    await saveLeads(leads);

    return NextResponse.json({ success: true, lead: newLead });
  } catch (error) {
    console.error("Save lead error:", error);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }
}
