import { tmdbClient } from '@/lib/tmdb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');

    if (!query) {
        return NextResponse.json(
            { error: 'Missing query parameter' },
            { status: 400 }
        );
    }

    try {
        const results = await tmdbClient.searchMovies(query);
        
        // Return top 3 results with essential info
        const movies = results.results.slice(0, 3).map(movie => ({
            id: movie.id,
            title: movie.title,
            release_date: movie.release_date,
            overview: movie.overview,
            poster_path: movie.poster_path,
            vote_average: movie.vote_average
        }));

        return NextResponse.json({ movies });
    } catch (error) {
        console.error('Error searching movies:', error);
        return NextResponse.json(
            { error: 'Failed to search movies' },
            { status: 500 }
        );
    }
}
