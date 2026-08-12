import React, { useState } from 'react';
import axios from 'axios';
import { Camera, Image as ImageIcon, ShieldCheck, AlertCircle, Clock, Stethoscope } from 'lucide-react';
import ResultCard from './ResultCard';
import LoadingSpinner from './LoadingSpinner';
import ResponseFormatter from './ResponseFormatter';

export default function SkinAnalyzer() {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setResult(null);
            setError('');
        }
    };

    const handleAnalyze = async () => {
        if (!file) return;
        setLoading(true);
        setError('');

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/analyze-skin`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setResult(response.data);
        } catch (err) {
            setError(err.response?.data?.detail || 'An error occurred while analyzing the image.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-10 animate-slide-up">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
                    <div>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Skin Condition Analysis</h2>
                        <p className="text-slate-500 text-lg">Upload a clear photo of the skin area for AI-powered observation.</p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-2xl">
                        <Camera className="text-blue-600" size={32} />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className="relative group">
                        <input
                            type="file"
                            onChange={handleFileChange}
                            accept="image/*"
                            className="hidden"
                            id="skin-upload"
                        />
                        <label
                            htmlFor="skin-upload"
                            className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${preview ? 'border-blue-400 bg-blue-50/30 dark:bg-blue-900/10' : 'border-slate-200 dark:border-slate-800 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'}`}
                        >
                            {preview ? (
                                <div className="relative w-full h-full p-2">
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-xl shadow-sm" />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
                                        <p className="text-white font-bold px-4 py-2 bg-black/40 rounded-full backdrop-blur-sm">Change Image</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <div className="p-4 bg-slate-50 rounded-full mb-4">
                                        <ImageIcon className="text-slate-400" size={32} />
                                    </div>
                                    <p className="mb-2 text-sm text-slate-700 font-semibold uppercase tracking-wider">Click to upload photo</p>
                                    <p className="text-xs text-slate-400">PNG, JPG or JPEG (Max 10MB)</p>
                                </div>
                            )}
                        </label>
                    </div>

                    <div className="flex flex-col justify-center space-y-4">
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <h4 className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                                <ShieldCheck size={14} className="mr-2 text-blue-500" /> Image Quality
                            </h4>
                            <p className="text-sm text-slate-600">Ensure the area is well-lit and the focus is sharp for the most accurate AI observation.</p>
                        </div>
                        <button
                            onClick={handleAnalyze}
                            disabled={!file || loading}
                            className={`medical-button w-full h-14 flex justify-center items-center text-lg ${!file || loading ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
                        >
                            {loading ? (
                                <span className="flex items-center"><LoadingSpinner size="small" className="mr-3" /> Processing...</span>
                            ) : (
                                <span className="flex items-center"><Camera className="mr-2" size={20} /> Start AI Analysis</span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {error && (
                <div className="mt-8 p-6 bg-red-50 border border-red-100 rounded-2xl flex items-center text-red-800 shadow-sm animate-slide-up">
                    <AlertCircle className="mr-4 shrink-0" size={24} />
                    <p className="font-medium">{error}</p>
                </div>
            )}

            {result && (
                <ResultCard
                    title="Dermatological Analysis"
                    icon={<ShieldCheck size={28} />}
                    className="mt-12"
                    footer={
                        <div className="flex items-center p-4 bg-slate-50 rounded-xl border border-slate-100 text-slate-500 text-sm">
                            <AlertCircle size={16} className="mr-3 shrink-0" />
                            <p className="italic">{result.disclaimer}</p>
                        </div>
                    }
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Summary Column */}
                        <div className="lg:col-span-4 space-y-6">
                            <ResultCard.Section title="Urgency Index" variant="subtle" icon={<Clock size={16} />}>
                                <div className="space-y-4">
                                    <div className="flex items-end justify-between">
                                        <span className="text-4xl font-black text-slate-900">{result.urgency_score}<span className="text-xl text-slate-400 font-normal">/10</span></span>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${result.urgency_score > 7 ? 'bg-red-50 text-red-600 border-red-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                                            {result.urgency_score > 7 ? 'High Urgency' : 'Standard'}
                                        </span>
                                    </div>
                                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-1000 ease-out ${result.urgency_score > 7 ? 'bg-red-500' : 'bg-blue-500'}`}
                                            style={{ width: `${result.urgency_score * 10}%` }}
                                        />
                                    </div>
                                </div>
                            </ResultCard.Section>

                            <ResultCard.Section title="Provider Recommendation" variant="accent" icon={<Stethoscope size={16} />}>
                                <p className="font-bold text-blue-900 text-lg">{result.doctor_recommendation}</p>
                            </ResultCard.Section>
                        </div>

                        {/* Analysis Column */}
                        <div className="lg:col-span-8">
                            <ResultCard.Section title="AI Clinical Observations" variant="default" icon={<ShieldCheck size={16} />}>
                                <div className="bg-slate-50/50 rounded-xl p-6 border border-slate-100">
                                    <ResponseFormatter text={result.observation} />
                                </div>
                            </ResultCard.Section>
                        </div>
                    </div>
                </ResultCard>
            )}
        </div>
    );
}
