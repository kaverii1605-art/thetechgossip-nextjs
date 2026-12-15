
import { NextResponse } from "next/server";
import { getResources } from "@/lib/resources";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const resources = await getResources();
    return NextResponse.json(resources);
  } catch (error) {
    console.error("Resources API error:", error);

    return NextResponse.json(
      { message: "Unable to load resources" },
      { status: 500 }
    );
  }
}
