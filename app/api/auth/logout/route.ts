import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        // Create response with cleared cookies
        const response = NextResponse.json({ success: true });

        // Clear session cookies
        response.cookies.set('session_data', '', {
            expires: new Date(0),
            path: '/',
        });

        response.cookies.set('session_token', '', {
            expires: new Date(0),
            path: '/',
        });

        return response;
    } catch (error) {
        console.error('Logout error:', error);
        return NextResponse.json({ error: 'Logout failed' }, { status: 500 });
    }
}