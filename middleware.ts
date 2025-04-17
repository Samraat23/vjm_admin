import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const pathName = request.nextUrl.pathname;
  const isPublicPath = pathName === '/' || pathName.startsWith('/auth');

  if (!pathName.startsWith('/api')) {
    try {
      const resSession = await fetch(
        process.env.NEXTAUTH_URL + '/api/auth/session',
        {
          headers: {
            'Content-Type': 'application/json',
            Cookie: request.headers.get('cookie') || ''
          },
          method: 'GET',
          cache: 'no-store'
        }
      );
      const session = await resSession.json();
      const loggedIn = Object.keys(session).length > 0 ? true : false;
      // Redirect logic
      if (loggedIn && isPublicPath) {
        // If user is signed in and trying to access login/register page,
        // redirect them to dashboard
        return NextResponse.redirect(
          new URL('/dashboard/overview', request.url)
        );
      }
      if (!isPublicPath && !loggedIn) {
        return NextResponse.redirect(new URL('/', process.env.NEXTAUTH_URL));
      }
    } catch (error: any) {
      console.error(error.stack);
      throw error;
      //return NextResponse.redirect(new URL('/login', process.env.NEXTAUTH_URL));
    }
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
