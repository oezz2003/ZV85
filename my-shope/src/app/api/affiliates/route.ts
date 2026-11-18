import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "src", "data");
const affiliatesFilePath = path.join(dataDir, "affiliate_applications.json");

async function getAffiliates(): Promise<any[]> {
  try {
    const content = await readFile(affiliatesFilePath, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

async function saveAffiliates(data: any[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(affiliatesFilePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
  const data = await getAffiliates();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      phone,
      email,
      instagramUsername,
      tiktokUsername,
      otherSocialProfiles,
      totalFollowers,
      contentType,
      audienceLocation,
      previousExperience,
      promotionStrategy,
      reasonToJoin,
      audienceLuxuryInterest,
    } = body;

    if (!fullName || !phone) {
      return NextResponse.json(
        { error: "Full name and WhatsApp / Phone are required" },
        { status: 400 }
      );
    }

    const applications = await getAffiliates();
    const newApplication = {
      id: "aff_" + Date.now(),
      fullName,
      phone,
      email: email || "",
      instagramUsername: instagramUsername || "",
      tiktokUsername: tiktokUsername || "",
      otherSocialProfiles: otherSocialProfiles || "",
      totalFollowers: totalFollowers || "",
      contentType: contentType || "",
      audienceLocation: audienceLocation || "",
      previousExperience: previousExperience || "",
      promotionStrategy: promotionStrategy || "",
      reasonToJoin: reasonToJoin || "",
      audienceLuxuryInterest: audienceLuxuryInterest || "",
      status: "PENDING_REVIEW",
      createdAt: new Date().toISOString(),
    };

    applications.unshift(newApplication);
    await saveAffiliates(applications);

    return NextResponse.json({ success: true, application: newApplication });
  } catch (error) {
    console.error("Save affiliate application error:", error);
    return NextResponse.json(
      { error: "Failed to save affiliate application" },
      { status: 500 }
    );
  }
}
