import React from "react";
import type { MissionStepId } from "../../lib/missionSteps";
import { useScrambleText } from "../../lib/hooks";

const STEPS: Array<{ id: MissionStepId; label: string; hint: string }> = [
  { id: "signal-intake", label: "Signal Intake", hint: "Playlist" },
  { id: "payload-config", label: "Payload Config", hint: "Exam setup" },
  { id: "systems-link", label: "Systems Link", hint: "API keys" },
  { id: "ignition", label: "Ignition", hint: "Generation" },
  { id: "mission-review", label: "Mission Review", hint: "Schedule + evidence" },
  { id: "training-deck", label: "Training Deck", hint: "Exam + coach" }
];

interface MissionRailProps {
  activeStep: MissionStepId;
  isArchiveActive: boolean;
  onArchive: () => void;
  onReset: () => void;
}

const StepLabel: React.FC<{ label: string; isActive: boolean }> = ({ label, isActive }) => {
  // Only scramble when active to draw attention, or on mount
  const display = useScrambleText(label, 40, 1000);
  return <span>{isActive ? display : label}</span>;
}

export const MissionRail: React.FC<MissionRailProps> = ({
  activeStep,
  isArchiveActive,
  onArchive,
  onReset
}) => {
  return (
    <aside className="relative flex w-full flex-col gap-6 border-b border-white/10 bg-slate-950/80 px-5 py-6 backdrop-blur-xl lg:h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-start lg:gap-2">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-200 flex items-center justify-center font-semibold animate-pulse">
            VL
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-slate-500">
              Mission Control
            </div>
            <div className="text-lg font-semibold text-white">VeriLearn</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-teal-400/40 bg-teal-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-teal-200 transition hover:border-teal-400/70 hover:bg-teal-400/20 hover:shadow-[0_0_15px_rgba(45,212,191,0.3)]"
        >
          New Mission
        </button>
      </div>

      <div className="space-y-3">
        <div className="text-[11px] uppercase tracking-[0.4em] text-slate-500">
          Navigation
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
          {STEPS.map((step, index) => {
            const isActive = step.id === activeStep;
            return (
              <button
                key={step.id}
                type="button"
                aria-current={isActive ? "step" : undefined}
                className={`min-w-[200px] rounded-2xl border px-4 py-3 text-left transition lg:min-w-0 ${isActive
                    ? "border-amber-400/60 bg-amber-400/10 text-amber-100 shadow-[0_0_20px_rgba(45,212,191,0.15)]"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-teal-300/40 hover:bg-white/10"
                  }`}
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-[10px]">{step.hint}</span>
                </div>
                <div className="mt-2 text-sm font-semibold">
                  <StepLabel label={step.label} isActive={isActive} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-auto space-y-2">
        <div className="text-[11px] uppercase tracking-[0.4em] text-slate-500">
          Archive
        </div>
        <button
          type="button"
          onClick={onArchive}
          className={`w-full rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${isArchiveActive
              ? "border-amber-400/60 bg-amber-400/10 text-amber-100"
              : "border-white/10 bg-white/5 text-slate-300 hover:border-teal-300/40 hover:bg-white/10"
            }`}
        >
          Archive Bay
        </button>
      </div>
    </aside>
  );
};
