import React, { useState } from "react";
import { Card } from "../ui/Card";
import { Input, Textarea } from "../ui/Input";
import { Button } from "../ui/Button";

interface ConfigFormProps {
    input: string;
    setInput: (val: string) => void;
    examSize: number;
    setExamSize: (val: number) => void;
    language: string;
    setLanguage: (val: string) => void;
    examDate: string;
    setExamDate: (val: string) => void;

    // API Keys
    geminiApiKey: string;
    setGeminiApiKey: (val: string) => void;
    youtubeApiKey: string;
    setYoutubeApiKey: (val: string) => void;
    browserUseApiKey: string;
    setBrowserUseApiKey: (val: string) => void;
    proModel: string;
    setProModel: (val: string) => void;
    flashModel: string;
    setFlashModel: (val: string) => void;
    resumeJobId: string;
    setResumeJobId: (val: string) => void;

    // Advanced Settings toggles (could be expanded)
    researchSources: string;
    setResearchSources: (val: string) => void;
    includeResearch: boolean;
    setIncludeResearch: (val: boolean) => void;
    researchApiKey: string;
    setResearchApiKey: (val: string) => void;
    researchQuery: string;
    setResearchQuery: (val: string) => void;
    useDeepResearch: boolean;
    setUseDeepResearch: (val: boolean) => void;
    useVideoUnderstanding: boolean;
    setUseVideoUnderstanding: (val: boolean) => void;
    useFileSearch: boolean;
    setUseFileSearch: (val: boolean) => void;
    useCodeExecution: boolean;
    setUseCodeExecution: (val: boolean) => void;
    useInteractions: boolean;
    setUseInteractions: (val: boolean) => void;
    vaultNotes: string;
    setVaultNotes: (val: string) => void;
    vaultFiles: File[];
    setVaultFiles: (files: File[]) => void;
    vaultDocs: Array<{ id: string; name: string; chars: number }>;
    onVaultUpload: () => void;
    vaultUploadBusy: boolean;

    onGenerate: () => void;
    isSubmitting: boolean;
    error?: string | null;
}

const ApiKeyInput: React.FC<{
    label: string;
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
}> = ({ label, value, onChange, placeholder }) => {
    const isOnline = value.length > 20;
    return (
        <div className="relative group">
            <Input
                label={label}
                type="password"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`pr-10 transition-colors ${isOnline ? "border-teal-500/50 focus:border-teal-400" : ""}`}
            />
            <div className="absolute right-3 top-[2.6rem] flex items-center justify-center pointer-events-none">
                <div
                    className={`h-2.5 w-2.5 rounded-full transition-all duration-500 ${isOnline
                        ? "bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.6)]"
                        : "bg-red-500/30"
                        }`}
                />
            </div>
        </div>
    );
};

