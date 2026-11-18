import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "src", "data");
const submissionsFilePath = path.join(dataDir, "sell_submissions.json");

async function getSubmissions(): Promise<any[]> {
  try {
    const content = await readFile(submissionsFilePath, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

async function saveSubmissions(data: any[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(submissionsFilePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
  const data = await getSubmissions();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, phone, category, brand, model, inclusions, desiredPrice, images } = body;

    if (!fullName || !phone) {
      return NextResponse.json({ error: "Name and phone are required" }, { status: 400 });
    }

    const submissions = await getSubmissions();
    const newSubmission = {
      id: "sell_" + Date.now(),
      fullName,
      phone,
      category: category || "Horology (Watches)",
      brand: brand || "",
      model: model || "",
      inclusions: inclusions || "Piece Only",
      desiredPrice: desiredPrice || "",
      images: images || [],
      status: "PENDING_REVIEW",
      createdAt: new Date().toISOString(),
    };

    submissions.unshift(newSubmission);
    await saveSubmissions(submissions);

    return NextResponse.json({ success: true, submission: newSubmission });
  } catch (error) {
    console.error("Save sell submission error:", error);
    return NextResponse.json({ error: "Failed to save submission" }, { status: 500 });
  }
}
