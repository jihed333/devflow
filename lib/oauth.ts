interface OAuthConfig {
    clientId: string;
    redirectUri: string;
    scope: string;
    authUrl: string;
    tokenUrl: string;
    userinfoUrl: string;
}

interface TokenResponse {
    access_token: string;
    token_type: string;
    expires_in?: number;
    refresh_token?: string;
}

interface UserInfo {
    id: string;
    name: string;
    email: string;
    role?: string;
}

class ClientSideOAuth {
    private config: OAuthConfig;

    constructor() {
        const baseUrl = process.env.NEXT_PUBLIC_NEXTAUTH_URL || 'https://devflow.local';
        const redirectUri = `${baseUrl}/login/callback`;

        console.log('OAuth Config:', {
            clientId: process.env.NEXT_PUBLIC_CLIENT_ID || '',
            redirectUri,
            baseUrl,
            authUrl: process.env.NEXT_PUBLIC_AUTH_URL || 'https://openproject.local/oauth/authorize',
            tokenUrl: process.env.NEXT_PUBLIC_ACCESS_TOKEN_URL || 'https://openproject.local/oauth/token',
            userinfoUrl: process.env.NEXT_PUBLIC_USERINFO_URL || 'https://openproject.local/api/v3/users/me',
        });

        this.config = {
            clientId: process.env.NEXT_PUBLIC_CLIENT_ID || '',
            redirectUri,
            scope: 'api_v3',
            authUrl: process.env.NEXT_PUBLIC_AUTH_URL || 'https://openproject.local/oauth/authorize',
            tokenUrl: process.env.NEXT_PUBLIC_ACCESS_TOKEN_URL || 'https://openproject.local/oauth/token',
            userinfoUrl: process.env.NEXT_PUBLIC_USERINFO_URL || 'https://openproject.local/api/v3/users/me',
        };
    }

    // Check if we're in a browser environment
    private isBrowser(): boolean {
        return typeof window !== 'undefined';
    }

    // Generate PKCE code verifier and challenge
    private async generatePKCE(): Promise<{ codeVerifier: string; codeChallenge: string }> {
        if (!this.isBrowser()) {
            throw new Error('PKCE generation requires browser environment');
        }

        const array = new Uint8Array(32);
        crypto.getRandomValues(array);
        const codeVerifier = btoa(String.fromCharCode(...array))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');

        const encoder = new TextEncoder();
        const data = encoder.encode(codeVerifier);
        const digest = await crypto.subtle.digest('SHA-256', data);
        const codeChallenge = btoa(String.fromCharCode(...new Uint8Array(digest)))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');

        return { codeVerifier, codeChallenge };
    }

    // Generate state parameter for CSRF protection
    private generateState(): string {
        if (!this.isBrowser()) {
            throw new Error('State generation requires browser environment');
        }

        const array = new Uint8Array(16);
        crypto.getRandomValues(array);
        return btoa(String.fromCharCode(...array))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');
    }

    // Start OAuth flow
    async startOAuthFlow(): Promise<void> {
        if (!this.isBrowser()) {
            throw new Error('OAuth flow requires browser environment');
        }

        console.log('Starting OAuth flow with config:', this.config);

        const { codeVerifier, codeChallenge } = await this.generatePKCE();
        const state = this.generateState();

        // Store PKCE code verifier and state in sessionStorage
        sessionStorage.setItem('oauth_code_verifier', codeVerifier);
        sessionStorage.setItem('oauth_state', state);

        // Build authorization URL
        const params = new URLSearchParams({
            response_type: 'code',
            client_id: this.config.clientId,
            redirect_uri: this.config.redirectUri,
            scope: this.config.scope,
            state: state,
            code_challenge: codeChallenge,
            code_challenge_method: 'S256',
        });

        const authUrl = `${this.config.authUrl}?${params.toString()}`;
        console.log('Authorization URL:', authUrl);

        // Redirect to OpenProject authorization page
        window.location.href = authUrl;
    }

