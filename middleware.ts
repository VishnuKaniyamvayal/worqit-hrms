import { NextResponse, type NextRequest } from "next/server";
import { tenants } from "./lib/tenants";
import { getToken } from "next-auth/jwt";
import { roleProtectedRoutes } from "./lib/roles";


const validTenants = Object.keys(tenants); // get all tenant ids

const publicPaths = ["/login"]

export async function middleware(request: NextRequest) {
    const hostName = request.headers.get("host")
    const tenant = hostName?.split(".")[0]
    const path = request.nextUrl.pathname
    // allow public paths
    if (publicPaths.includes(path)) {
        return NextResponse.next()
    }

    // Block invalid subdomains
    if (!tenant || !validTenants.includes(tenant)) {
        return new NextResponse('Not Found', { status: 404 })
    }
    // TODO: Change it to the .env
    // Block direct access to localhost
    if (hostName === 'localhost:3000') {
        return new NextResponse('Not Found', { status: 404 })
    }

    if (!tenant) {
        return new NextResponse(null, {
            status: 404,
            statusText: "Not Found"
        })
    }

    // verify the token 
    const token = await getToken({ req: request })

    if (!token) {
        return NextResponse.redirect(new URL('/login', request.url)) // not authenticated
    }

    //tenant mismatch
    if (token.tenantId !== tenant) {
        return new NextResponse('Unauthorized', { status: 403 })
    }

    // Role-based access check
    for (const [protectedPath, allowedRoles] of Object.entries(roleProtectedRoutes)) {
        if (path.startsWith(protectedPath) && !allowedRoles.includes(token.role)) {
            return new NextResponse('Unauthorized: Insufficient permissions', {
                status: 403
            });
        }
    }

    // add tenant to the headers
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set("x-tenant", tenant || "")

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        }
    })
}

export const config = {
    matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)'
}