'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Star, Sparkles, Loader2, X, Send } from 'lucide-react';

interface AIAdviser {
    id: string;
    name: string;
    specialty: string;
    bio: string;
    experience: string;
    approach: string;
    availability: string;
}

async function generateAIAdviser(): Promise<AIAdviser> {
    // In a real implementation, this would call Gemini API
    // For now, return a placeholder that looks AI-generated
    return {
        id: 'ai-placeholder-1',
        name: 'Dr. Sarah Mitchell',
        specialty: 'Cinema Therapy & Narrative Psychology',
        bio: 'Specializing in using film as a therapeutic tool to explore emotions, process trauma, and facilitate personal growth through guided viewing experiences.',
        experience: '12 years of clinical practice',
        approach: 'Integrative approach combining CBT, narrative therapy, and cinema therapy techniques',
        availability: 'Available for virtual sessions'
    };
}

interface Movie {
    id: number;
    title: string;
    release_date: string;
    overview: string;
    poster_path: string | null;
    vote_average: number;
}

interface Message {
    id: string;
    sender: 'user' | 'adviser';
    text: string;
    timestamp: Date;
    movies?: Movie[];
}

export default function AdvisersPage() {
    const [adviser, setAdviser] = useState<AIAdviser | null>(null);
    const [loading, setLoading] = useState(true);
    const [chatOpen, setChatOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [sendingMessage, setSendingMessage] = useState(false);

    useEffect(() => {
        const loadAdviser = async () => {
            const aiAdviser = await generateAIAdviser();
            setAdviser(aiAdviser);
            setLoading(false);
        };
        loadAdviser();
    }, []);

    const handleStartChat = () => {
        setChatOpen(true);
        if (messages.length === 0) {
            // Add initial greeting message
            setMessages([
                {
                    id: '1',
                    sender: 'adviser',
                    text: `Hello! I'm ${adviser?.name}. I'm here to help you with cinema therapy and guided film experiences. How can I assist you today?`,
                    timestamp: new Date()
                }
            ]);
        }
    };

    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;

        // Add user message
        const userMessage: Message = {
            id: Date.now().toString(),
            sender: 'user',
            text: inputValue,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setSendingMessage(true);

        try {
            // Call Gemini API through our chat endpoint
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: inputValue,
                    adviserName: adviser?.name,
                    conversationHistory: messages
                })
            });

            if (!response.ok) {
                throw new Error('Failed to get response from adviser');
            }

            const data = await response.json();
            
            const adviserMessage: Message = {
                id: (Date.now() + 1).toString(),
                sender: 'adviser',
                text: data.message,
                timestamp: new Date(),
                movies: data.movies
            };
            
            setMessages(prev => [...prev, adviserMessage]);
        } catch (error) {
            console.error('Error sending message:', error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                sender: 'adviser',
                text: 'I apologize, but I encountered an issue. Please try again or check your connection.',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setSendingMessage(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white pt-8 pb-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <div className="flex items-center gap-3 mb-4">
                        <Sparkles className="w-8 h-8 text-purple-400" />
                        <h1 className="text-4xl font-bold">Meet Your Advisers</h1>
                    </div>
                    <p className="text-neutral-400 text-lg">
                        Licensed therapists specializing in cinema therapy and guided film experiences.
                    </p>
                </div>

                {adviser && (
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-gradient-to-br from-purple-900/20 to-neutral-900 rounded-xl p-8 border border-purple-500/30">
                            <div className="flex items-start gap-6 mb-6">
                                <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center text-3xl font-bold">
                                    {adviser.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-3xl font-bold mb-2">{adviser.name}</h2>
                                    <p className="text-purple-300 text-lg mb-2">{adviser.specialty}</p>
                                    <div className="flex items-center gap-2 text-sm text-neutral-400">
                                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                        <span>Featured Adviser</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-2 text-purple-400">About</h3>
                                    <p className="text-neutral-300 leading-relaxed">{adviser.bio}</p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="bg-neutral-900/50 rounded-lg p-4 border border-neutral-800">
                                        <h3 className="text-sm font-semibold mb-2 text-neutral-400 uppercase tracking-wider">Experience</h3>
                                        <p className="text-white">{adviser.experience}</p>
                                    </div>

                                    <div className="bg-neutral-900/50 rounded-lg p-4 border border-neutral-800">
                                        <h3 className="text-sm font-semibold mb-2 text-neutral-400 uppercase tracking-wider">Availability</h3>
                                        <p className="text-white">{adviser.availability}</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold mb-2 text-purple-400">Therapeutic Approach</h3>
                                    <p className="text-neutral-300 leading-relaxed">{adviser.approach}</p>
                                </div>

                                <div className="pt-6 border-t border-neutral-800">
                                    <button 
                                        onClick={handleStartChat}
                                        className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors">
                                        <MessageCircle className="w-5 h-5" />
                                        Start Chat
                                    </button>
                                    <p className="text-center text-sm text-neutral-500 mt-3">
                                        Chat with your adviser anytime
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                                <p className="text-sm text-blue-300">
                                    <strong>Note:</strong> This is a placeholder adviser profile. Real adviser profiles will be loaded from the database once you connect Supabase.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Chat Modal */}
            {chatOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-end z-50">
                    <div className="w-full md:w-96 bg-neutral-900 border-t border-purple-500/30 rounded-t-xl md:rounded-xl md:m-4 md:bottom-4 md:right-4 flex flex-col h-screen md:h-96">
                        {/* Chat Header */}
                        <div className="flex items-center justify-between p-4 border-b border-neutral-800">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center text-sm font-bold">
                                    {adviser?.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <p className="font-semibold text-white">{adviser?.name}</p>
                                    <p className="text-xs text-neutral-400">Online</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setChatOpen(false)}
                                className="text-neutral-400 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map(message => (
                                <div 
                                    key={message.id}
                                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-xs ${message.sender === 'user' ? '' : 'w-full'}`}>
                                        <div 
                                            className={`px-4 py-2 rounded-lg ${
                                                message.sender === 'user' 
                                                    ? 'bg-purple-600 text-white' 
                                                    : 'bg-neutral-800 text-neutral-200'
                                            }`}>
                                            <p className="text-sm">{message.text}</p>
                                        </div>
                                        {message.movies && message.movies.length > 0 && (
                                            <div className="mt-2 space-y-2">
                                                {message.movies.map(movie => (
                                                    <a
                                                        key={movie.id}
                                                        href={`/films/tmdb/${movie.id}`}
                                                        className="block bg-neutral-700 hover:bg-neutral-600 rounded-lg p-2 transition-colors text-xs"
                                                    >
                                                        <p className="font-semibold text-white truncate">{movie.title}</p>
                                                        <p className="text-neutral-300 text-xs">{movie.release_date?.split('-')[0]}</p>
                                                    </a>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {sendingMessage && (
                                <div className="flex justify-start">
                                    <div className="bg-neutral-800 text-neutral-200 px-4 py-2 rounded-lg">
                                        <div className="flex gap-1">
                                            <div className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce"></div>
                                            <div className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                            <div className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <div className="border-t border-neutral-800 p-4">
                            <div className="flex gap-2">
                                <input 
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                    placeholder="Type your message..."
                                    className="flex-1 bg-neutral-800 text-white px-3 py-2 rounded-lg text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                                <button 
                                    onClick={handleSendMessage}
                                    disabled={sendingMessage || !inputValue.trim()}
                                    className="bg-purple-600 hover:bg-purple-700 disabled:bg-neutral-700 text-white p-2 rounded-lg transition-colors">
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