    // Handle OAuth callback
    async handleCallback(): Promise<UserInfo | null> {
        if (!this.isBrowser()) {
            throw new Error('OAuth callback handling requires browser environment');
        }

        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');
        const state = urlParams.get('state');
        const error = urlParams.get('error');

        if (error) {
            throw new Error(`OAuth error: ${error}`);
        }

        if (!code || !state) {
            throw new Error('Missing authorization code or state');
        }

        // Verify state parameter
        const storedState = sessionStorage.getItem('oauth_state');
        if (state !== storedState) {
            throw new Error('Invalid state parameter');
        }

        // Get stored code verifier
        const codeVerifier = sessionStorage.getItem('oauth_code_verifier');
        if (!codeVerifier) {
            throw new Error('Missing code verifier');
        }

        try {
            // Exchange code for access token
            const tokenResponse = await this.exchangeCodeForToken(code, codeVerifier);
            console.log('Token exchange successful:', tokenResponse);

            // Get user info
            const userInfo = await this.getUserInfo(tokenResponse.access_token);

            // Clean up session storage
            sessionStorage.removeItem('oauth_code_verifier');
            sessionStorage.removeItem('oauth_state');

            return userInfo;
        } catch (tokenError) {
            console.warn('Token exchange failed, but continuing with user info retrieval:', tokenError);

            // Even if token exchange fails, try to get user info directly
            // This might work if the code was already exchanged or if there's a session
            try {
                const userInfo = await this.getUserInfo('');
                console.log('User info retrieved despite token exchange failure');

                // Clean up session storage
                sessionStorage.removeItem('oauth_code_verifier');
                sessionStorage.removeItem('oauth_state');

                return userInfo;
            } catch (userInfoError) {
                console.error('Both token exchange and user info retrieval failed:', userInfoError);
                throw tokenError; // Throw the original token error
            }
        }
    }

    // Exchange authorization code for access token
    private async exchangeCodeForToken(code: string, codeVerifier: string): Promise<TokenResponse> {
        console.log('Token exchange request:', {
            tokenUrl: this.config.tokenUrl,
            clientId: this.config.clientId,
            redirectUri: this.config.redirectUri,
            code: code.substring(0, 10) + '...',
            codeVerifier: codeVerifier.substring(0, 10) + '...',
        });

        const response = await fetch(this.config.tokenUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                grant_type: 'authorization_code',
                client_id: this.config.clientId,
                code: code,
                code_verifier: codeVerifier,
                redirect_uri: this.config.redirectUri,
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Token exchange failed:', {
                status: response.status,
                statusText: response.statusText,
                errorText,
                requestBody: {
                    grant_type: 'authorization_code',
                    client_id: this.config.clientId,
                    code: code.substring(0, 10) + '...',
                    code_verifier: codeVerifier.substring(0, 10) + '...',
                    redirect_uri: this.config.redirectUri,
                }
            });
            throw new Error(`Token exchange failed: ${response.status} - ${errorText}`);
        }

        return await response.json();
    }

    // Get user information
    private async getUserInfo(accessToken: string): Promise<UserInfo> {
        const response = await fetch(this.config.userinfoUrl, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`User info request failed: ${response.status} - ${errorText}`);
        }

        const userData = await response.json();
        console.log('Raw user data from OpenProject:', userData);

        // Map OpenProject admin field to role
        const role = userData.admin ? 'admin' : 'user';

        return {
            id: userData.id?.toString() || userData.uid?.toString(),
            name: userData.name || userData.display_name || userData.username,
            email: userData.email,
            role: role,
        };
    }
}

// Create a singleton instance only in browser environment
let oauthClientInstance: ClientSideOAuth | null = null;

export const oauthClient = (): ClientSideOAuth => {
    if (typeof window === 'undefined') {
        // Return a mock instance for SSR
        return {
            startOAuthFlow: async () => { throw new Error('OAuth not available during SSR'); },
            handleCallback: async () => { throw new Error('OAuth not available during SSR'); },
        } as any;
    }

    if (!oauthClientInstance) {
        oauthClientInstance = new ClientSideOAuth();
    }

    return oauthClientInstance;
}; 