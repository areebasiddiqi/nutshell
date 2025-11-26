import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export interface HealingAnalysis {
    healing_theme: string;
    healing_effect: string;
    applicable_theory: string;
    cognitive_principle: string;
    intensity: 'light' | 'moderate' | 'heavy';
    condition_tags: string[];
    therapeutic_summary: string;
}

export async function analyzeFilmForHealing(
    title: string,
    overview: string,
    genres: string[]
): Promise<HealingAnalysis | null> {
    if (!genAI) {
        console.warn('Gemini API key not configured');
        return null;
    }

    try {
        // Use gemini-1.5-pro-latest which is available in the current API
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        const prompt = `You are a therapeutic film analyst specializing in cinema therapy. Analyze the following film and provide its therapeutic potential.

Film Title: ${title}
Genres: ${genres.join(', ')}
Overview: ${overview}

Based on this information, provide a therapeutic analysis in the following JSON format:
{
  "healing_theme": "Primary emotional/psychological focus (e.g., 'Heartbreak & Letting Go', 'Courage & Self-Discovery')",
  "healing_effect": "Reported viewer impact (e.g., 'Cathartic Release', 'Inspiration', 'Emotional Breakthrough')",
  "applicable_theory": "Relevant psychological theory (e.g., 'Attachment Theory', 'Existential Therapy', 'Cognitive Behavioral Therapy')",
  "cognitive_principle": "Core cognitive principle (e.g., 'Acceptance', 'Trust Building', 'Reframing')",
  "intensity": "light, moderate, or heavy - based on emotional weight",
  "condition_tags": ["3-5 specific conditions this film addresses, e.g., 'Grief', 'Anxiety', 'Identity Crisis'"],
  "therapeutic_summary": "A 2-3 sentence summary of how this film can be therapeutically beneficial"
}

Respond ONLY with valid JSON, no additional text.`;

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        // Extract JSON from response (handle markdown code blocks)
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('No JSON found in response');
        }

        const analysis: HealingAnalysis = JSON.parse(jsonMatch[0]);
        return analysis;
    } catch (error) {
        console.error('Error analyzing film with AI:', error);
        return null;
    }
}

// Fallback analysis for when AI is not available
export function getFallbackAnalysis(): HealingAnalysis {
    return {
        healing_theme: 'Emotional Exploration',
        healing_effect: 'Self-Reflection',
        applicable_theory: 'Narrative Therapy',
        cognitive_principle: 'Perspective Taking',
        intensity: 'moderate',
        condition_tags: ['General Wellness', 'Self-Discovery'],
        therapeutic_summary: 'This film offers opportunities for emotional exploration and self-reflection through storytelling.'
    };
}
