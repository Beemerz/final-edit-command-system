import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
export async function GET() { return NextResponse.json(await prisma.releasePost.findMany({ include: { idea: true }, orderBy: { updatedAt: 'desc' } })); }
export async function POST(req: Request) { const body = await req.json(); return NextResponse.json(await prisma.releasePost.create({ data: body })); }
