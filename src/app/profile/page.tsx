'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { User, Mail, Shield, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function ProfilePage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [userRole, setUserRole] = useState<string>('viewer');

    useEffect(() => {
        if (!loading && !user) {
            router.push('/auth/login');
        }
    }, [user, loading, router]);

    useEffect(() => {
        const fetchUserRole = async () => {
            if (user) {
                const { data } = await supabase
                    .from('profiles')
                    .select('role')
                    .eq('id', user.id)
                    .single();

                if (data) {
                    setUserRole(data.role);
                }
            }
        };

        fetchUserRole();
    }, [user]);

    if (loading) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
            </div>
        );
    }

    if (!user) {
        return null;
    }

    const getRoleBadge = (role: string) => {
        const badges = {
            viewer: { color: 'bg-blue-500/20 text-blue-300 border-blue-500/30', label: 'Viewer' },
            adviser: { color: 'bg-green-500/20 text-green-300 border-green-500/30', label: 'Adviser' },
            programmer: { color: 'bg-purple-500/20 text-purple-300 border-purple-500/30', label: 'Programmer' }
        };
        return badges[role as keyof typeof badges] || badges.viewer;
    };

    const roleBadge = getRoleBadge(userRole);

    return (
        <div className="min-h-screen bg-black text-white pt-8 pb-20 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Profile</h1>

                <div className="bg-neutral-900 rounded-xl p-8 border border-neutral-800 space-y-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center">
                            <User className="w-10 h-10" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-semibold">{user.user_metadata?.full_name || 'User'}</h2>
                            <p className="text-neutral-400">{user.email}</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 p-4 bg-neutral-800 rounded-lg">
                            <Mail className="w-5 h-5 text-purple-400" />
                            <div>
                                <p className="text-sm text-neutral-400">Email</p>
                                <p className="font-medium">{user.email}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-neutral-800 rounded-lg">
                            <Shield className="w-5 h-5 text-purple-400" />
                            <div className="flex-1">
                                <p className="text-sm text-neutral-400">Role</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${roleBadge.color}`}>
                                        {roleBadge.label}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-neutral-800 rounded-lg">
                            <User className="w-5 h-5 text-purple-400" />
                            <div>
                                <p className="text-sm text-neutral-400">Account Created</p>
                                <p className="font-medium">
                                    {new Date(user.created_at).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>

                    {userRole === 'programmer' && (
                        <div className="mt-6 p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
                            <p className="text-sm text-purple-300">
                                <strong>Programmer Access:</strong> You can create and curate Mini-Festivals for the community.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
