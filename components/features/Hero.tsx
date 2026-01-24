import React from "react";
import { Button } from "../ui/Button";
import { useTypewriter, useScrambleText } from "../../lib/hooks";

interface HeroProps {
    onStart: () => void;
    isLoading?: boolean;
}

const TelemetryItem: React.FC<{ label: string; value: string }> = ({ label, value }) => {
    const scrambledValue = useScrambleText(value, 40, 2000);
    return (
        <div
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
        >
            <span className="text-slate-300">{label}</span>
            <span className="text-teal-200 font-mono">{scrambledValue}</span>
        </div>
    );
};

export const Hero: React.FC<HeroProps> = ({ onStart, isLoading }) => {
    const heroText = "Convert lecture signals into verified exam missions.";
    const { displayText } = useTypewriter(heroText, 40);

    return (
        <section className="hero-scale relative w-full max-w-6xl mx-auto px-6 py-[var(--hero-section-pad)] grid gap-[var(--hero-grid-gap)] lg:grid-cols-[1.1fr_0.9fr] items-center">
            {/* Dynamic Background */}
            <div className="absolute -left-16 top-24 h-56 w-56 rounded-full bg-teal-400/20 blur-[120px] pointer-events-none animate-pulse" />
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-amber-400/20 blur-[140px] pointer-events-none animate-pulse delay-700" />

            <div className="relative z-10 space-y-[var(--hero-stack-gap)]">
                <div className="inline-flex items-center gap-3 rounded-full border border-teal-400/30 bg-teal-400/10 px-[var(--hero-pill-x)] py-[var(--hero-pill-y)] text-[var(--hero-tag-size)] uppercase tracking-[0.35em] text-teal-200">
                    <span className="h-2 w-2 rounded-full bg-teal-300 animate-pulse" />
                    Mission Ops Online
                </div>

                <h1 className="relative text-balance min-h-[3.3em] text-[var(--hero-h1-size)]" aria-label={heroText}>
                    <span
                        aria-hidden="true"
                        data-testid="hero-headline-reserved"
                        className="invisible block"
                    >
                        {heroText}
                    </span>
                    <span aria-hidden="true" className="absolute inset-0 w-full">
                        <span
                            data-testid="hero-headline-display"
                            className="bg-[linear-gradient(120deg,#ffffff_10%,#b9f3eb_55%,#fde68a_100%)] bg-clip-text text-transparent"
                        >
                            {displayText}
                        </span>
                        <span className="animate-pulse ml-1 text-teal-400">_</span>
                    </span>
                </h1>

                <p className="max-w-xl text-balance text-[var(--hero-body-size)]">
                    Feed a playlist, link Gemini, and generate an evidence-backed blueprint,
                    question bank, and mock exam with automated remediation in minutes.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-[var(--hero-cta-gap)]">
                    <Button
                        size="xl"
                        onClick={onStart}
                        disabled={isLoading}
                        isLoading={isLoading}
                        className="h-[var(--hero-cta-height)] !px-[var(--hero-cta-x)] !py-[var(--hero-cta-y)] !text-[var(--hero-cta-text)] uppercase tracking-[0.3em] group relative overflow-hidden"
                    >
                        <span className="relative z-10">Initiate Launch</span>
                        <div className="absolute inset-0 bg-teal-300/20 translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
                    </Button>
                    <Button
                        variant="secondary"
                        size="xl"
                        onClick={() => window.open("https://github.com/ALikesToCode", "_blank")}
                        className="h-[var(--hero-cta-height)] !px-[var(--hero-cta-x)] !py-[var(--hero-cta-y)] !text-[var(--hero-cta-text)] uppercase tracking-[0.3em]"
                    >
                        View Repository
                    </Button>
                </div>

                <div className="grid gap-[var(--hero-tag-gap)] sm:grid-cols-3 text-[var(--hero-tag-size)] uppercase tracking-[0.3em] text-slate-400">
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-[var(--hero-pill-x)] py-[var(--hero-pill-y)] hover:bg-white/10 transition-colors cursor-default">
                        Signal Scan
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-[var(--hero-pill-x)] py-[var(--hero-pill-y)] hover:bg-white/10 transition-colors cursor-default">
                        Evidence Map
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-[var(--hero-pill-x)] py-[var(--hero-pill-y)] hover:bg-white/10 transition-colors cursor-default">
                        Training Deck
                    </div>
                </div>
            </div>

            <div className="relative z-10">
                <div className="rounded-3xl border border-teal-400/20 bg-slate-950/60 p-6 shadow-[0_0_40px_rgba(45,212,191,0.12)] backdrop-blur-sm">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                        <span>Telemetry</span>
                        <span className="text-teal-300 flex items-center gap-2">
                            Live <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span></span>
                        </span>
                    </div>
                    <div className="mt-6 grid gap-4">
                        {[
                            { label: "Playlist Lock", value: "Secured" },
                            { label: "Evidence Chains", value: "Verified" },
                            { label: "Exam Runtime", value: "Auto" },
                            { label: "Coach Loop", value: "Standby" }
                        ].map((item) => (
                            <TelemetryItem key={item.label} label={item.label} value={item.value} />
                        ))}
                    </div>
                </div>

                <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full border border-amber-300/40 bg-amber-300/10 blur-[1px] animate-spin-slow" />
            </div>
        </section>
    );
};
