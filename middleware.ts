// // middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt'; // Assuming NextAuth is used for session handling

export default async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // Protect dashboard and other private routes
    if (pathname.startsWith('/')) {
        const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

        if (!token) {
            return NextResponse.redirect(new URL('/auth/login', req.url));
        }
    }

    return NextResponse.next();
}

// Middleware matcher configuration to specify the routes to protect
export const config = {
    matcher: ['/apps/:path*', '/'],
};
