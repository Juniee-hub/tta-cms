// 로그인 관련 리다이렉팅 임시 중지-> 추후 해제 필요

import { NextRequest, NextResponse } from 'next/server';
import { parse } from 'cookie';

export async function middleware(req: NextRequest) {
    // const cookies = req.headers.get('cookie');
    // const token = cookies ? parse(cookies)['token'] : null; // Extract token from cookies
    // if (!token) {
    //     // If no token found, redirect to login page
    //     return NextResponse.redirect(new URL('/auth/login', req.url));
    // }
    // // If token exists, allow the request to continue
    // return NextResponse.next();
    return NextResponse.next();
}

// Middleware matcher configuration
export const config = {
    matcher: ['/', '/apps/:path*'], // Protect the home page and sub-paths of '/apps'
};
