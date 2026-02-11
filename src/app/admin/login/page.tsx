"use client";

import { useState, useEffect } from "react";
import { signIn, useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Loader2, Lock, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminLoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { data: session, status } = useSession();

    useEffect(() => {
        if (status === "authenticated" && (session?.user as any).role === "admin") {
            router.push("/admin/dashboard");
        }
    }, [status, session, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const res = await signIn("credentials", {
                redirect: false,
                email,
                password,
            });

            if (res?.error) {
                setError("Invalid credentials or unauthorized access.");
            } else {
                // Double check session
                const forceRes = await fetch("/api/auth/session");
                const freshSession = await forceRes.json();

                if (freshSession?.user?.role === "admin") {
                    router.push("/admin/dashboard");
                } else {
                    setError("Access denied. You do not have administrative privileges.");
                }
            }
        } catch (err) {
            setError("An unexpected error occurred.");
        } finally {
            setIsLoading(false);
        }
    };

    if (status === "loading") {
        return (
            <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black">
                <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
            </div>
        );
    }

    if (status === "authenticated" && (session?.user as any).role !== "admin") {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-black p-4">
                <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-xl border border-zinc-100 dark:border-zinc-800 text-center max-w-md w-full">
                    <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-600 dark:text-red-400">
                        <Lock className="w-8 h-8" />
                    </div>
                    <h1 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Access Resticted</h1>
                    <p className="text-zinc-500 text-sm mb-8">
                        You are logged in as <span className="font-bold text-zinc-900 dark:text-white">{session?.user?.email}</span>,
                        but this account does not have administrative privileges.
                    </p>
                    <button
                        onClick={async () => {
                            await signOut({ redirect: false });
                            window.location.reload();
                        }}
                        className="w-full py-3 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-xl font-bold text-sm uppercase tracking-widest hover:opacity-90 transition-all"
                    >
                        Sign Out & Switch Account
                    </button>
                    <button
                        onClick={() => router.push("/")}
                        className="mt-4 text-xs font-bold text-zinc-400 hover:text-zinc-600 uppercase tracking-widest"
                    >
                        Return to Store
                    </button>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#F8F9FA] dark:bg-black flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-2xl border border-zinc-100 dark:border-zinc-800 p-10">
                    <div className="flex flex-col items-center mb-10">
                        <div className="w-16 h-16 bg-white/10 rounded-[1.25rem] flex items-center justify-center text-white shadow-xl shadow-white/5 mb-6">
                            <ShieldCheck className="w-8 h-8" />
                        </div>
                        <h1 className="text-3xl font-black text-zinc-900 dark:text-white">Admin Access</h1>
                        <p className="text-zinc-500 mt-2 text-sm">Secure authorization required</p>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 text-sm font-medium rounded-2xl flex items-center gap-3">
                            <Lock className="w-4 h-4 shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Email Terminal</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                                <input
                                    type="email"
                                    required
                                    placeholder="admin@store.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/10 focus:ring-2 focus:ring-white outline-none dark:text-white transition-all placeholder:text-zinc-600"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Secure Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/10 focus:ring-2 focus:ring-white outline-none dark:text-white transition-all placeholder:text-zinc-600"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-[1.25rem] font-black text-sm uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all shadow-xl shadow-zinc-200 dark:shadow-none disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                "Authorize Access"
                            )}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-zinc-100 dark:border-zinc-800 flex justify-center">
                        <button
                            onClick={() => router.push("/")}
                            className="text-xs font-bold text-zinc-400 hover:text-zinc-600 transition-colors uppercase tracking-widest"
                        >
                            Back to Storefront
                        </button>
                    </div>
                </div>
            </motion.div>
        </main>
    );
}
