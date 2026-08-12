import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

export default function Disclaimer() {
    return (
        <div className="mt-16 mb-10 pb-12 animate-slide-up">
            <div className="glass-morphism p-8 rounded-[2rem] border border-slate-200/60 shadow-xl shadow-slate-200/20 relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <ShieldCheck size={80} />
                </div>

                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="p-4 bg-amber-50 rounded-2xl text-amber-600 shadow-inner">
                        <AlertTriangle size={28} />
                    </div>

                    <div className="flex-grow">
                        <div className="flex items-center space-x-2 mb-2">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">Legal Medical Disclaimer</span>
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed max-w-3xl">
                            <strong className="text-slate-800">MediSense AI</strong> provides analytical information for educational and informational purposes only. This is <span className="text-amber-700 font-bold decoration-amber-200 decoration-2 underline-offset-2">NOT a substitute for professional medical advice</span>, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
                        </p>
                    </div>

                    <div className="shrink-0">
                        <div className="text-[10px] font-bold text-slate-300 uppercase vertical-text tracking-widest hidden lg:block">Authorized AI Assistant</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
