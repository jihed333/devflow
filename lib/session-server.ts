import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

export interface User {
    id: string;
    name: string;
    email: string;
    role?: string;
}

export interface Session {
    user: User;
    exp: number;
}

// Server-side session functions
export async function getSession(): Promise<Session | null> {
    try {
        const cookieStore = await cookies();
        const sessionToken = cookieStore.get('session_token')?.value;
        const sessionData = cookieStore.get('session_data')?.value;

        if (!sessionToken && !sessionData) {
            return null;
        }

        let session: Session;

        // Try session_data first (non-httpOnly cookie for client-side access)
        if (sessionData) {
            session = JSON.parse(decodeURIComponent(sessionData));
        } else if (sessionToken) {
            // Fallback to session_token (httpOnly cookie)
            session = JSON.parse(atob(sessionToken));
        } else {
            return null;
        }

        // Check if session is expired
        if (session.exp < Date.now()) {
            return null;
        }

        return session;
    } catch (error) {
        console.error('Error getting session:', error);
        return null;
    }
}

export async function getUser(): Promise<User | null> {
    const session = await getSession();
    return session?.user || null;
}

// Server-side session validation
export async function validateSession(request?: NextRequest): Promise<Session | null> {
    try {
        const cookieStore = request ? request.cookies : cookies();
        const sessionToken = cookieStore.get('session_token')?.value;
        const sessionData = cookieStore.get('session_data')?.value;

        if (!sessionToken && !sessionData) {
            return null;
        }

        let session: Session;

        // Try session_data first (non-httpOnly cookie for client-side access)
        if (sessionData) {
            session = JSON.parse(decodeURIComponent(sessionData));
        } else if (sessionToken) {
            // Fallback to session_token (httpOnly cookie)
            session = JSON.parse(atob(sessionToken));
        } else {
            return null;
        }

        // Check if session is expired
        if (session.exp < Date.now()) {
            return null;
        }

        return session;
    } catch (error) {
        console.error('Session validation error:', error);
        return null;
    }
} 