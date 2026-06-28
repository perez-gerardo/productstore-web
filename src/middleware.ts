import { NextRequest, NextResponse } from 'next/server';

// Rutas que requieren autenticación
const PROTECTED_ROUTES: Record<string, string[]> = {
  '/admin': ['ADMIN'],
};

// Rutas solo para NO autenticados
const AUTH_ROUTES = ['/login', '/register'];

function parseJwt(token: string): { rol?: string } | null {
  try {
    const base64 = token.split('.')[1];
    const json = Buffer.from(base64, 'base64').toString('utf-8');
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth_token')?.value;
  const user = token ? parseJwt(token) : null;

  // Si está en ruta de auth y ya está logueado → redirigir a home
  if (AUTH_ROUTES.some((r) => pathname.startsWith(r)) && user) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Verificar rutas protegidas
  for (const [route, roles] of Object.entries(PROTECTED_ROUTES)) {
    if (pathname.startsWith(route)) {
      if (!user) {
        return NextResponse.redirect(new URL('/login', request.url));
      }
      if (user.rol && !roles.includes(user.rol)) {
        return NextResponse.redirect(new URL('/', request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/login', '/register'],
};
