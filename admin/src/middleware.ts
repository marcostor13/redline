import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { COOKIE, verifyToken } from '@/lib/auth';

const PUBLIC = ['/login', '/api/auth/login'];

export async function middleware(req: NextRequest): Promise<NextResponse> {
  const { pathname } = req.nextUrl;

  const isLeadSubmit = pathname === '/api/leads' && (req.method === 'POST' || req.method === 'OPTIONS');
  const isPublic = PUBLIC.includes(pathname) || isLeadSubmit;
  if (isPublic) return NextResponse.next();

  const token = req.cookies.get(COOKIE)?.value;
  if (!token || !(await verifyToken(token))) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
