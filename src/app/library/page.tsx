'use client';

import { useState, useEffect } from 'react';
import { tmdbClient, TMDBMovie } from '@/lib/tmdb';
import TMDBFilmCard from '@/components/TMDBFilmCard';
import { Search, Loader2, MapPin } from 'lucide-react';
import { getUserRegion } from '@/lib/geolocation';

export default function LibraryPage() {
    const [movies, setMovies] = useState<TMDBMovie[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [userRegion, setUserRegion] = useState({ country_code: 'US', country_name: 'United States', ip: '' });

    useEffect(() => {
        const initRegion = async () => {
            const region = await getUserRegion();
            setUserRegion(region);
        };
        initRegion();
    }, []);

    useEffect(() => {
        if (userRegion.country_code) {
            fetchMovies();
        }
    }, [userRegion]);

    const fetchMovies = async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await tmdbClient.getPopularMovies(page, userRegion.country_code);
            setMovies(result.results);
        } catch (err) {
            setError('Failed to load movies. Please check your TMDB API key.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        if (!searchTerm.trim()) {
            fetchMovies();
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const result = await tmdbClient.searchMovies(searchTerm);
            setMovies(result.results);
        } catch (err) {
            setError('Search failed. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="min-h-screen bg-black text-white pt-8 pb-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Film Library</h1>
                        <p className="text-neutral-400 flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            Showing films for {userRegion.country_name} ({userRegion.country_code})
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex gap-2">
                            <input
                                type="text"
                                placeholder="Search films..."
                                className="bg-neutral-900 border border-neutral-800 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-purple-500 w-full sm:w-64 transition-colors"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyPress={handleKeyPress}
                            />
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-500 w-4 h-4" />
                            <button
                                onClick={handleSearch}
                                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </div>

                {loading && (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
                    </div>
                )}

                {error && (
                    <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 mb-8">
                        <p className="text-red-300">{error}</p>
                    </div>
                )}

                {!loading && !error && movies.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {movies.map(movie => (
                            <TMDBFilmCard key={movie.id} movie={movie} tmdbClient={tmdbClient} />
                        ))}
                    </div>
                )}

                {!loading && !error && movies.length === 0 && (
                    <div className="text-center py-20 text-neutral-500">
                        <p>No films found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
