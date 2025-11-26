import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    try {
        // Get the client's IP from the request headers
        const forwarded = request.headers.get('x-forwarded-for');
        const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || '';

        // If we have an IP, use it to get the region
        if (ip) {
            const response = await fetch(`https://ipapi.co/${ip}/json/`);
            const data = await response.json();
            return NextResponse.json({
                country_code: data.country_code || 'US',
                country_name: data.country_name || 'United States',
                ip: ip
            });
        }

        // Fallback: try to get region from ipapi without specific IP
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        return NextResponse.json({
            country_code: data.country_code || 'US',
            country_name: data.country_name || 'United States',
            ip: data.ip || 'unknown'
        });
    } catch (error) {
        console.error('Failed to get region:', error);
        return NextResponse.json({
            country_code: 'US',
            country_name: 'United States',
            ip: 'unknown'
        });
    }
}
