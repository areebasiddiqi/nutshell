import Link from 'next/link';
import { Profile } from '@/types';
import { Calendar, Star } from 'lucide-react';

interface AdviserCardProps {
    adviser: Profile;
}

export default function AdviserCard({ adviser }: AdviserCardProps) {
    return (
        <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800 hover:border-purple-500/50 transition-colors">
            <div className="flex items-center mb-4">
                <img
                    src={adviser.avatar_url || 'https://via.placeholder.com/150'}
                    alt={adviser.full_name || 'Adviser'}
                    className="w-16 h-16 rounded-full mr-4 object-cover"
                />
                <div>
                    <h3 className="text-lg font-semibold text-white">{adviser.full_name}</h3>
                    <p className="text-sm text-purple-400">Licensed Therapist</p>
                </div>
            </div>

            <div className="flex items-center mb-6 text-sm text-neutral-400">
                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                <span>4.9 (120 sessions)</span>
            </div>

            <button className="w-full bg-neutral-800 hover:bg-purple-600 text-white py-2 rounded flex items-center justify-center transition-colors">
                <Calendar className="w-4 h-4 mr-2" />
                Book Session
            </button>
        </div>
    );
}
