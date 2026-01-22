import React from "react";
import { Button } from "../ui/Button";

interface HeroProps {
    onStart: () => void;
    isLoading?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onStart, isLoading }) => {
    return (
        <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center min-h-[85vh]">

            {/* Background Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Main Content */}
            <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center gap-8">

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-white/10 backdrop-blur-md animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-sm font-medium text-slate-300 tracking-wide uppercase">VeriLearn Exam Pack</span>
                </div>

                {/* Headline */}
                <h1 className="text-balance animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                    Turn lecture playlists into{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500 italic font-serif">
                        evidence-backed
                    </span>{" "}
                    exam prep.
                </h1>

                {/* Subtext */}
                <p className="text-xl text-slate-400 max-w-2xl text-balance animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                    Paste a playlist, connect Gemini 3 Pro, and generate a comprehensive blueprint,
                    verified questions, and a mock exam with smart remediation in minutes.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                    <Button
                        size="xl"
                        onClick={onStart}
                        disabled={isLoading}
                        isLoading={isLoading}
                        className="h-14 px-8 text-lg bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)] transition-all duration-300"
                    >
                        Generate Exam Pack
                    </Button>

                    <Button
                        variant="secondary"
                        size="xl"
                        onClick={() => window.open("https://github.com/ALikesToCode", "_blank")}
                        className="h-14 px-8 text-lg border border-white/10 hover:bg-white/5 text-slate-300"
                    >
                        View on GitHub
                    </Button>
                </div>

            </div>

            {/* Floating Cards Visualization */}
            <div className="relative mt-20 w-full max-w-5xl h-64 md:h-80 perspective-[2000px] animate-in fade-in duration-1000 delay-500 hidden md:block">
                {/* Central Card */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 glass-premium rounded-2xl border border-white/10 p-6 flex flex-col justify-between transform hover:scale-105 transition-transform duration-500 z-20 shadow-2xl">
                    <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                        <span className="text-amber-400 font-serif text-2xl">A+</span>
                    </div>
                    <div className="space-y-3">
                        <div className="h-2 w-2/3 bg-white/10 rounded-full" />
                        <div className="h-2 w-full bg-white/5 rounded-full" />
                        <div className="h-2 w-full bg-white/5 rounded-full" />
                        <div className="h-2 w-full bg-white/5 rounded-full" />
                    </div>
                </div>

                {/* Left Card - Tilted */}
                <div className="absolute left-[25%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-72 glass-premium rounded-xl border border-white/5 p-5 flex flex-col justify-between transform -rotate-6 scale-90 opacity-60 z-10 animate-[float_6s_ease-in-out_infinite]">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                        <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <div className="space-y-2">
                        <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                        <div className="h-2 w-full bg-white/5 rounded-full" />
                    </div>
                </div>

                {/* Right Card - Tilted */}
                <div className="absolute right-[25%] top-1/2 translate-x-1/2 -translate-y-1/2 w-56 h-72 glass-premium rounded-xl border border-white/5 p-5 flex flex-col justify-between transform rotate-6 scale-90 opacity-60 z-10 animate-[float_8s_ease-in-out_infinite_reverse]">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div className="space-y-2">
                        <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                        <div className="h-2 w-full bg-white/5 rounded-full" />
                    </div>
                </div>
            </div>

        </section>
    );
};
