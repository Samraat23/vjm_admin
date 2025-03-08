import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isPublicPath = path === '/' || path.startsWith('/auth');

  // Get the token from cookies to determine if the user is authenticated
  const token =
    request.cookies.get('next-auth.session-token')?.value ||
    request.cookies.get('__Secure-next-auth.session-token')?.value ||
    '';

  // Redirect authenticated users away from public paths to the dashboard
  if (isPublicPath && token) {
    return NextResponse.redirect(
      new URL('/dashboard/overview', request.nextUrl)
    );
  }

  // Redirect unauthenticated users from protected paths to the login page
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL('/', request.nextUrl));
  }

  // Continue with the request if no redirection is needed
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/dashboard/:path*', // Protecting the dashboard and all its subpaths
    '/auth/signin',
    '/auth/signup'
  ]
};
