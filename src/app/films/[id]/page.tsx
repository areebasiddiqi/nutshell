import { mockFilms } from '@/lib/mockData';
import { tmdbClient } from '@/lib/tmdb';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, ExternalLink } from 'lucide-react';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function FilmPage({ params }: PageProps) {
    const { id } = await params;
    const film = mockFilms.find(f => f.id === id);

    if (!film) {
        notFound();
    }

    // Fetch TMDB data if tmdb_id is available
    let tmdbData = null;
    if (film.tmdb_id) {
        try {
            tmdbData = await tmdbClient.getMovieDetails(film.tmdb_id);
        } catch (error) {
            console.error('Failed to fetch TMDB data:', error);
        }
    }

    const backdropUrl = tmdbData ? tmdbClient.getBackdropUrl(tmdbData.backdrop_path) : null;
    const posterUrl = tmdbData ? tmdbClient.getImageUrl(tmdbData.poster_path) : null;

    return (
        <div className="min-h-screen bg-black text-white pb-20">
            {/* Hero Header */}
            <div className="relative h-[60vh] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                {backdropUrl ? (
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${backdropUrl})` }}
                    />
                ) : (
                    <div className="absolute inset-0 bg-neutral-800" />
                )}

                <div className="absolute bottom-0 left-0 right-0 p-8 z-20 max-w-7xl mx-auto w-full">
                    <Link href="/library" className="inline-flex items-center text-neutral-400 hover:text-white mb-4 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Library
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">{film.title}</h1>
                    <div className="flex flex-wrap gap-4 mb-6">
                        <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                            {film.healing_theme}
                        </span>
                        <span className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm font-medium border border-blue-500/30">
                            {film.healing_effect}
                        </span>
                        <span className="px-3 py-1 bg-neutral-800 text-neutral-300 rounded-full text-sm font-medium border border-neutral-700">
                            Intensity: {film.intensity}
                        </span>
                        {tmdbData && (
                            <span className="px-3 py-1 bg-yellow-600/20 text-yellow-300 rounded-full text-sm font-medium border border-yellow-500/30">
                                ⭐ {tmdbData.vote_average.toFixed(1)} / 10
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12 mt-12">
                <div className="md:col-span-2 space-y-8">
                    {/* TMDB Overview */}
                    {tmdbData && tmdbData.overview && (
                        <section>
                            <h2 className="text-2xl font-semibold mb-4">Overview</h2>
                            <p className="text-neutral-300 leading-relaxed">{tmdbData.overview}</p>
                            {tmdbData.genres && tmdbData.genres.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {tmdbData.genres.map(genre => (
                                        <span key={genre.id} className="px-3 py-1 bg-neutral-800 rounded-full text-sm text-neutral-400">
                                            {genre.name}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </section>
                    )}

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-purple-400">Healing Profile</h2>
                        <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800 space-y-4">
                            <div>
                                <h3 className="text-sm uppercase tracking-wider text-neutral-500 mb-1">Applicable Theory</h3>
                                <p className="text-lg">{film.applicable_theory}</p>
                            </div>
                            <div>
                                <h3 className="text-sm uppercase tracking-wider text-neutral-500 mb-1">Cognitive Principle</h3>
                                <p className="text-lg">{film.cognitive_principle}</p>
                            </div>
                            <div>
                                <h3 className="text-sm uppercase tracking-wider text-neutral-500 mb-1">Best Suited For</h3>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {film.condition_tags.map(tag => (
                                        <span key={tag} className="px-2 py-1 bg-neutral-800 rounded text-sm text-neutral-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Watch Now</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {Object.entries(film.streaming_links).map(([platform, url]) => (
                                <a
                                    key={platform}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between p-4 bg-neutral-900 rounded-lg border border-neutral-800 hover:bg-neutral-800 transition-colors group"
                                >
                                    <span className="capitalize font-medium">{platform}</span>
                                    <ExternalLink className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
                                </a>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="space-y-6">
                    {/* Poster */}
                    {posterUrl && (
                        <div className="rounded-xl overflow-hidden border border-neutral-800">
                            <img src={posterUrl} alt={film.title} className="w-full" />
                        </div>
                    )}

                    <div className="bg-gradient-to-br from-purple-900/20 to-neutral-900 rounded-xl p-6 border border-purple-500/20 sticky top-24">
                        <h3 className="text-xl font-semibold mb-4">Guided Session</h3>
                        <p className="text-neutral-400 text-sm mb-6">
                            Process this film's themes with a licensed therapist to maximize therapeutic impact.
                        </p>
                        <Link
                            href="/advisers"
                            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-medium flex items-center justify-center transition-colors"
                        >
                            <Calendar className="w-4 h-4 mr-2" />
                            Book an Adviser
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
