import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from './src/lib/auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Public paths that don't need authentication
  const publicPaths = ['/auth/login', '/api/auth/login'];
  const isPublicPath = publicPaths.some(path => pathname.startsWith(path));

  // Protected paths
  const protectedPaths = ['/admin'];
  const isProtectedPath = protectedPaths.some(path => pathname.startsWith(path));

  if (isProtectedPath) {
    // For protected routes, we need to verify the token
    try {
      const token = request.cookies.get('auth-token')?.value;
      
      if (!token) {
        return NextResponse.redirect(new URL('/auth/login', request.url));
      }

      // Token exists, let it through (verification happens server-side)
      return NextResponse.next();
    } catch (error) {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
  }

  if (isPublicPath) {
    // Check if user is already logged in
    const token = request.cookies.get('auth-token')?.value;
    if (token && pathname === '/auth/login') {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/auth/login'],
};
