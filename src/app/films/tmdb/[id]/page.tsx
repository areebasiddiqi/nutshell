import { tmdbClient } from '@/lib/tmdb';
import { analyzeFilmForHealing, getFallbackAnalysis } from '@/lib/ai-healing';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Sparkles, Brain, Heart } from 'lucide-react';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function TMDBFilmPage({ params }: PageProps) {
    const { id } = await params;
    const movieId = parseInt(id);

    if (isNaN(movieId)) {
        notFound();
    }

    let tmdbData = null;
    try {
        tmdbData = await tmdbClient.getMovieDetails(movieId);
    } catch (error) {
        console.error('Failed to fetch TMDB data:', error);
        notFound();
    }

    // AI-powered healing analysis
    const genreNames = tmdbData.genres?.map(g => g.name) || [];
    const healingAnalysis = await analyzeFilmForHealing(
        tmdbData.title,
        tmdbData.overview || '',
        genreNames
    ) || getFallbackAnalysis();

    const backdropUrl = tmdbClient.getBackdropUrl(tmdbData.backdrop_path);
    const posterUrl = tmdbClient.getImageUrl(tmdbData.poster_path);

    const intensityColor = {
        light: 'bg-green-500/20 text-green-300 border-green-500/30',
        moderate: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
        heavy: 'bg-red-500/20 text-red-300 border-red-500/30'
    };

    return (
        <div className="min-h-screen bg-black text-white pb-20">
            {/* Hero Header */}
            <div className="relative h-[60vh] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${backdropUrl})` }}
                />

                <div className="absolute bottom-0 left-0 right-0 p-8 z-20 max-w-7xl mx-auto w-full">
                    <Link href="/library" className="inline-flex items-center text-neutral-400 hover:text-white mb-4 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Library
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">{tmdbData.title}</h1>
                    <div className="flex flex-wrap gap-4 mb-6">
                        <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                            {healingAnalysis.healing_theme}
                        </span>
                        <span className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm font-medium border border-blue-500/30">
                            {healingAnalysis.healing_effect}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${intensityColor[healingAnalysis.intensity]}`}>
                            Intensity: {healingAnalysis.intensity}
                        </span>
                        <span className="px-3 py-1 bg-yellow-600/20 text-yellow-300 rounded-full text-sm font-medium border border-yellow-500/30">
                            ⭐ {tmdbData.vote_average.toFixed(1)} / 10
                        </span>
                        {tmdbData.release_date && (
                            <span className="px-3 py-1 bg-neutral-800 text-neutral-300 rounded-full text-sm font-medium border border-neutral-700">
                                {new Date(tmdbData.release_date).getFullYear()}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12 mt-12">
                <div className="md:col-span-2 space-y-8">
                    {/* AI-Generated Healing Profile */}
                    <section>
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="w-6 h-6 text-purple-400" />
                            <h2 className="text-2xl font-semibold text-purple-400">AI-Generated Healing Profile</h2>
                        </div>
                        <div className="bg-gradient-to-br from-purple-900/20 to-neutral-900 rounded-xl p-6 border border-purple-500/30 space-y-4">
                            <p className="text-neutral-300 leading-relaxed italic">
                                "{healingAnalysis.therapeutic_summary}"
                            </p>

                            <div className="grid md:grid-cols-2 gap-4 mt-6">
                                <div className="bg-neutral-900/50 rounded-lg p-4 border border-neutral-800">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Brain className="w-4 h-4 text-blue-400" />
                                        <h3 className="text-sm uppercase tracking-wider text-neutral-500">Applicable Theory</h3>
                                    </div>
                                    <p className="text-lg">{healingAnalysis.applicable_theory}</p>
                                </div>

                                <div className="bg-neutral-900/50 rounded-lg p-4 border border-neutral-800">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Heart className="w-4 h-4 text-rose-400" />
                                        <h3 className="text-sm uppercase tracking-wider text-neutral-500">Cognitive Principle</h3>
                                    </div>
                                    <p className="text-lg">{healingAnalysis.cognitive_principle}</p>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm uppercase tracking-wider text-neutral-500 mb-2">Best Suited For</h3>
                                <div className="flex flex-wrap gap-2">
                                    {healingAnalysis.condition_tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-neutral-800 rounded-full text-sm text-neutral-300 border border-neutral-700">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Overview */}
                    {tmdbData.overview && (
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
                </div>

                <div className="space-y-6">
                    {/* Poster */}
                    <div className="rounded-xl overflow-hidden border border-neutral-800">
                        <img src={posterUrl} alt={tmdbData.title} className="w-full" />
                    </div>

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
