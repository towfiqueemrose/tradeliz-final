import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function middleware(req) {
  const url = req.nextUrl.clone();

  if (url.pathname === "/register") {
    try {
      const res = await fetch(`${API_URL}/api/admin/status`, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to check admin status");

      const data = await res.json();
      if (data.success && data.data.exists) {
        url.pathname = "/login";
        return NextResponse.redirect(url);
      }

      return NextResponse.next();
    } catch (err) {
      return NextResponse.next();
    }
  }

  if (url.pathname.startsWith("/admin")) {
    const token = req.cookies.get("admin_token")?.value;
    if (!token) {
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/register", "/admin/:path*"],
};
