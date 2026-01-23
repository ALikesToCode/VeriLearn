import React from "react";
import { Button } from "../ui/Button";

interface HeroProps {
    onStart: () => void;
    isLoading?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onStart, isLoading }) => {
    return (
        <section className="relative w-full max-w-6xl mx-auto px-6 py-16 lg:py-24 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
            <div className="absolute -left-16 top-24 h-56 w-56 rounded-full bg-teal-400/20 blur-[120px] pointer-events-none" />
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-amber-400/20 blur-[140px] pointer-events-none" />

            <div className="relative z-10 space-y-8">
                <div className="inline-flex items-center gap-3 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-teal-200">
                    <span className="h-2 w-2 rounded-full bg-teal-300 animate-pulse" />
                    Mission Ops Online
                </div>

                <h1 className="text-balance">
                    Convert lecture signals into verified exam missions.
                </h1>

                <p className="max-w-xl text-balance">
                    Feed a playlist, link Gemini, and generate an evidence-backed blueprint,
                    question bank, and mock exam with automated remediation in minutes.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <Button
                        size="xl"
                        onClick={onStart}
                        disabled={isLoading}
                        isLoading={isLoading}
                        className="h-14 px-10 text-base uppercase tracking-[0.3em]"
                    >
                        Initiate Launch
                    </Button>
                    <Button
                        variant="secondary"
                        size="xl"
                        onClick={() => window.open("https://github.com/ALikesToCode", "_blank")}
                        className="h-14 px-8 text-sm uppercase tracking-[0.3em]"
                    >
                        View Repository
                    </Button>
                </div>

                <div className="grid gap-3 sm:grid-cols-3 text-xs uppercase tracking-[0.3em] text-slate-400">
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                        Signal Scan
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                        Evidence Map
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                        Training Deck
                    </div>
                </div>
            </div>

            <div className="relative z-10">
                <div className="rounded-3xl border border-teal-400/20 bg-slate-950/60 p-6 shadow-[0_0_40px_rgba(45,212,191,0.12)]">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                        <span>Telemetry</span>
                        <span className="text-teal-300">Live</span>
                    </div>
                    <div className="mt-6 grid gap-4">
                        {[
                            { label: "Playlist Lock", value: "Secured" },
                            { label: "Evidence Chains", value: "Verified" },
                            { label: "Exam Runtime", value: "Auto" },
                            { label: "Coach Loop", value: "Standby" }
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                            >
                                <span className="text-slate-300">{item.label}</span>
                                <span className="text-teal-200">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full border border-amber-300/40 bg-amber-300/10 blur-[1px]" />
            </div>
        </section>
    );
};
