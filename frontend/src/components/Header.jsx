import React from 'react';
import { Activity, ShieldCheck, UserCircle, Bell, Sun, Moon } from 'lucide-react';

export default function Header({ theme, toggleTheme }) {
    return (
        <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    <div className="flex items-center space-x-4">
                        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 rounded-2xl text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/40">
                            <Activity size={24} strokeWidth={2.5} />
                        </div>
                        <div>
                            <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-white leading-none mb-1">MediSense <span className="text-blue-600">AI</span></h1>
                            <div className="flex items-center text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                <ShieldCheck size={10} className="mr-1 text-emerald-500" /> Secure Medical Assistant
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2 sm:space-x-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 hover:shadow-md"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                        <button className="p-2.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                            <Bell size={20} />
                        </button>
                        <div className="h-8 w-[1px] bg-slate-100 dark:bg-slate-800 mx-1 hidden sm:block"></div>
                        <button className="flex items-center space-x-2 p-1.5 pr-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl hover:bg-white dark:hover:bg-slate-700 hover:shadow-md transition-all group">
                            <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <UserCircle size={20} />
                            </div>
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 hidden sm:block">User Profile</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
