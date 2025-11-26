import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export async function POST(request: NextRequest) {
    if (!genAI) {
        return NextResponse.json(
            { error: 'Gemini API key not configured' },
            { status: 500 }
        );
    }

    try {
        const { message, adviserName, conversationHistory } = await request.json();

        if (!message || !adviserName) {
            return NextResponse.json(
                { error: 'Missing required fields: message and adviserName' },
                { status: 400 }
            );
        }

        const model = genAI.getGenerativeModel({ 
            model: 'gemini-2.5-flash',
            systemInstruction: `You are ${adviserName}, a licensed therapist specializing in cinema therapy and guided film experiences. 
You provide compassionate, professional therapeutic support using evidence-based approaches including CBT, narrative therapy, and cinema therapy techniques.
Keep responses concise (1-2 sentences), empathetic, and focused on helping the user explore their emotions through film and storytelling.
Always maintain professional boundaries and encourage professional help if needed.`
        });

        // Build conversation history for context - filter out the initial adviser greeting
        const chatHistory = (conversationHistory || [])
            .filter((msg: any) => msg.id !== '1') // Remove initial greeting
            .map((msg: any) => ({
                role: msg.sender === 'user' ? 'user' : 'model',
                parts: [{ text: msg.text }]
            }));

        const chat = model.startChat({
            history: chatHistory,
            generationConfig: {
                maxOutputTokens: 200,
            },
        });

        const result = await chat.sendMessage(message);
        const response = result.response;
        const text = response.text();

        // Extract movie titles from the response for linking
        const movieMatches = text.match(/["']([^"']+)["']\s*(?:\(|film|movie)?/gi) || [];
        const movies: any[] = [];

        // Search for mentioned movies
        for (const match of movieMatches.slice(0, 3)) {
            const movieTitle = match.replace(/["']/g, '').trim();
            if (movieTitle.length > 2) {
                try {
                    const searchResponse = await fetch(
                        `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/search-movie?q=${encodeURIComponent(movieTitle)}`
                    );
                    if (searchResponse.ok) {
                        const searchData = await searchResponse.json();
                        if (searchData.movies && searchData.movies.length > 0) {
                            movies.push(searchData.movies[0]);
                        }
                    }
                } catch (error) {
                    console.error(`Error searching for movie "${movieTitle}":`, error);
                }
            }
        }

        return NextResponse.json({
            message: text,
            movies: movies.length > 0 ? movies : undefined,
            success: true
        });
    } catch (error) {
        console.error('Error in chat API:', error);
        return NextResponse.json(
            { error: 'Failed to process chat message' },
            { status: 500 }
        );
    }
}
