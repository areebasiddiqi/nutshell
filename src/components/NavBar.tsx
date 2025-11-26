'use client';

import Link from 'next/link';
import { Film, User, Menu, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';

export default function NavBar() {
    const { user, signOut } = useAuth();
    const [showUserMenu, setShowUserMenu] = useState(false);

    return (
        <nav className="bg-neutral-900 text-white border-b border-neutral-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex-shrink-0 font-bold text-xl tracking-wider text-purple-400">
                            CATHARSIS
                        </Link>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <Link href="/library" className="hover:bg-neutral-800 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    Library
                                </Link>
                                <Link href="/advisers" className="hover:bg-neutral-800 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    Advisers
                                </Link>
                                <Link href="/festivals" className="hover:bg-neutral-800 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    Mini-Festivals
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-4 flex items-center md:ml-6 gap-4">
                            {user ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setShowUserMenu(!showUserMenu)}
                                        className="flex items-center gap-2 bg-neutral-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-neutral-700 transition-colors"
                                    >
                                        <User className="h-5 w-5" />
                                        <span>{user.email}</span>
                                    </button>
                                    {showUserMenu && (
                                        <div className="absolute right-0 mt-2 w-48 bg-neutral-800 rounded-lg shadow-lg border border-neutral-700 py-2 z-50">
                                            <Link
                                                href="/profile"
                                                className="block px-4 py-2 text-sm hover:bg-neutral-700 transition-colors"
                                                onClick={() => setShowUserMenu(false)}
                                            >
                                                Profile
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    signOut();
                                                    setShowUserMenu(false);
                                                }}
                                                className="w-full text-left px-4 py-2 text-sm hover:bg-neutral-700 transition-colors flex items-center gap-2 text-red-400"
                                            >
                                                <LogOut className="h-4 w-4" />
                                                Sign Out
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <Link
                                        href="/auth/login"
                                        className="px-4 py-2 text-sm font-medium hover:text-purple-400 transition-colors"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        href="/auth/signup"
                                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-full text-sm font-medium transition-colors"
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button className="bg-neutral-800 inline-flex items-center justify-center p-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-700 focus:outline-none">
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
