import React from 'react';
import { Activity, Loader2 } from 'lucide-react';

export default function LoadingSpinner({ text = "AI is analyzing...", className = "", size = "large" }) {
    if (size === "small") {
        return <Loader2 className={`animate-spin ${className}`} size={20} />;
    }

    return (
        <div className={`flex flex-col items-center justify-center p-12 animate-slide-up ${className}`}>
            <div className="relative group">
                <div className="absolute inset-0 bg-blue-400/20 rounded-full animate-ping scale-150 opacity-20" />
                <div className="relative z-10 p-6 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl text-white shadow-xl shadow-blue-200 animate-pulse">
                    <Activity size={40} className="animate-pulse" strokeWidth={2.5} />
                </div>
            </div>

            <div className="mt-8 text-center text-slate-800 dark:text-slate-200">
                <p className="text-xl font-black tracking-tight mb-2">{text}</p>
                <div className="flex items-center justify-center space-x-1">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
                </div>
                <p className="mt-4 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Consulting Medical Databases</p>
            </div>
        </div>
    );
}
