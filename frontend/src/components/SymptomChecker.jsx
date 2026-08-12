import React, { useState } from 'react';
import axios from 'axios';
import { Activity, AlertTriangle, ShieldCheck, Stethoscope, Clock, ClipboardList } from 'lucide-react';
import ResultCard from './ResultCard';
import LoadingSpinner from './LoadingSpinner';
import ResponseFormatter from './ResponseFormatter';

export default function SymptomChecker() {
    const [symptoms, setSymptoms] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleCheck = async () => {
        if (!symptoms.trim()) return;
        setLoading(true);
        setError('');
        setResult(null);

        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/check-symptoms`, { symptoms });
            setResult(response.data);
        } catch (err) {
            setError(err.response?.data?.detail || 'An error occurred while checking symptoms.');
        } finally {
            setLoading(false);
        }
    };

    const getSeverityDetails = (severity) => {
        switch (severity?.toLowerCase()) {
            case 'low': return { color: 'text-emerald-700 bg-emerald-50 border-emerald-100', label: 'Low Risk' };
            case 'medium': return { color: 'text-amber-700 bg-amber-50 border-amber-100', label: 'Moderate Risk' };
            case 'high': return { color: 'text-orange-700 bg-orange-50 border-orange-100', label: 'High Priority' };
            case 'emergency': return { color: 'text-red-700 bg-red-50 border-red-100', label: 'Emergency' };
            default: return { color: 'text-slate-700 bg-slate-50 border-slate-100', label: 'Unknown' };
        }
    };

    const severity = getSeverityDetails(result?.severity);

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-10 animate-slide-up">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
                    <div>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Symptom Assessment</h2>
                        <p className="text-slate-500 text-lg">Describe your symptoms in detail for an AI clinical assessment.</p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-2xl">
                        <Activity className="text-blue-600" size={32} />
                    </div>
                </div>

                <div className="relative group mb-8">
                    <textarea
                        value={symptoms}
                        onChange={(e) => setSymptoms(e.target.value)}
                        placeholder="e.g. I have a sharp pain in my lower abdomen, starting 3 hours ago, accompanied by nausea..."
                        className="w-full h-48 p-6 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all resize-none text-slate-700 dark:text-slate-300 bg-slate-50/50 dark:bg-slate-900/50 text-lg"
                        maxLength={1000}
                    />
                    <div className="absolute bottom-4 right-4 text-xs text-slate-400 font-bold bg-white/80 px-2 py-1 rounded-md backdrop-blur-sm">
                        {symptoms.length} / 1000
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        onClick={handleCheck}
                        disabled={!symptoms.trim() || loading}
                        className={`medical-button min-w-[200px] h-14 flex justify-center items-center text-lg ${!symptoms.trim() || loading ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
                    >
                        {loading ? (
                            <span className="flex items-center"><LoadingSpinner size="small" className="mr-3" /> Consulting AI...</span>
                        ) : (
                            <span className="flex items-center"><Stethoscope className="mr-2" size={20} /> Analyze Symptoms</span>
                        )}
                    </button>
                </div>
            </div>

            {error && (
                <div className="mt-8 p-6 bg-red-50 border border-red-100 rounded-2xl flex items-center text-red-800 shadow-sm animate-slide-up">
                    <AlertTriangle className="mr-4 shrink-0" size={24} />
                    <p className="font-medium">{error}</p>
                </div>
            )}

            {result && (
                <ResultCard
                    title="Clinical Assessment Report"
                    icon={<ClipboardList size={28} />}
                    className="mt-12"
                    footer={
                        <div className="flex items-center p-4 bg-slate-50 rounded-xl border border-slate-100 text-slate-500 text-sm italic">
                            <Activity size={16} className="mr-3 shrink-0" />
                            <p>{result.disclaimer}</p>
                        </div>
                    }
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Summary Column */}
                        <div className="lg:col-span-12">
                            <div className="flex flex-wrap gap-4 mb-4">
                                <div className={`flex items-center px-4 py-2 rounded-xl border font-bold ${severity.color}`}>
                                    <Clock size={18} className="mr-2" />
                                    {severity.label}
                                </div>
                                <div className="flex items-center px-4 py-2 bg-blue-50 border border-blue-100 text-blue-800 rounded-xl font-bold">
                                    <Stethoscope size={18} className="mr-2" />
                                    {result.recommendation}
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-4 space-y-6">
                            <ResultCard.Section title="Possible Conditions" variant="subtle" icon={<ShieldCheck size={16} />}>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {result.conditions && result.conditions.length > 0 ? (
                                        result.conditions.map((condition, idx) => (
                                            <span key={idx} className="bg-white text-slate-700 px-4 py-1.5 rounded-full text-sm font-semibold border border-slate-200 shadow-sm hover:border-blue-300 transition-colors">
                                                {condition}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-slate-400 italic">No specific conditions identified.</span>
                                    )}
                                </div>
                            </ResultCard.Section>
                        </div>

                        <div className="lg:col-span-8">
                            <ResultCard.Section title="AI Clinical Advice" variant="default" icon={<Activity size={16} />}>
                                <div className="bg-slate-50/50 rounded-xl p-6 border border-slate-100">
                                    <ResponseFormatter text={result.advice} />
                                </div>
                            </ResultCard.Section>
                        </div>
                    </div>
                </ResultCard>
            )}
        </div>
    );
}
