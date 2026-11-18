import { NextResponse } from "next/server";

// Hardcoded or env credentials (can be overridden via environment variables)
const ADMIN_USER = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASS = process.env.ADMIN_PASSWORD || "zv85vip2026";
const AUTH_COOKIE = "zv85_admin_token";
const TOKEN_VALUE = "authenticated_session_zv85";

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    if (username === ADMIN_USER && password === ADMIN_PASS) {
      const response = NextResponse.json({ success: true, message: "Authenticated" });
      
      // Set secure HTTP-only cookie
      response.cookies.set({
        name: AUTH_COOKIE,
        value: TOKEN_VALUE,
        httpOnly: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        sameSite: "lax",
      });

      return response;
    }

    return NextResponse.json({ success: false, error: "Invalid username or password" }, { status: 401 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  // Check auth status
  const cookieHeader = req.headers.get("cookie") || "";
  const isAuthenticated = cookieHeader.includes(`${AUTH_COOKIE}=${TOKEN_VALUE}`);
  return NextResponse.json({ authenticated: isAuthenticated });
}

export async function DELETE() {
  // Logout
  const response = NextResponse.json({ success: true, message: "Logged out" });
  response.cookies.delete(AUTH_COOKIE);
  return response;
}
