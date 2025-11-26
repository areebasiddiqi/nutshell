'use client';

import { useState, useEffect } from 'react';
import { generateFestival, getFallbackFestival, Festival } from '@/lib/ai-festivals';
import { tmdbClient, TMDBMovie } from '@/lib/tmdb';
import { Sparkles, Loader2, Calendar, Film } from 'lucide-react';
import Link from 'next/link';

const FESTIVAL_THEMES = [
    'Overcoming Grief and Loss',
    'Finding Purpose and Meaning',
    'Healing from Trauma',
    'Building Self-Confidence',
    'Navigating Life Transitions',
    'Embracing Vulnerability',
    'Breaking Free from Addiction',
    'Rediscovering Joy'
];

export default function FestivalsPage() {
    const [festivals, setFestivals] = useState<Festival[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
    const [festivalMovies, setFestivalMovies] = useState<Record<string, TMDBMovie[]>>({});

    const generateNewFestival = async (theme: string) => {
        setLoading(true);
        setSelectedTheme(theme);

        const festival = await generateFestival(theme) || getFallbackFestival(theme);

        // Fetch movie details for the festival
        const movies: TMDBMovie[] = [];
        for (const filmId of festival.filmIds) {
            try {
                const movie = await tmdbClient.getMovieDetails(filmId);
                movies.push(movie);
            } catch (error) {
                console.error(`Failed to fetch movie ${filmId}:`, error);
            }
        }

        setFestivalMovies(prev => ({ ...prev, [festival.id]: movies }));
        setFestivals(prev => [festival, ...prev]);
        setLoading(false);
        setSelectedTheme(null);
    };

    return (
        <div className="min-h-screen bg-black text-white pt-8 pb-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <div className="flex items-center gap-3 mb-4">
                        <Sparkles className="w-8 h-8 text-purple-400" />
                        <h1 className="text-4xl font-bold">Mini-Festivals</h1>
                    </div>
                    <p className="text-neutral-400 text-lg">
                        AI-curated film collections for your therapeutic journey. Each festival is a carefully designed path through cinema.
                    </p>
                </div>

                {/* Theme Selection */}
                <div className="mb-12">
                    <h2 className="text-2xl font-semibold mb-6">Generate a Festival</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {FESTIVAL_THEMES.map(theme => (
                            <button
                                key={theme}
                                onClick={() => generateNewFestival(theme)}
                                disabled={loading}
                                className="p-4 bg-neutral-900 border border-neutral-800 rounded-lg hover:border-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-left group"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <Calendar className="w-5 h-5 text-purple-400" />
                                    {selectedTheme === theme && loading && (
                                        <Loader2 className="w-4 h-4 animate-spin text-purple-400" />
                                    )}
                                </div>
                                <h3 className="font-medium group-hover:text-purple-400 transition-colors">
                                    {theme}
                                </h3>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Generated Festivals */}
                {festivals.length > 0 && (
                    <div className="space-y-12">
                        <h2 className="text-2xl font-semibold">Your Festivals</h2>
                        {festivals.map(festival => (
                            <div key={festival.id} className="bg-gradient-to-br from-purple-900/20 to-neutral-900 rounded-xl p-8 border border-purple-500/30">
                                <div className="mb-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <h3 className="text-3xl font-bold mb-2">{festival.title}</h3>
                                            <p className="text-neutral-300">{festival.description}</p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${festival.intensity === 'light' ? 'bg-green-500/20 text-green-300' :
                                                festival.intensity === 'moderate' ? 'bg-yellow-500/20 text-yellow-300' :
                                                    'bg-red-500/20 text-red-300'
                                            }`}>
                                            {festival.intensity}
                                        </span>
                                    </div>

                                    <div className="bg-neutral-900/50 rounded-lg p-4 mb-6 border-l-4 border-purple-500">
                                        <p className="text-sm text-neutral-400 mb-1">Curator's Note</p>
                                        <p className="text-neutral-200 italic">"{festival.curatorNote}"</p>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {festival.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-neutral-800 rounded-full text-sm text-neutral-300">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Films in Festival */}
                                <div>
                                    <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                        <Film className="w-5 h-5 text-purple-400" />
                                        Films in this Journey ({festivalMovies[festival.id]?.length || 0})
                                    </h4>
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                        {festivalMovies[festival.id]?.map((movie, index) => (
                                            <Link
                                                key={movie.id}
                                                href={`/films/tmdb/${movie.id}`}
                                                className="group relative"
                                            >
                                                <div className="aspect-[2/3] rounded-lg overflow-hidden border border-neutral-800 group-hover:border-purple-500 transition-colors">
                                                    <img
                                                        src={tmdbClient.getImageUrl(movie.poster_path, 'w500')}
                                                        alt={movie.title}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                                    />
                                                    <div className="absolute top-2 left-2 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-sm font-bold">
                                                        {index + 1}
                                                    </div>
                                                </div>
                                                <p className="mt-2 text-sm font-medium line-clamp-2 group-hover:text-purple-400 transition-colors">
                                                    {movie.title}
                                                </p>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {festivals.length === 0 && !loading && (
                    <div className="text-center py-20">
                        <Calendar className="w-16 h-16 text-neutral-700 mx-auto mb-4" />
                        <p className="text-neutral-500">Select a theme above to generate your first festival</p>
                    </div>
                )}
            </div>
        </div>
    );
}
