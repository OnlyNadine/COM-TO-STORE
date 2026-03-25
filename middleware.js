import { NextResponse } from 'next/server';

export function middleware(request) {
  const url = request.nextUrl;
  const pathname = url.pathname;
  const search = url.search;

  const newUrl = `https://xiuscript.store${pathname}${search}`;

  return NextResponse.redirect(newUrl, 301);
}

export const config = {
  matcher: '/:path*',
};
