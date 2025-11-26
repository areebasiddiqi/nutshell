import Link from 'next/link';
import { Film as FilmType } from '@/types';
import { Play, Heart, Brain } from 'lucide-react';

interface FilmCardProps {
    film: FilmType;
}

export default function FilmCard({ film }: FilmCardProps) {
    const intensityColor = {
        light: 'bg-green-500/20 text-green-300',
        moderate: 'bg-yellow-500/20 text-yellow-300',
        heavy: 'bg-red-500/20 text-red-300'
    };

    return (
        <div className="group relative bg-neutral-900 rounded-lg overflow-hidden border border-neutral-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
            <div className="aspect-video bg-neutral-800 relative overflow-hidden">
                {/* Placeholder for thumbnail */}
                <div className="absolute inset-0 flex items-center justify-center text-neutral-600">
                    <Play className="w-12 h-12 opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute top-2 right-2">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${intensityColor[film.intensity]}`}>
                        {film.intensity.toUpperCase()}
                    </span>
                </div>
            </div>

            <div className="p-4">
                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-purple-400 transition-colors">
                    {film.title}
                </h3>

                <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-neutral-400">
                        <Heart className="w-4 h-4 mr-2 text-rose-400" />
                        <span>{film.healing_theme}</span>
                    </div>
                    <div className="flex items-center text-sm text-neutral-400">
                        <Brain className="w-4 h-4 mr-2 text-blue-400" />
                        <span>{film.cognitive_principle}</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                    {film.condition_tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs bg-neutral-800 text-neutral-300 px-2 py-1 rounded">
                            {tag}
                        </span>
                    ))}
                </div>

                <Link
                    href={`/films/${film.id}`}
                    className="block w-full text-center bg-neutral-800 hover:bg-purple-600 text-white py-2 rounded transition-colors text-sm font-medium"
                >
                    View Healing Profile
                </Link>
            </div>
        </div>
    );
}
