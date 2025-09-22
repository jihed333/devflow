import { useEffect, useState } from 'react';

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

// Client-side session functions
export function getClientSession(): Session | null {
    if (typeof window === 'undefined') {
        return null;
    }

    try {
        // For client-side, we'll use localStorage as a fallback
        const sessionData = localStorage.getItem('session_data');
        if (!sessionData) {
            return null;
        }

        const session = JSON.parse(sessionData);

        // Check if session is expired
        if (session.exp < Date.now()) {
            localStorage.removeItem('session_data');
            return null;
        }

        return session;
    } catch (error) {
        console.error('Error getting client session:', error);
        return null;
    }
}

export function setClientSession(session: Session): void {
    if (typeof window === 'undefined') {
        return;
    }

    localStorage.setItem('session_data', JSON.stringify(session));
}

export function clearClientSession(): void {
    if (typeof window === 'undefined') {
        return;
    }

    localStorage.removeItem('session_data');
}

export function getClientUser(): User | null {
    const session = getClientSession();
    return session?.user || null;
}

// Client-side session hook
export function useSession() {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkSession = () => {
            try {
                // Try to get session from cookie
                const sessionData = document.cookie
                    .split('; ')
                    .find(row => row.startsWith('session_data='));

                if (sessionData) {
                    const sessionValue = sessionData.split('=')[1];
                    const session = JSON.parse(decodeURIComponent(sessionValue));

                    // Check if session is expired
                    if (session.exp > Date.now()) {
                        setSession(session);
                    } else {
                        setSession(null);
                    }
                } else {
                    setSession(null);
                }
            } catch (error) {
                console.error('Session check error:', error);
                setSession(null);
            } finally {
                setLoading(false);
            }
        };

        checkSession();

        // Check session periodically
        const interval = setInterval(checkSession, 60000); // Check every minute

        return () => clearInterval(interval);
    }, []);

    return { data: session, status: loading ? 'loading' : session ? 'authenticated' : 'unauthenticated' };
}

// Sign out function
export async function signOut(): Promise<void> {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        // Call logout API to clear server-side cookies
        await fetch('/api/auth/logout', {
            method: 'POST',
        });

        // Clear client-side session data
        clearClientSession();

        // Clear cookies on client side as well
        document.cookie = 'session_data=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'session_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';

        // Redirect to login
        window.location.href = '/login';
    } catch (error) {
        console.error('Sign out error:', error);

        // Even if API call fails, clear client-side data and redirect
        clearClientSession();
        document.cookie = 'session_data=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'session_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';

        window.location.href = '/login';
    }
} 