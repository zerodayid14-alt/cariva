import { withAuth } from 'next-auth/middleware';

export const middleware = withAuth(
  function middleware(req) {
    // Bisa add custom logic di sini
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // /admin routes butuh token
        if (req.nextUrl.pathname.startsWith('/admin')) {
          return !!token && token.role === 'ADMIN';
        }
        return true;
      },
    },
  }
);

export const config = {
  matcher: ['/admin/:path*'],
};
