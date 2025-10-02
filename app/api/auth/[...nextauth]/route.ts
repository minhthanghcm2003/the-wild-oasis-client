import NextAuth from 'next-auth';
import { authConfig } from '@/app/_lib/auth'; 

export const {
  handlers: { GET, POST },
} = NextAuth(authConfig);
