import { NextResponse } from "next/server";
import { getBearerToken, verifyAuthToken } from "@/lib/auth";

export async function GET(req: Request) {
  const token = getBearerToken(req);
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await verifyAuthToken(token);
  return NextResponse.json({ user });
}
