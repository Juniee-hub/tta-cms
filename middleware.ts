// middleware.ts
import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt'; // Assuming NextAuth is used for session handling

// List of paths that require authentication
const protectedPaths = ['/apps', '/'];

export default async function middleware(req) {
    const { pathname } = req.nextUrl;

    // Check if the requested path is in the list of protected routes
    if (protectedPaths.some((path) => pathname.startsWith(path))) {
        // Retrieve token (session) using NextAuth's `getToken` function
        const token = await getToken({ req });

        // If no token found, redirect to login page with original URL as a callback
        if (!token) {
            const loginUrl = new URL('/auth/login', req.url);
            // loginUrl.searchParams.set('callbackUrl', req.nextUrl.pathname);
            return NextResponse.redirect(loginUrl);
        }
    }

    // Continue with the request if authentication is valid
    return NextResponse.next();
}

// Middleware matcher configuration to specify the routes to protect
export const config = {
    matcher: ['/apps/:path*', '/'],
};
