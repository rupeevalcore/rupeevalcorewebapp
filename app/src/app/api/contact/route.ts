import { NextResponse } from "next/server";
export async function POST() {
  return NextResponse.json({ success: false, error: "This legacy contact endpoint is retired. Use the enquiry form on the Contact page." }, { status: 410, headers: { "Cache-Control": "no-store" } });
}
