import { NextResponse } from "next/server";
export async function POST() {
  return NextResponse.json({ error: "This legacy verification service is retired. Brochures are available on programme pages." }, { status: 410, headers: { "Cache-Control": "no-store" } });
}
