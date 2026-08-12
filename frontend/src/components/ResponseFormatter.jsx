import React from 'react';

/**
 * Parses raw AI text and renders it with professional styling.
 * Handles headers (##), bullet points (- or *), and bold (**).
 */
export default function ResponseFormatter({ text }) {
    if (!text) return null;

    // Split text into lines
    const lines = text.split('\n');

    return (
        <div className="space-y-4">
            {lines.map((line, index) => {
                const trimmed = line.trim();
                if (!trimmed) return <div key={index} className="h-2" />;

                // Header Check (##)
                if (trimmed.startsWith('##')) {
                    return (
                        <h4 key={index} className="report-section-title mt-6 first:mt-0">
                            {trimmed.replace(/^##\s*/, '')}
                        </h4>
                    );
                }

                // Bullet Point Check (- or *)
                if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
                    return (
                        <div key={index} className="flex items-start space-x-3 group pl-2">
                            <div className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 group-hover:bg-blue-600 transition-colors shrink-0" />
                            <p className="text-slate-700 leading-relaxed font-medium">
                                {formatBold(trimmed.replace(/^[-*]\s*/, ''))}
                            </p>
                        </div>
                    );
                }

                // Standard Paragraph
                return (
                    <p key={index} className="text-slate-700 leading-relaxed">
                        {formatBold(trimmed)}
                    </p>
                );
            })}
        </div>
    );
}

// Helper to handle bold text (**text**)
function formatBold(text) {
    const parts = text.split(/(\*\*.*?\*\*)/);
    return parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return (
                <strong key={i} className="font-bold text-slate-900 border-b border-blue-100 pb-0.5">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        return part;
    });
}
