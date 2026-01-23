import React, { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className = "", ...props }, ref) => {
        return (
            <div className="flex flex-col gap-2 w-full">
                {label && (
                    <label className="text-sm font-semibold text-slate-200">
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    className={`
                        w-full px-4 py-3 rounded-xl bg-slate-950/60 border
                        text-white placeholder-slate-500 font-sans text-base outline-none transition-all duration-200
                        hover:bg-slate-950/80 focus:bg-slate-900 focus:ring-2 focus:ring-teal-400/30
                        ${error ? "border-red-500 focus:border-red-400" : "border-white/10 focus:border-teal-300"}
                        ${className}
                    `}
                    {...props}
                />
                {error && <span className="text-xs text-red-400">{error}</span>}
            </div>
        );
    }
);

Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, error, className = "", ...props }, ref) => {
        return (
            <div className="flex flex-col gap-2 w-full">
                {label && (
                    <label className="text-sm font-semibold text-slate-200">
                        {label}
                    </label>
                )}
                <textarea
                    ref={ref}
                    className={`
                        w-full px-4 py-3 rounded-xl bg-slate-950/60 border min-h-[120px] resize-y
                        text-white placeholder-slate-500 font-sans text-base outline-none transition-all duration-200
                        hover:bg-slate-950/80 focus:bg-slate-900 focus:ring-2 focus:ring-teal-400/30
                        ${error ? "border-red-500 focus:border-red-400" : "border-white/10 focus:border-teal-300"}
                        ${className}
                    `}
                    {...props}
                />
                {error && <span className="text-xs text-red-400">{error}</span>}
            </div>
        );
    }
);

Textarea.displayName = "Textarea";
