import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export interface Festival {
    id: string;
    title: string;
    description: string;
    theme: string;
    curatorNote: string;
    filmIds: number[]; // TMDB IDs
    tags: string[];
    intensity: 'light' | 'moderate' | 'heavy';
}

export async function generateFestival(theme: string): Promise<Festival | null> {
    if (!genAI) {
        console.warn('Gemini API key not configured');
        return null;
    }

    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        const prompt = `You are a cinema therapy curator creating therapeutic film festivals. Create a mini-festival (collection of 5-7 films) based on the following theme: "${theme}"

Generate a festival in the following JSON format:
{
  "title": "Festival title (creative and therapeutic)",
  "description": "2-3 sentence description of the festival's therapeutic purpose",
  "theme": "${theme}",
  "curatorNote": "A personal note from the curator explaining the journey through these films",
  "filmIds": [list of 5-7 TMDB movie IDs that fit this theme - use well-known therapeutic films],
  "tags": ["3-5 relevant tags"],
  "intensity": "light, moderate, or heavy based on emotional weight"
}

Choose films that are:
1. Widely available and well-known
2. Have clear therapeutic value
3. Progress in a meaningful emotional journey
4. Cover different aspects of the theme

Respond ONLY with valid JSON, no additional text.`;

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('No JSON found in response');
        }

        const festivalData = JSON.parse(jsonMatch[0]);
        return {
            id: Math.random().toString(36).substring(7),
            ...festivalData
        };
    } catch (error) {
        console.error('Error generating festival with AI:', error);
        return null;
    }
}

export function getFallbackFestival(theme: string): Festival {
    return {
        id: Math.random().toString(36).substring(7),
        title: `${theme} Film Journey`,
        description: 'A curated collection of films exploring this therapeutic theme.',
        theme,
        curatorNote: 'This collection offers a journey through different perspectives on healing and growth.',
        filmIds: [550, 680, 13, 155, 274], // Fight Club, Pulp Fiction, Forrest Gump, The Dark Knight, The Silence of the Lambs
        tags: ['Healing', 'Growth', 'Transformation'],
        intensity: 'moderate'
    };
}
