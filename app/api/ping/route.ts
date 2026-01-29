// app/api/heavy/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const start = Date.now();

  // Simulate heavy CPU work
  for (let i = 0; i < 1e8; i++) {
    Math.sqrt(i);
  }

  return NextResponse.json({
    status: "done",
    processingTimeMs: Date.now() - start,
  });
}
