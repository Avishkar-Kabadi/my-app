import { NextResponse, NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

export default function middleware(request: NextRequest) {

  const authToken = request.cookies.get('auth-token')?.value;
  let isAuthenticated = false;
  let payload: any = null;

  if (authToken) {
    try {
      payload = jwt.verify(authToken, `${process.env.JWT_SECRET}`);
      isAuthenticated = true;
    } catch (err) {
      isAuthenticated = false;
      payload = null;
    }
  }

  const publicPaths = ['/auth'];
  const isPublicPath = publicPaths.includes(request.nextUrl.pathname);

  if (!isPublicPath && !isAuthenticated) {
    return NextResponse.redirect(new URL('/auth', request.nextUrl));
  }

  if (isPublicPath && isAuthenticated) {
    return NextResponse.redirect(new URL('/', request.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/profile', '/dashboard', '/auth', '/register'],
};
