"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ServerError() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center px-4 text-center py-20">
      <div className="w-24 h-24 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
        <AlertTriangle className="w-12 h-12 text-red-500 dark:text-red-400" />
      </div>
      <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-3">
        Connection Issue
      </h2>
      <p className="text-zinc-600 dark:text-zinc-400 max-w-md mb-8 text-lg">
        We're having trouble connecting to our servers right now. It's not you, it's us.
      </p>
      <button 
        onClick={() => window.location.reload()} 
        className="group flex items-center gap-2 px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full font-bold hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
        Try Again
      </button>
    </div>
  );
}
