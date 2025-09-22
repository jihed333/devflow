"use client";

import { oauthClient } from "@/lib/oauth";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function OAuthCallbackPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function handleOAuth() {
            try {
                console.log('Starting OAuth callback handling...');
                console.log('URL params:', {
                    code: searchParams.get('code')?.substring(0, 10) + '...',
                    state: searchParams.get('state'),
                    error: searchParams.get('error')
                });

                const client = oauthClient();
                console.log('OAuth client created:', client);

                const userInfo = await client.handleCallback();
                console.log('User info received:', userInfo);

                // Store session in cookie (client-side only)
                const sessionData = {
                    user: userInfo,
                    exp: Date.now() + 24 * 60 * 60 * 1000,
                };

                document.cookie = `session_data=${encodeURIComponent(JSON.stringify(sessionData))}; path=/; max-age=86400`;
                console.log('Session cookie set');

                // Redirect to dashboard
                router.replace("/");
            } catch (err: any) {
                console.error('OAuth callback error:', err);
                setError(err.message || "OAuth error");
            }
        }
        handleOAuth();
    }, [router, searchParams]);

    if (error) console.error(error);
    return <div>Signing you in...</div>;
}
