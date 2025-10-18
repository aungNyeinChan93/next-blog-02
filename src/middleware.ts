import { NextRequest, NextResponse } from "next/server";
import { getServerSession, ServerSession } from "./features/auth/auth-actions";

const PUBLIC_ROUTES = [
    '/sign-in',
    '/sign-up',
];

const AUTH_ROUTES = [
    '/user',
    '/profile',
];

const ADMIN_ROUTES = [
    '/admin',
    '/admin-dashbord'
]

export async function middleware(request: NextRequest) {

    const isPublicRoutes = PUBLIC_ROUTES.some(r => request.nextUrl.pathname.startsWith(r))
    const isAuthRoutes = AUTH_ROUTES.some(r => request.nextUrl.pathname.startsWith(r))
    const isAdminRoutes = ADMIN_ROUTES.some(r => request.nextUrl.pathname.startsWith(r))
    const session: ServerSession = await getServerSession();

    if (isPublicRoutes && session) {
        return NextResponse.redirect(new URL('/', request.url))
    }
    if (isAuthRoutes && !session) {
        return NextResponse.redirect(new URL('/sign-in', request.url))
    }
    if (isAdminRoutes && session?.user?.role !== 'admin') {
        return NextResponse.redirect(new URL('/sign-in', request.url))
    }
    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico).*)',
    ]
}