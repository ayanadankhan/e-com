import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const url = req.nextUrl;

  // Get hostname of request (e.g. demo.localhost:3000)
  const hostname = req.headers.get("host") || "";

  // Get the pathname of the request (e.g. /, /about, /store/demo)
  const path = url.pathname;

  // NextAuth token
  const token = await getToken({ req, secret: process.env.AUTH_SECRET });
  
  // Exclude static assets, API routes, and setup pages
  if (
    path.startsWith("/_next") ||
    path.startsWith("/api") ||
    path.match(/\.(png|jpg|jpeg|gif|svg|ico)$/) ||
    path === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // Multi-tenancy routing based on path segments
  // E.g., /store/demo -> slug is 'demo'
  // E.g., /admin/demo -> slug is 'demo'
  // E.g., /pos/demo -> slug is 'demo'

  const pathParts = path.split("/").filter(Boolean);
  const rootSegment = pathParts[0]; // 'store', 'admin', 'pos', 'login', etc.

  // Protect admin routes
  if (path.startsWith("/admin/")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    const tenantSlug = pathParts[1];

    // Tenant Isolation: Users can only access their own tenant, unless they are SUPER_ADMIN
    if (token.role !== "SUPER_ADMIN" && (token as any).tenantSlug !== tenantSlug) {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
    
    // RBAC: Cashiers can only access /admin/[slug]/orders, everything else redirects to POS
    if (token.role === "CASHIER") {
      const allowedPaths = [`/admin/${tenantSlug}/orders`];
      const isAllowed = allowedPaths.some(p => path === p || path.startsWith(`${p}/`));
      
      if (!isAllowed) {
        return NextResponse.redirect(new URL(`/pos/${tenantSlug}`, req.url));
      }
    }

    const headers = new Headers(req.headers);
    if (tenantSlug) {
      headers.set("x-tenant-slug", tenantSlug);
    }
    return NextResponse.next({
      request: { headers }
    });
  }

  // Protect POS routes
    if (path.startsWith("/pos/")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    const tenantSlug = pathParts[1];

    // Tenant Isolation: Users can only access their own tenant, unless they are SUPER_ADMIN
    if (token.role !== "SUPER_ADMIN" && (token as any).tenantSlug !== tenantSlug) {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
    const headers = new Headers(req.headers);
    if (tenantSlug) {
      headers.set("x-tenant-slug", tenantSlug);
    }
    return NextResponse.next({
      request: { headers }
    });
  }

  // Pass tenant slug to store pages via header
  if (path.startsWith("/store/")) {
    const tenantSlug = pathParts[1];
    const headers = new Headers(req.headers);
    if (tenantSlug) {
      headers.set("x-tenant-slug", tenantSlug);
    }
    
    // Protect checkout if not authenticated
    if (path.includes("/checkout") && !token) {
      const callbackUrl = encodeURIComponent(path);
      return NextResponse.redirect(new URL(`/login?callbackUrl=${callbackUrl}`, req.url));
    }
    
    return NextResponse.next({
      request: { headers }
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
