import { NextResponse } from "next/server"
import { NextRequest } from "next/server"

export function middleware(request: NextRequest) {

  const token = request.cookies.get("auth-token")

  if (!token && !request.nextUrl.pathname.startsWith("/login")) {

    const loginUrl = new URL("/login", request.url)

    loginUrl.searchParams.set(
      "redirect",
      request.nextUrl.pathname
    )

    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}