import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const diagnostics: Record<string, unknown> = {
      ok: true,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
      databaseUrlPresent: Boolean(process.env.DATABASE_URL),
    };

    try {
      await prisma.$queryRaw`SELECT 1`;
      diagnostics.databaseConnection = "ok";
    } catch (error) {
      diagnostics.databaseConnection = "failed";
      diagnostics.databaseError =
        error instanceof Error ? error.message : String(error);
    }

    return NextResponse.json(diagnostics);
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

