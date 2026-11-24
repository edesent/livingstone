import { NextResponse } from "next/server";
import { getLiveStatus } from "@/lib/youtube";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export async function GET() {
  return NextResponse.json(await getLiveStatus());
}
