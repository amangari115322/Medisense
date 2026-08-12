import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function ResultCard({ title, icon, children, className = '', footer }) {
    return (
        <div className={`premium-card p-6 md:p-8 animate-slide-up shadow-lg ${className}`}>
            {title && (
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            {icon}
                        </div>
                        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
                            {title}
                        </h2>
                    </div>
                    <div className="hidden sm:flex items-center px-3 py-1 bg-slate-50 text-slate-500 text-xs font-bold rounded-full uppercase tracking-wider border border-slate-100">
                        AI Verified <ChevronRight size={14} className="ml-1" />
                    </div>
                </div>
            )}

            <div className="space-y-8">
                {children}
            </div>

            {footer && (
                <div className="mt-8 pt-6 border-t border-slate-50">
                    {footer}
                </div>
            )}
        </div>
    );
}

ResultCard.Section = ({ title, children, variant = 'default', icon }) => {
    const variants = {
        default: 'bg-white border-slate-100',
        subtle: 'bg-slate-50 border-slate-200',
        accent: 'bg-blue-50 border-blue-100',
        warning: 'bg-amber-50 border-amber-100',
        error: 'bg-red-50 border-red-100',
    };

    return (
        <div className={`p-5 rounded-2xl border ${variants[variant]} transition-all hover:shadow-md`}>
            {title && (
                <div className="flex items-center space-x-2 mb-3">
                    {icon && <div className="text-slate-400">{icon}</div>}
                    <h4 className="report-section-title !mb-0">{title}</h4>
                </div>
            )}
            <div className="text-slate-700 text-base leading-relaxed">
                {children}
            </div>
        </div>
    );
};
