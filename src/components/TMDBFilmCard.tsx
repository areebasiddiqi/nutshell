import Link from 'next/link';
import { TMDBMovie } from '@/lib/tmdb';
import { Play } from 'lucide-react';

interface TMDBFilmCardProps {
    movie: TMDBMovie;
    tmdbClient: any;
}

export default function TMDBFilmCard({ movie, tmdbClient }: TMDBFilmCardProps) {
    const posterUrl = tmdbClient.getImageUrl(movie.poster_path, 'w500');
    const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';

    return (
        <div className="group relative bg-neutral-900 rounded-lg overflow-hidden border border-neutral-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
            <div className="aspect-[2/3] bg-neutral-800 relative overflow-hidden">
                <img
                    src={posterUrl}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="w-12 h-12 text-white" />
                </div>
                <div className="absolute top-2 right-2">
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                        ⭐ {movie.vote_average.toFixed(1)}
                    </span>
                </div>
            </div>

            <div className="p-4">
                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-purple-400 transition-colors line-clamp-2">
                    {movie.title}
                </h3>

                <p className="text-sm text-neutral-400 mb-4">{releaseYear}</p>

                <Link
                    href={`/films/tmdb/${movie.id}`}
                    className="block w-full text-center bg-neutral-800 hover:bg-purple-600 text-white py-2 rounded transition-colors text-sm font-medium"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
}
