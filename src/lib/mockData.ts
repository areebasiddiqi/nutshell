import { Film, Profile } from '@/types';

export const mockFilms: Film[] = [
    {
        id: '1',
        title: 'Eternal Sunshine of the Spotless Mind',
        healing_theme: 'Heartbreak & Letting Go',
        healing_effect: 'Cathartic Release',
        applicable_theory: 'Memory Reconsolidation',
        cognitive_principle: 'Acceptance',
        intensity: 'heavy',
        condition_tags: ['Breakup', 'Regret', 'Identity Crisis'],
        streaming_links: {
            netflix: 'https://netflix.com',
            amazon: 'https://amazon.com'
        },
        tmdb_id: 38
    },
    {
        id: '2',
        title: 'The Secret Life of Walter Mitty',
        healing_theme: 'Courage & Self-Discovery',
        healing_effect: 'Inspiration',
        applicable_theory: 'Existential Therapy',
        cognitive_principle: 'Action over Avoidance',
        intensity: 'light',
        condition_tags: ['Burnout', 'Stagnation', 'Daydreaming'],
        streaming_links: {
            hulu: 'https://hulu.com'
        },
        tmdb_id: 116745
    },
    {
        id: '3',
        title: 'Good Will Hunting',
        healing_theme: 'Trauma & Vulnerability',
        healing_effect: 'Emotional Breakthrough',
        applicable_theory: 'Attachment Theory',
        cognitive_principle: 'Trust Building',
        intensity: 'heavy',
        condition_tags: ['Childhood Trauma', 'Intimacy Issues', 'Giftedness'],
        streaming_links: {
            max: 'https://max.com'
        },
        tmdb_id: 489
    },
    {
        id: '4',
        title: 'Inside Out',
        healing_theme: 'Emotional Regulation',
        healing_effect: 'Understanding Emotions',
        applicable_theory: 'Internal Family Systems',
        cognitive_principle: 'Emotional Intelligence',
        intensity: 'moderate',
        condition_tags: ['Growing Up', 'Sadness', 'Family Changes'],
        streaming_links: {
            disney: 'https://disneyplus.com'
        },
        tmdb_id: 150540
    }
];

export const mockAdvisers: Profile[] = [
    {
        id: 'a1',
        role: 'adviser',
        full_name: 'Dr. Sterling',
        avatar_url: 'https://i.pravatar.cc/150?u=a1'
    },
    {
        id: 'a2',
        role: 'adviser',
        full_name: 'Sarah Jenkins, LMFT',
        avatar_url: 'https://i.pravatar.cc/150?u=a2'
    }
];
