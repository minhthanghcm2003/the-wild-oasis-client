import { NextResponse } from 'next/server';
import { auth } from '@/app/_lib/auth';

export default auth((req) => {
  if (!req.auth) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
  return NextResponse.next();
});

export const config = {
  matcher: ['/account'],
};
