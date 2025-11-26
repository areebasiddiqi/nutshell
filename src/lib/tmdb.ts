// TMDB API Types
export interface TMDBMovie {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    release_date: string;
    vote_average: number;
    genres: { id: number; name: string }[];
}

export interface TMDBSearchResult {
    page: number;
    results: TMDBMovie[];
    total_pages: number;
    total_results: number;
}

const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export class TMDBClient {
    private apiKey: string;

    constructor(apiKey?: string) {
        this.apiKey = apiKey || TMDB_API_KEY || '';
    }

    async searchMovies(query: string): Promise<TMDBSearchResult> {
        const url = `${TMDB_BASE_URL}/search/movie?api_key=${this.apiKey}&query=${encodeURIComponent(query)}`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.statusText}`);
        }
        return response.json();
    }

    async getMovieDetails(movieId: number): Promise<TMDBMovie> {
        const url = `${TMDB_BASE_URL}/movie/${movieId}?api_key=${this.apiKey}`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.statusText}`);
        }
        return response.json();
    }

    async getPopularMovies(page: number = 1, region?: string): Promise<TMDBSearchResult> {
        let url = `${TMDB_BASE_URL}/movie/popular?api_key=${this.apiKey}&page=${page}`;
        if (region) {
            url += `&region=${region}`;
        }
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.statusText}`);
        }
        return response.json();
    }

    async discoverMovies(page: number = 1, filters?: { genre?: number; region?: string }): Promise<TMDBSearchResult> {
        let url = `${TMDB_BASE_URL}/discover/movie?api_key=${this.apiKey}&page=${page}&sort_by=popularity.desc`;
        if (filters?.genre) {
            url += `&with_genres=${filters.genre}`;
        }
        if (filters?.region) {
            url += `&region=${filters.region}`;
        }
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`TMDB API error: ${response.statusText}`);
        }
        return response.json();
    }

    getImageUrl(path: string | null, size: 'w200' | 'w500' | 'original' = 'w500'): string {
        if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
        return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
    }

    getBackdropUrl(path: string | null, size: 'w780' | 'w1280' | 'original' = 'w1280'): string {
        if (!path) return 'https://via.placeholder.com/1280x720?text=No+Image';
        return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
    }
}

export const tmdbClient = new TMDBClient();
