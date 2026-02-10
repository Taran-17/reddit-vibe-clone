import { NextResponse } from "next/server";
import { getAuthTokenFromCookies, verifyAuthToken } from "@/lib/auth";

export async function GET() {
  try {
    const token = await getAuthTokenFromCookies();
    if (!token) {
      return NextResponse.json({ user: null });
    }
    const payload = verifyAuthToken(token);
    if (!payload) {
      return NextResponse.json({ user: null });
    }

    return NextResponse.json({
      user: { id: payload.sub, email: payload.email, username: payload.username },
    });
  } catch (err) {
    console.error("Auth me failed:", err);
    const message =
      err instanceof Error ? err.message : "Unexpected server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