export const ConfigForm: React.FC<ConfigFormProps> = ({
    input, setInput,
    examSize, setExamSize,
    language, setLanguage,
    examDate, setExamDate,
    geminiApiKey, setGeminiApiKey,
    youtubeApiKey, setYoutubeApiKey,
    browserUseApiKey, setBrowserUseApiKey,
    proModel, setProModel,
    flashModel, setFlashModel,
    resumeJobId, setResumeJobId,
    researchSources, setResearchSources,
    includeResearch, setIncludeResearch,
    researchApiKey, setResearchApiKey,
    researchQuery, setResearchQuery,
    useDeepResearch, setUseDeepResearch,
    useVideoUnderstanding, setUseVideoUnderstanding,
    useFileSearch, setUseFileSearch,
    useCodeExecution, setUseCodeExecution,
    useInteractions, setUseInteractions,
    vaultNotes, setVaultNotes,
    vaultFiles, setVaultFiles,
    vaultDocs,
    onVaultUpload,
    vaultUploadBusy,
    onGenerate, isSubmitting, error
}) => {
    const [isHoveringLaunch, setIsHoveringLaunch] = useState(false);

    return (
        <Card variant="glass" className="w-full max-w-5xl mx-auto relative z-20 overflow-hidden">
            <div className="grid gap-8 relative z-10">

                {/* Main Input: Terminal Style */}
                <div className="grid gap-3">
                    <span className="text-xs uppercase tracking-[0.32em] text-teal-200/70">
                        Signal Intake
                    </span>
                    <div className="relative group">
                        <div className="absolute top-1/2 -translate-y-1/2 left-4 text-teal-500 font-mono text-lg z-10 pointer-events-none select-none">
                            {">"}
                        </div>
                        <Input
                            label="Lecture Playlist URL"
                            placeholder="https://youtube.com/playlist?list=..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="text-lg font-mono pl-8 bg-slate-950/80 border-slate-800 focus:bg-slate-950 focus:border-teal-500/50 transition-all font-medium text-teal-100 placeholder:text-slate-600"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                            <span className={`inline-block h-2 w-2 rounded-full ${input.length > 10 ? 'bg-teal-400 animate-pulse' : 'bg-slate-700'}`} />
                        </div>
                    </div>
                    <p className="text-sm text-slate-400 font-mono">
                        // Paste coordinates to lock feed.
                    </p>
                </div>

                <div className="grid gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-[0.32em] text-teal-200/70">
                            Systems Link
                        </span>
                        <span className="text-[11px] text-slate-500">Required</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ApiKeyInput
                            label="Gemini API Key"
                            placeholder="AIzaSy..."
                            value={geminiApiKey}
                            onChange={setGeminiApiKey}
                        />
                        <ApiKeyInput
                            label="YouTube Data API Key"
                            placeholder="AIzaSy..."
                            value={youtubeApiKey}
                            onChange={setYoutubeApiKey}
                        />
                    </div>
                </div>

                <details className="group rounded-2xl border border-white/10 bg-slate-950/60 px-5 py-4 transition-all duration-300 open:bg-slate-950/80">
                    <summary className="cursor-pointer text-sm font-medium text-slate-300 hover:text-teal-200 transition-colors list-none flex items-center justify-between gap-2 select-none">
                        <span className="flex items-center gap-2">
                            <span className="transform transition-transform duration-200 group-open:rotate-90">►</span>
                            Payload Config
                        </span>
                        <span className="text-xs text-slate-500">Optional</span>
                    </summary>
                    <div className="grid gap-5 border-t border-white/5 pt-4 mt-4 animate-in fade-in slide-in-from-top-2">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input
                                label="Exam Size (Questions)"
                                type="number"
                                min={5}
                                max={50}
                                value={examSize}
                                onChange={(e) => setExamSize(Number(e.target.value))}
                            />
                            <div className="flex flex-col gap-1.5 w-full">
                                <label className="text-sm font-semibold text-white">Language</label>
                                <select
                                    className="w-full p-3 rounded-xl border border-white/10 bg-slate-800 text-base text-white focus:ring-2 focus:ring-teal-400 outline-none transition-shadow"
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                >
                                    <option value="en">English</option>
                                    <option value="es">Spanish</option>
                                    <option value="fr">French</option>
                                    <option value="de">German</option>
                                    <option value="pt">Portuguese</option>
                                    <option value="hi">Hindi</option>
                                </select>
                            </div>
                            <Input
                                label="Exam Date (Optional)"
                                type="date"
                                value={examDate}
                                onChange={(e) => setExamDate(e.target.value)}
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Gemini Pro Model"
                                placeholder="gemini-3-pro-preview"
                                value={proModel}
                                onChange={(e) => setProModel(e.target.value)}
                            />
                            <Input
                                label="Gemini Flash Model"
                                placeholder="gemini-3-flash-preview"
                                value={flashModel}
                                onChange={(e) => setFlashModel(e.target.value)}
                            />
                        </div>
                        <Textarea
                            label="Research Sources (One URL per line)"
                            placeholder="https://example.com/syllabus.pdf&#10;https://university.edu/course-page"
                            value={researchSources}
                            onChange={(e) => setResearchSources(e.target.value)}
                            rows={4}
                        />
                        <div className="grid gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                            <div className="text-xs uppercase tracking-wider text-slate-400 mb-2 font-bold">Agents & Tools</div>
                            <label className="flex items-center gap-3 text-sm text-slate-300 hover:text-white cursor-pointer select-none group/check">
                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${includeResearch ? 'bg-teal-500 border-teal-500 text-slate-950' : 'border-slate-600 bg-slate-800'}`}>
                                    {includeResearch && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                                </div>
                                <input
                                    type="checkbox"
                                    checked={includeResearch}
                                    onChange={(e) => setIncludeResearch(e.target.checked)}
                                    className="hidden"
                                />
                                <span className="group-hover/check:text-teal-100 transition-colors">Include research blueprint</span>
                            </label>

                            <label className="flex items-center gap-3 text-sm text-slate-300 hover:text-white cursor-pointer select-none group/check">
                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${useDeepResearch ? 'bg-teal-500 border-teal-500 text-slate-950' : 'border-slate-600 bg-slate-800'}`}>
                                    {useDeepResearch && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                                </div>
                                <input
                                    type="checkbox"
                                    checked={useDeepResearch}
                                    disabled={!includeResearch}
                                    onChange={(e) => setUseDeepResearch(e.target.checked)}
                                    className="hidden"
                                />
                                <span className={!includeResearch ? "opacity-50" : "group-hover/check:text-teal-100 transition-colors"}>Use Deep Research (Gemini)</span>
                            </label>

                            {includeResearch ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 pl-7 animate-in fade-in slide-in-from-top-1">
                                    <ApiKeyInput
                                        label="Research API Key (Serper)"
                                        value={researchApiKey}
                                        onChange={setResearchApiKey}
                                        placeholder="serper_..."
                                    />
                                    <Input
                                        label="Research Query (Optional)"
                                        placeholder="syllabus, exam topics"
                                        value={researchQuery}
                                        onChange={(e) => setResearchQuery(e.target.value)}
                                    />
                                </div>
                            ) : null}

                            <div className="h-px bg-white/10 my-1" />

                            {[
                                { label: "Fallback to Video Understanding", checked: useVideoUnderstanding, set: setUseVideoUnderstanding },
                                { label: "Enable File Search (Vault)", checked: useFileSearch, set: setUseFileSearch },
                                { label: "Enable Code Execution", checked: useCodeExecution, set: setUseCodeExecution },
                                { label: "Use Interactions API", checked: useInteractions, set: setUseInteractions },
                            ].map((opt, i) => (
                                <label key={i} className="flex items-center gap-3 text-sm text-slate-300 hover:text-white cursor-pointer select-none group/check">
                                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${opt.checked ? 'bg-teal-500 border-teal-500 text-slate-950' : 'border-slate-600 bg-slate-800'}`}>
                                        {opt.checked && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={opt.checked}
                                        onChange={(e) => opt.set(e.target.checked)}
                                        className="hidden"
                                    />
                                    <span className="group-hover/check:text-teal-100 transition-colors">{opt.label}</span>
                                </label>
                            ))}
                        </div>

                        <ApiKeyInput
                            label="Browser Use API Key (optional)"
                            value={browserUseApiKey}
                            onChange={setBrowserUseApiKey}
                            placeholder="bu_..."
                        />

                        <Textarea
                            label="Vault Notes (Optional)"
                            placeholder="Add syllabus notes or extra context for grounding."
                            value={vaultNotes}
                            onChange={(e) => setVaultNotes(e.target.value)}
                            rows={3}
                        />
                        <Input
                            label="Resume Job ID (Optional)"
                            placeholder="job_..."
                            value={resumeJobId}
                            onChange={(e) => setResumeJobId(e.target.value)}
                        />
                        <div className="grid gap-3">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-white">
                                    Vault Docs (PDF/TXT)
                                </label>
                                <div className="relative border border-dashed border-slate-600 rounded-xl bg-slate-900/50 hover:bg-slate-800/50 transition-colors p-4 text-center cursor-pointer">
                                    <input
                                        type="file"
                                        multiple
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        onChange={(e) => setVaultFiles(Array.from(e.target.files ?? []))}
                                    />
                                    <div className="text-slate-400 text-sm">
                                        {vaultFiles.length ? `${vaultFiles.length} file(s) selected` : "Drop files or click to upload"}
                                    </div>
                                </div>
                            </div>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={onVaultUpload}
                                disabled={!vaultFiles.length || vaultUploadBusy}
                            >
                                {vaultUploadBusy ? "Uploading..." : "Upload Vault Files"}
                            </Button>
                            {vaultDocs.length ? (
                                <div className="text-xs text-slate-400">
                                    Uploaded: {vaultDocs.map((doc) => doc.name).join(", ")}
                                </div>
                            ) : null}
                        </div>
                    </div>
                </details>

                <div className="flex flex-col gap-4 border-t border-white/5 pt-5 md:flex-row md:items-center md:justify-between">
                    {error ? (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-200 text-sm font-medium flex items-center gap-2 animate-in fade-in slide-in-from-left-2">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                            {error}
                        </div>
                    ) : (
                        <div className="text-xs text-slate-500 font-mono">
                            // Keys stored in local console storage.
                        </div>
                    )}
                    <div
                        onMouseEnter={() => setIsHoveringLaunch(true)}
                        onMouseLeave={() => setIsHoveringLaunch(false)}
                        className="relative"
                    >
                        <Button
                            size="lg"
                            onClick={onGenerate}
                            disabled={isSubmitting}
                            isLoading={isSubmitting}
                            className={`min-w-[200px] transition-all duration-300 ${isHoveringLaunch ? 'bg-teal-400 shadow-[0_0_30px_rgba(45,212,191,0.6)] scale-105' : ''}`}
                        >
                            {isSubmitting ? "Initialising..." : "Generate Pack"}
                        </Button>
                        {/* Decorative elements for arming mechanism */}
                        <div className={`absolute -inset-1 border border-teal-500/30 rounded-2xl pointer-events-none transition-all duration-500 ${isHoveringLaunch ? 'scale-110 opacity-100 rotate-1' : 'scale-100 opacity-0'}`} />
                        <div className={`absolute -inset-1 border border-amber-500/30 rounded-2xl pointer-events-none transition-all duration-500 delay-75 ${isHoveringLaunch ? 'scale-110 opacity-100 -rotate-1' : 'scale-100 opacity-0'}`} />
                    </div>
                </div>

            </div>
            {/* Scanline overlay for the card specifically */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-[5] bg-[length:100%_2px,3px_100%] opacity-20 mix-blend-overlay" />
        </Card>
    );
};
