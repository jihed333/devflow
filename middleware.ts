import { validateSession } from '@/lib/session-server';
import { NextRequest, NextResponse } from 'next/server';

interface Session {
    user: {
        id: string;
        name: string;
        email: string;
        role?: string;
    };
    exp: number;
}

// Check if user has required role
function hasRequiredRole(userRole: string | undefined, requiredRole: string): boolean {
    if (!userRole) return false;

    // Map OpenProject roles: 'admin' = manager, 'user' = developer
    const roleMapping: { [key: string]: string } = {
        'admin': 'manager',
        'user': 'developer'
    };

    const mappedUserRole = roleMapping[userRole] || userRole;

    // Admin/Manager has access to everything
    if (mappedUserRole === 'manager') return true;

    // User/Developer can access developer routes
    if (mappedUserRole === 'developer' && requiredRole === 'developer') return true;

    return false;
}

export async function middleware(request: NextRequest) {
    // Bypass authentication in development mode
    if (process.env.NODE_ENV === 'development') {
        return NextResponse.next();
    }

    const { pathname } = request.nextUrl;
    const session = await validateSession(request);
    const isAuthenticated = !!session;

    console.log('Middleware:', {
        pathname,
        isAuthenticated,
        userRole: session?.user?.role,
        userEmail: session?.user?.email
    });

    // Public routes that don't require authentication
    const publicRoutes = ['/login', '/login/callback', '/api/auth/callback', '/api/auth/logout'];
    const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));

    // API routes (allow all)
    if (pathname.startsWith('/api/')) {
        return NextResponse.next();
    }

    // Static files and Next.js internal routes
    if (pathname.startsWith('/_next/') ||
        pathname.startsWith('/favicon.ico') ||
        pathname.startsWith('/placeholder.svg')) {
        return NextResponse.next();
    }

    // Handle login page
    if (pathname === '/login') {
        if (isAuthenticated) {
            // User is already logged in, redirect to appropriate dashboard
            const userRole = session.user.role;
            if (userRole === 'admin') {
                return NextResponse.redirect(new URL('/manager', request.url));
            } else {
                return NextResponse.redirect(new URL('/dashboard', request.url));
            }
        }
        // User is not logged in, allow access to login page
        return NextResponse.next();
    }

    // Handle OAuth callback - allow without authentication
    if (pathname === '/login/callback') {
        return NextResponse.next();
    }

    // Handle logout API - allow without authentication
    if (pathname === '/api/auth/logout') {
        return NextResponse.next();
    }

    // Handle manager dashboard
    if (pathname.startsWith('/manager')) {
        if (!isAuthenticated) {
            return NextResponse.redirect(new URL('/login', request.url));
        }

        if (!hasRequiredRole(session.user.role, 'manager')) {
            // User doesn't have manager role, return 404
            return new NextResponse('Not Found', { status: 404 });
        }

        return NextResponse.next();
    }

    // Handle root path (public landing page)
    if (pathname === '/') {
        // Always allow access to landing page
        return NextResponse.next();
    }

    // For any other routes, require authentication
    if (!isAuthenticated) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};