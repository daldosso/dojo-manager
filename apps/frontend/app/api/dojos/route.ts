import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@dojo-manager/db";

export async function GET() {
  try {
    const dojos = await prisma.dojo.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
    });
    return NextResponse.json(dojos);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, city, country } = body ?? {};

    if (!name) {
      return NextResponse.json(
        { error: "name is required" },
        { status: 400 },
      );
    }

    const dojo = await prisma.dojo.create({
      data: { name, city, country },
    });

    return NextResponse.json(dojo, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

