import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const MAINTENANCE = process.env.MAINTENANCE_MODE === '1';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!MAINTENANCE) return NextResponse.next();

  // allow maintenance page itself, Next internals, and public files
  if (
    pathname.startsWith('/maintenance') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/favicon.ico' ||
    pathname.endsWith('.png') ||
    pathname.endsWith('.jpg') ||
    pathname.endsWith('.jpeg') ||
    pathname.endsWith('.webp') ||
    pathname.endsWith('.svg') ||
    pathname.endsWith('.ico') ||
    pathname.endsWith('.txt') ||
    pathname.endsWith('.xml')
  ) {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = '/maintenance';
  url.search = '';
  return NextResponse.rewrite(url);
}

export const config = {
  // Dev / prod ともに `/_next/*` は middleware を通さない（JS/CSS の 404 や途中切断を防ぐ）
  matcher: ['/((?!_next/).*)'],
};

