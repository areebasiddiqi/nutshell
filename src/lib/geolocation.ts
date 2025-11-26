// Get user's region from server-side API
export async function getUserRegion(): Promise<{ country_code: string; country_name: string; ip: string }> {
    try {
        const response = await fetch('/api/region');
        const data = await response.json();
        return {
            country_code: data.country_code || 'US',
            country_name: data.country_name || 'United States',
            ip: data.ip || 'unknown'
        };
    } catch (error) {
        console.error('Failed to get user region:', error);
        return {
            country_code: 'US',
            country_name: 'United States',
            ip: 'unknown'
        };
    }
}

// Map region to TMDB region code
export function getRegionForTMDB(countryCode: string): string {
    // TMDB uses ISO 3166-1 codes
    return countryCode.toUpperCase();
}
