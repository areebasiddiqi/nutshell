export type UserRole = 'viewer' | 'adviser' | 'programmer';
export type IntensityLevel = 'light' | 'moderate' | 'heavy';

export interface Profile {
    id: string;
    role: UserRole;
    full_name: string | null;
    avatar_url: string | null;
}

export interface Film {
    id: string;
    title: string;
    healing_theme: string;
    healing_effect: string;
    applicable_theory: string;
    cognitive_principle: string;
    intensity: IntensityLevel;
    condition_tags: string[];
    streaming_links: Record<string, string>; // e.g. { "netflix": "url" }
    tmdb_id?: number; // Optional TMDB movie ID for fetching additional details
}

export interface Booking {
    id: string;
    viewer_id: string;
    adviser_id: string;
    film_id: string;
    scheduled_at: string;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}
