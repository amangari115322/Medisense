import React, { useState } from 'react';
import axios from 'axios';
import { Camera, FileText, Pill, Search, ShieldCheck, AlertCircle, Info, Stethoscope, ChevronRight } from 'lucide-react';
import ResultCard from './ResultCard';
import LoadingSpinner from './LoadingSpinner';
import ResponseFormatter from './ResponseFormatter';

export default function PrescriptionScanner() {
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
            const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/analyze-prescription`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setResult(response.data);
        } catch (err) {
            setError(err.response?.data?.detail || 'An error occurred while scanning the prescription.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-5xl mx-auto">
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8 md:p-12 animate-slide-up">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-8">
                    <div className="max-w-xl">
                        <div className="flex items-center space-x-2 mb-3">
                            <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] uppercase font-black tracking-widest rounded-full border border-blue-100">
                                AI Optical OCR
                            </span>
                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] uppercase font-black tracking-widest rounded-full border border-emerald-100">
                                fda verified
                            </span>
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Prescription Scanner</h2>
                        <p className="text-slate-500 text-lg leading-relaxed">
                            Upload your handwritten or printed prescription to extract medicine details and safety information automatically.
                        </p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
                        <FileText className="text-blue-600" size={48} />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="group relative">
                        <input
                            type="file"
                            onChange={handleFileChange}
                            accept="image/*"
                            className="hidden"
                            id="prescription-upload"
                        />
                        <label
                            htmlFor="prescription-upload"
                            className={`flex flex-col items-center justify-center w-full h-[320px] border-2 border-dashed rounded-[2rem] cursor-pointer transition-all duration-500 ${preview ? 'border-blue-400 bg-blue-50/20' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'}`}
                        >
                            {preview ? (
                                <div className="relative w-full h-full p-4">
                                    <img src={preview} alt="Prescription" className="w-full h-full object-contain rounded-2xl" />
                                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all rounded-2xl backdrop-blur-sm">
                                        <p className="text-white font-bold px-6 py-2 border-2 border-white rounded-full">Replace Document</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center text-center px-10">
                                    <div className="p-6 bg-blue-50 text-blue-500 rounded-3xl mb-4 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                        <Camera size={36} />
                                    </div>
                                    <p className="text-slate-900 font-bold mb-1">Upload Prescription</p>
                                    <p className="text-slate-400 text-sm">Tap to browse or drag and drop your file here</p>
                                </div>
                            )}
                        </label>
                    </div>

                    <div className="flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                            <div className="flex items-start space-x-4 p-5 bg-slate-50/80 rounded-2xl border border-slate-100">
                                <div className="mt-1 p-2 bg-white rounded-lg shadow-sm">
                                    <Info className="text-blue-500" size={18} />
                                </div>
                                <div className="text-sm">
                                    <p className="font-bold text-slate-800 mb-1">OCR Processing</p>
                                    <p className="text-slate-500">Our AI identifies medicine names, dosage, and frequency from handwritten text.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4 p-5 bg-slate-50/80 rounded-2xl border border-slate-100">
                                <div className="mt-1 p-2 bg-white rounded-lg shadow-sm">
                                    <ShieldCheck className="text-emerald-500" size={18} />
                                </div>
                                <div className="text-sm">
                                    <p className="font-bold text-slate-800 mb-1">FDA Safety Check</p>
                                    <p className="text-slate-500">Each identified drug is cross-referenced with official FDA databases for side effects.</p>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleAnalyze}
                            disabled={!file || loading}
                            className={`medical-button w-full h-16 flex justify-center items-center text-xl tracking-tight group ${!file || loading ? 'opacity-50 grayscale cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <span className="flex items-center"><LoadingSpinner size="small" className="mr-3" /> Digitizing Record...</span>
                            ) : (
                                <span className="flex items-center">Scan Document <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} /></span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {error && (
                <div className="mt-8 p-6 bg-red-50 border border-red-100 rounded-3xl flex items-center text-red-800 shadow-sm animate-slide-up">
                    <AlertCircle className="mr-4 shrink-0" size={24} />
                    <p className="font-bold">{error}</p>
                </div>
            )}

            {result && (
                <div className="mt-12 space-y-8 animate-slide-up">
                    <ResultCard
                        title="Extraction & Safety Report"
                        icon={<FileText size={28} />}
                        footer={
                            <div className="flex items-center text-slate-400 text-xs font-medium uppercase tracking-widest bg-slate-50/50 p-4 rounded-xl border border-slate-100/50">
                                <Search size={14} className="mr-2" /> Data pulled from OpenFDA Databases
                            </div>
                        }
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <ResultCard.Section title="Digital Extraction" variant="subtle" icon={<Pill size={16} />}>
                                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-inner">
                                    <ResponseFormatter text={result.analysis} />
                                </div>
                            </ResultCard.Section>

                            <ResultCard.Section title="Pharmacovigilance Data" variant="default" icon={<ShieldCheck size={16} />}>
                                {result.medicines && result.medicines.length > 0 ? (
                                    <div className="space-y-4">
                                        {result.medicines.map((med, idx) => (
                                            <div key={idx} className="group p-5 bg-white rounded-2xl border border-slate-100 hover:border-blue-400 transition-all shadow-sm">
                                                <div className="flex items-center justify-between mb-3">
                                                    <h5 className="font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{med.name}</h5>
                                                    <span className="text-[10px] font-black bg-slate-50 px-2 py-0.5 rounded-full text-slate-400 border border-slate-100">FDA LISTED</span>
                                                </div>
                                                <div className="space-y-3">
                                                    <div>
                                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Common Side Effects</p>
                                                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 hover:line-clamp-none transition-all cursor-help">{med.side_effects || 'No standard adverse effects listed.'}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Usage Summary</p>
                                                        <p className="text-sm text-slate-600 italic leading-relaxed">{med.usage || 'Refer to pharmacist for specific instructions.'}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-10 text-slate-400">
                                        <AlertCircle size={32} className="mb-2 opacity-20" />
                                        <p className="text-sm font-bold uppercase tracking-widest opacity-50">No drugs found</p>
                                    </div>
                                )}
                            </ResultCard.Section>
                        </div>
                    </ResultCard>

                    <div className="p-8 bg-amber-50 rounded-[2rem] border border-amber-100 flex items-start space-x-6 text-amber-900 shadow-sm border-l-8 border-l-amber-500">
                        <Stethoscope className="shrink-0 mt-1 text-amber-600" size={32} />
                        <div>
                            <h4 className="font-black text-xl mb-2 text-amber-900">Final Verification Required</h4>
                            <p className="text-amber-800 leading-relaxed font-medium">
                                This analysis is provided for informational purposes only. Handwritten prescriptions can be misread by AI. **Always confirm the exact medication and dosage with your licensed pharmacist before use.**
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
