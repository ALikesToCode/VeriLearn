import React from "react";
import type { JobStatus, Pack } from "../../lib/types";
import { useScrambleText } from "../../lib/hooks";

interface TelemetryPanelProps {
  job: JobStatus | null;
  pack: Pack | null;
  examSize: number;
  language: string;
  examDate: string;
  proModel: string;
  flashModel: string;
  geminiApiKey: string;
  youtubeApiKey: string;
  includeResearch: boolean;
}

const TelemetryValue: React.FC<{ value: string | number; className?: string }> = ({ value, className = "text-white" }) => {
  const display = useScrambleText(String(value), 30, 2000);
  return <span className={`font-mono ${className}`}>{display}</span>;
};

export const TelemetryPanel: React.FC<TelemetryPanelProps> = ({
  job,
  pack,
  examSize,
  language,
  examDate,
  proModel,
  flashModel,
  geminiApiKey,
  youtubeApiKey,
  includeResearch
}) => {
  const progress = job ? Math.round(job.progress * 100) : 0;

  return (
    <aside className="hidden h-screen w-80 flex-col gap-6 border-l border-white/10 bg-slate-950/70 px-6 py-8 backdrop-blur-xl lg:flex">
      <div>
        <div className="text-[11px] uppercase tracking-[0.4em] text-slate-500">
          Telemetry
        </div>
        <div className="mt-2 text-2xl font-semibold text-white">System Readout</div>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
          System Links
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Gemini Link</span>
            <span className={geminiApiKey ? "text-emerald-300" : "text-rose-300"}>
              {geminiApiKey ? "Online" : "Offline"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-300">YouTube Link</span>
            <span className={youtubeApiKey ? "text-emerald-300" : "text-rose-300"}>
              {youtubeApiKey ? "Online" : "Offline"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Research Array</span>
            <span className={includeResearch ? "text-amber-300" : "text-slate-500"}>
              {includeResearch ? "Armed" : "Standby"}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
          Payload
        </div>
        <div className="space-y-1 text-sm text-slate-300">
          <div>Exam Size: <TelemetryValue value={examSize} /></div>
          <div>Language: <TelemetryValue value={language.toUpperCase()} /></div>
          <div>
            Exam Date:{" "}
            <TelemetryValue value={examDate ? examDate : "TBD"} />
          </div>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
          Model Stack
        </div>
        <div className="space-y-2 text-xs text-slate-300">
          <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 flex justify-between">
            <span>Pro:</span> <span className="text-teal-200">{proModel}</span>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 flex justify-between">
            <span>Flash:</span> <span className="text-amber-200">{flashModel}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
          Mission State
        </div>
        {pack ? (
          <div className="space-y-2 text-sm text-slate-300">
            <div className="text-white font-medium">{pack.blueprint.title || "Exam Pack"}</div>
            <div>Topics: <TelemetryValue value={pack.blueprint.topics.length} /></div>
            <div>Questions: <TelemetryValue value={pack.questions.length} /></div>
          </div>
        ) : job ? (
          <div className="space-y-2 text-sm text-slate-300">
            <div>Status: <span className="text-white uppercase">{job.status}</span></div>
            <div>Step: <span className="text-white">{job.step}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10 mt-2">
              <div
                className="h-full bg-teal-400 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-xs text-slate-500 font-mono text-right">{progress}%</div>
          </div>
        ) : (
          <div className="text-sm text-slate-400 italic">Idle. Awaiting signal.</div>
        )}
      </div>
    </aside>
  );
};
