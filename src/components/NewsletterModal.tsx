"use client";

import { useState, useEffect } from "react";
import { X, Mail, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NewsletterModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        const hasSeenNewsletter = localStorage.getItem("luxe-newsletter-seen");
        if (!hasSeenNewsletter) {
            const timer = setTimeout(() => {
                setIsOpen(true);
            }, 5000); // Show after 5 seconds
            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = () => {
        setIsOpen(false);
        localStorage.setItem("luxe-newsletter-seen", "true");
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => {
            handleClose();
        }, 2000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-md z-[200]"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg bg-white dark:bg-zinc-950 rounded-[3rem] shadow-2xl z-[210] overflow-hidden"
                    >
                        <button
                            onClick={handleClose}
                            className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors z-10"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="relative p-12 text-center">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

                            <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl flex items-center justify-center mx-auto mb-8 text-indigo-600">
                                <Mail className="w-10 h-10" />
                            </div>

                            {!isSubmitted ? (
                                <>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-[10px] font-black uppercase tracking-widest text-indigo-600 mb-4">
                                        <Sparkles className="w-3 h-3" /> Exclusive Access
                                    </div>
                                    <h2 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tighter mb-4">
                                        Join the Elite.
                                    </h2>
                                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-8 leading-relaxed">
                                        Be the first to discover our limited drops and private collections. Subscribe for a 10% welcome invitation.
                                    </p>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <input
                                            type="email"
                                            required
                                            placeholder="Enter your refined email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full px-8 py-5 rounded-[1.25rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 outline-none focus:border-indigo-500 transition-all font-bold text-sm text-center"
                                        />
                                        <button
                                            type="submit"
                                            className="w-full py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-[1.25rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] transition-all active:scale-95"
                                        >
                                            Enter the Circle
                                        </button>
                                        <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-4">
                                            We respect your digital privacy.
                                        </p>
                                    </form>
                                </>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="py-12"
                                >
                                    <div className="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                                        <CheckIcon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tighter mb-2">Welcome Aboard</h3>
                                    <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium tracking-tight">Your invitation is being prepared.</p>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

function CheckIcon({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
        >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
    );
}
