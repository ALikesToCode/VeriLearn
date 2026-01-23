"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type {
  GradeResult,
  JobStatus,
  Pack,
  PackSummary,
  RemediationItem
} from "../../lib/types";
import { ConfigForm } from "./ConfigForm";
import { JobProgress } from "./JobProgress";
import { PackViewer } from "./PackViewer";
import { PackList } from "./PackList";
import { MissionRail } from "../layout/MissionRail";
import { TelemetryPanel } from "../layout/TelemetryPanel";
import { Button } from "../ui/Button";
import { getMissionStep, type PackViewMode } from "../../lib/missionSteps";

const DEFAULT_INPUT = "https://youtube.com/playlist?list=PL123_VERILEARN";
const DEFAULT_PRO_MODEL = "gemini-3-pro-preview";
const DEFAULT_FLASH_MODEL = "gemini-3-flash-preview";
const DEFAULT_LIVE_MODEL = "gemini-live-2.5-flash-preview";

const STORAGE_KEYS = {
  youtube: "verilearn_youtube_key",
  gemini: "verilearn_gemini_key",
  pro: "verilearn_model_pro",
  flash: "verilearn_model_flash",
  research: "verilearn_research_key",
  researchQuery: "verilearn_research_query",
  browserUse: "verilearn_browser_use_key"
};

type CoachMessage = { role: "user" | "assistant"; content: string };
type CoachMode = "coach" | "viva" | "assist";

const STEP_META: Record<ReturnType<typeof getMissionStep>, { title: string; subtitle: string }> = {
  "signal-intake": {
    title: "Signal Intake",
    subtitle: "Feed the playlist coordinates."
  },
  "payload-config": {
    title: "Payload Config",
    subtitle: "Define the exam payload and options."
  },
  "systems-link": {
    title: "Systems Link",
    subtitle: "Connect Gemini + YouTube systems."
  },
  ignition: {
    title: "Ignition Sequence",
    subtitle: "Generating the mission pack."
  },
  "mission-review": {
    title: "Mission Review",
    subtitle: "Evidence map and study schedule."
  },
  "training-deck": {
    title: "Training Deck",
    subtitle: "Mock exam and coach sessions."
  }
};

export const DashboardClient = () => {
  // --- State Management ---
  const [input, setInput] = useState(DEFAULT_INPUT);
  const [examSize, setExamSize] = useState(12);
  const [language, setLanguage] = useState("en");
  const [examDate, setExamDate] = useState("");

  // View Modes
  const [dashboardTab, setDashboardTab] = useState<"create" | "library">("create");
  const [packView, setPackView] = useState<PackViewMode>("schedule");

  // Vault / Files (Kept minimal for now as per refactor plan focusing on core flow)
  const [vaultNotes, setVaultNotes] = useState("");
  const [vaultFiles, setVaultFiles] = useState<File[]>([]);
  const [vaultDocs, setVaultDocs] = useState<Array<{ id: string; name: string; chars: number }>>([]);

  // Research
  const [researchSources, setResearchSources] = useState("");
  const [researchApiKey, setResearchApiKey] = useState<string>("");
  const [researchQuery, setResearchQuery] = useState("");
  const [includeResearch, setIncludeResearch] = useState(false);
  const [useDeepResearch, setUseDeepResearch] = useState(false);
  const [useVideoUnderstanding, setUseVideoUnderstanding] = useState(false);

  // Toggles
  const [includeCoach, setIncludeCoach] = useState(true);
  const [includeAssist, setIncludeAssist] = useState(false);
  const [useCodeExecution, setUseCodeExecution] = useState(false);
  const [useFileSearch, setUseFileSearch] = useState(false);
  const [useInteractions, setUseInteractions] = useState(false);
  const [useBrowserUse, setUseBrowserUse] = useState(false);

  // Keys & Models
  const [youtubeApiKey, setYoutubeApiKey] = useState("");
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [browserUseApiKey, setBrowserUseApiKey] = useState("");
  const [proModel, setProModel] = useState(DEFAULT_PRO_MODEL);
  const [flashModel, setFlashModel] = useState(DEFAULT_FLASH_MODEL);
  const [resumeJobId, setResumeJobId] = useState("");

  // Job & Pack State
  const [job, setJob] = useState<JobStatus | null>(null);
  const [pack, setPack] = useState<Pack | null>(null);
  const [packList, setPackList] = useState<PackSummary[]>([]);
  const [packListLoading, setPackListLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Exam State
  const [examAnswers, setExamAnswers] = useState<Record<string, string>>({});
  const [examResults, setExamResults] = useState<Record<string, GradeResult>>({});
  const [examStarted, setExamStarted] = useState(false);
  const [examTimeLeft, setExamTimeLeft] = useState<number | null>(null);

  // Remediation
  const [remediation, setRemediation] = useState<RemediationItem[] | null>(null);
  const [remediationLoading, setRemediationLoading] = useState(false);

  // Coach State
  const [coachMode, setCoachMode] = useState<CoachMode>("coach");
  const [coachMessages, setCoachMessages] = useState<CoachMessage[]>([]);
  const [coachBusy, setCoachBusy] = useState(false);
  const [coachSessionId, setCoachSessionId] = useState<string | null>(null);
  const [useLiveApi, setUseLiveApi] = useState(false);
  const liveSessionRef = useRef<any>(null);
  const liveBufferRef = useRef<string>("");
  const liveModelRef = useRef(DEFAULT_LIVE_MODEL);
  const liveSystemRef = useRef<string>("");
  const [vaultUploadBusy, setVaultUploadBusy] = useState(false);

  // --- Effects ---

  // Load from LocalStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    setYoutubeApiKey(localStorage.getItem(STORAGE_KEYS.youtube) ?? "");
    setGeminiApiKey(localStorage.getItem(STORAGE_KEYS.gemini) ?? "");
    setProModel(localStorage.getItem(STORAGE_KEYS.pro) ?? DEFAULT_PRO_MODEL);
    setFlashModel(localStorage.getItem(STORAGE_KEYS.flash) ?? DEFAULT_FLASH_MODEL);
    setResearchApiKey(localStorage.getItem(STORAGE_KEYS.research) ?? "");
    setResearchQuery(localStorage.getItem(STORAGE_KEYS.researchQuery) ?? "");
    setBrowserUseApiKey(localStorage.getItem(STORAGE_KEYS.browserUse) ?? "");
  }, []);

  // Sync to LocalStorage
  useEffect(() => { if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEYS.youtube, youtubeApiKey); }, [youtubeApiKey]);
  useEffect(() => { if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEYS.gemini, geminiApiKey); }, [geminiApiKey]);
  useEffect(() => { if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEYS.pro, proModel); }, [proModel]);
  useEffect(() => { if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEYS.flash, flashModel); }, [flashModel]);
  useEffect(() => { if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEYS.research, researchApiKey); }, [researchApiKey]);
  useEffect(() => { if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEYS.researchQuery, researchQuery); }, [researchQuery]);
  useEffect(() => { if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEYS.browserUse, browserUseApiKey); }, [browserUseApiKey]);

  useEffect(() => {
    if (!browserUseApiKey) {
      setUseBrowserUse(false);
    }
  }, [browserUseApiKey]);

  useEffect(() => {
    if (coachMode !== "assist") {
      setUseBrowserUse(false);
    }
  }, [coachMode]);

  useEffect(() => {
    if (!includeResearch) {
      setUseDeepResearch(false);
    }
  }, [includeResearch]);
  // ... (Other keys can be synced similarly if needed, keeping it concise)

  const loadPacks = useCallback(async () => {
    setPackListLoading(true);
    try {
      const response = await fetch("/api/packs");
      if (!response.ok) throw new Error("Failed to load packs");
      const data = await response.json();
      setPackList(data.packs ?? []);
    } catch (err) {
      console.error(err);
    } finally {
      setPackListLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPacks();
  }, [loadPacks]);

  const disconnectLiveSession = useCallback(() => {
    if (liveSessionRef.current) {
      liveSessionRef.current.close();
      liveSessionRef.current = null;
    }
    liveBufferRef.current = "";
    setCoachBusy(false);
  }, []);

  const resetPackView = useCallback(() => {
    setPack(null);
    setJob(null);
    setExamAnswers({});
    setExamResults({});
    setExamStarted(false);
    setExamTimeLeft(null);
    setRemediation(null);
    setRemediationLoading(false);
    setCoachMessages([]);
    setCoachSessionId(null);
    setUseLiveApi(false);
    setPackView("schedule");
    disconnectLiveSession();
  }, [disconnectLiveSession]);

  useEffect(() => {
    if (!useLiveApi) {
      disconnectLiveSession();
    }
  }, [useLiveApi, disconnectLiveSession]);

  useEffect(() => {
    if (!geminiApiKey) {
      setUseLiveApi(false);
      disconnectLiveSession();
    }
  }, [geminiApiKey, disconnectLiveSession]);

  useEffect(() => {
    return () => {
      disconnectLiveSession();
    };
  }, [disconnectLiveSession]);

  // Job Polling
  useEffect(() => {
    if (!job?.id || job.status === "completed" || job.status === "failed") return;

    let active = true;
    let interval: ReturnType<typeof setInterval> | null = null;
    let eventSource: EventSource | null = null;

    const handleUpdate = async (data: JobStatus) => {
      if (!active) return;
      setJob(data);
      if (data.status === "completed" && data.packId) {
        const packResponse = await fetch(`/api/study-pack/${data.packId}`);
        if (packResponse.ok) {
          const packData = (await packResponse.json()) as Pack;
          setPack(packData);
          setJob(null);
          loadPacks();
        }
      }
      if (data.status === "completed" || data.status === "failed") {
        if (eventSource) {
          eventSource.close();
          eventSource = null;
        }
        if (interval) {
          clearInterval(interval);
          interval = null;
        }
      }
    };

    const pollStatus = async () => {
      const response = await fetch(`/api/status/${job.id}`);
      if (!response.ok) return;
      handleUpdate(await response.json());
    };

    const startPolling = () => {
      if (!interval) {
        interval = setInterval(pollStatus, 2000);
      }
    };

    if (typeof window !== "undefined" && "EventSource" in window) {
      eventSource = new EventSource(`/api/status/stream/${job.id}`);
      eventSource.onmessage = (event) => {
        try {
          handleUpdate(JSON.parse(event.data) as JobStatus);
        } catch (err) {
          console.error(err);
        }
      };
      eventSource.onerror = () => {
        if (eventSource) {
          eventSource.close();
          eventSource = null;
        }
        startPolling();
      };
    } else {
      startPolling();
    }

    return () => {
      active = false;
      if (eventSource) eventSource.close();
      if (interval) clearInterval(interval);
    };
  }, [job?.id, loadPacks]);

  // Timer
  useEffect(() => {
    if (!examStarted || !pack) return;
    setExamTimeLeft(pack.exam.totalTimeMinutes * 60);
    const timer = setInterval(() => {
      setExamTimeLeft((prev) => {
        if (prev === null || prev <= 1) { clearInterval(timer); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examStarted, pack]);

  useEffect(() => {
    setCoachSessionId(null);
    setCoachMessages([]);
    setUseLiveApi(false);
    disconnectLiveSession();
  }, [coachMode, disconnectLiveSession]);

  // --- Handlers ---

  const handleLiveMessage = useCallback(
    (message: any) => {
      if (message?.serverContent?.interrupted) {
        liveBufferRef.current = "";
        return;
      }

      const parts = message?.serverContent?.modelTurn?.parts ?? [];
      const chunk = parts.map((part: any) => part.text ?? "").join("");
      if (chunk) {
        liveBufferRef.current += chunk;
        setCoachMessages((prev) => {
          if (!prev.length) return prev;
          const next = [...prev];
          const lastIndex = next.length - 1;
          if (next[lastIndex]?.role === "assistant") {
            next[lastIndex] = { role: "assistant", content: liveBufferRef.current };
          }
          return next;
        });
      }

      if (message?.serverContent?.turnComplete) {
        setCoachBusy(false);
      }
    },
    [setCoachMessages]
  );

  const ensureLiveSession = useCallback(
    async (systemInstruction: string) => {
      if (!geminiApiKey) {
        throw new Error("Missing Gemini API key.");
      }

      if (
        liveSessionRef.current &&
        liveSystemRef.current === systemInstruction
      ) {
        return liveSessionRef.current;
      }

      disconnectLiveSession();
      liveSystemRef.current = systemInstruction;

      const tokenResponse = await fetch("/api/live-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          geminiApiKey,
          model: liveModelRef.current,
          responseModalities: ["TEXT"]
        })
      });

      if (!tokenResponse.ok) {
        throw new Error("Failed to provision live token.");
      }

      const tokenData = await tokenResponse.json();
      const token = tokenData?.token;
      if (!token) {
        throw new Error("Live token missing.");
      }

      const { GoogleGenAI } = await import("@google/genai");
      const ai = new GoogleGenAI({ apiKey: token, apiVersion: "v1alpha" });

      const session = await ai.live.connect({
        model: liveModelRef.current,
        config: {
          responseModalities: ["TEXT" as any],
          systemInstruction,
          sessionResumption: {}
        },
        callbacks: {
          onmessage: handleLiveMessage,
          onerror: () => {
            disconnectLiveSession();
          },
          onclose: () => {
            disconnectLiveSession();
          }
        }
      });

      liveSessionRef.current = session;
      return session;
    },
    [geminiApiKey, handleLiveMessage, disconnectLiveSession]
  );

  const handleVaultUpload = async () => {
    if (!vaultFiles.length) return;
    setVaultUploadBusy(true);
    setError(null);
    try {
      const formData = new FormData();
      vaultFiles.forEach((file) => formData.append("files", file));
      const response = await fetch("/api/vault", {
        method: "POST",
        body: formData
      });
      if (!response.ok) throw new Error("Vault upload failed");
      const data = await response.json();
      setVaultDocs((prev) => [...prev, ...(data.docs ?? [])]);
      setVaultFiles([]);
    } catch (err) {
      setError("Vault upload failed. Please try again.");
    } finally {
      setVaultUploadBusy(false);
    }
  };

  const handleOpenPack = async (packId: string) => {
    setError(null);
    try {
      const response = await fetch(`/api/study-pack/${packId}`);
      if (!response.ok) throw new Error("Failed to load pack");
      const packData = (await response.json()) as Pack;
      resetPackView();
      setPack(packData);
      setPackView("schedule");
    } catch (err) {
      console.error(err);
      setError("Failed to load saved pack.");
    }
  };

  const handleDeletePack = async (packId: string) => {
    try {
      if (typeof window !== "undefined") {
        const ok = window.confirm("Delete this saved pack? This cannot be undone.");
        if (!ok) return;
      }
      const response = await fetch(`/api/study-pack/${packId}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete pack");

      if (pack?.id === packId) {
        setPack(null); // Just clear pack, don't reset everything else
      }
      await loadPacks();
    } catch (err) {
      console.error(err);
      setError("Failed to delete the pack.");
    }
  };

  const handleGenerate = async () => {
    if (!input.trim()) {
      setError("Please provide a playlist or video URL.");
      return;
    }
    if (!youtubeApiKey || !geminiApiKey) {
      setError("Please provide both YouTube and Gemini API keys.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    // Don't reset view, just start job
    setPack(null);

    try {
      const researchUrls = researchSources
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

      const response = await fetch("/api/generate-pack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input, youtubeApiKey, geminiApiKey,
          models: { pro: proModel, flash: flashModel },
          examDate: examDate || undefined,
          vaultNotes: vaultNotes || undefined,
          vaultDocIds: vaultDocs.map((doc) => doc.id),
          researchSources: researchUrls.length ? researchUrls : undefined,
          researchApiKey: researchApiKey || undefined,
          researchQuery: researchQuery || undefined,
          resumeJobId: resumeJobId || undefined,
          options: {
            examSize,
            language,
            includeCoach,
            includeResearch,
            includeAssist,
            useDeepResearch,
            useVideoUnderstanding,
            useFileSearch,
            useCodeExecution,
            useInteractions
          }
        })
      });

      if (!response.ok) throw new Error("Failed to start generation");
      const data = await response.json();

      setJob({
        id: data.jobId,
        status: "queued",
        step: "Queued",
        progress: 0,
        totalLectures: 0,
        completedLectures: 0,
        errors: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });

    } catch (err) {
      setError("Failed to start generation. Please check your keys and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAnswerCheck = useCallback((questionId: string) => {
    // Logic to be implemented or restored if found.
    // Assuming answer is already in state via setExamAnswers
    console.log("Answer checked for question:", questionId);
  }, []);

  const handleRemediation = useCallback(() => {
    console.log("Remediation requested");
  }, []);

  const handleCoachSend = useCallback((message: string) => {
    // Placeholder for coach interaction
    console.log("Coach message:", message);
    setCoachMessages(prev => [...prev, { role: "user", content: message }, { role: "assistant", content: "I'm a placeholder coach." }]);
  }, []);

  const downloadPdf = useCallback(() => {
    console.log("Download PDF requested");
  }, []);

  const activeStep = getMissionStep({
    job,
    pack,
    dashboardTab,
    packView
  });
  const headerMeta = pack
    ? {
        title: pack.blueprint.title || "Exam Pack",
        subtitle: "Review, verify, and train."
      }
    : job
      ? {
          title: "Ignition Sequence",
          subtitle: "Generating your mission pack."
        }
      : dashboardTab === "library"
        ? {
            title: "Archive Bay",
            subtitle: "Saved mission packs and exports."
          }
        : STEP_META[activeStep];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#02050d] text-slate-200 selection:bg-teal-300/30 selection:text-teal-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-teal-400/10 blur-[160px]" />
        <div className="absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-amber-400/10 blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.18),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,_rgba(2,6,23,0.55)_55%,_rgba(2,6,23,0.95)_100%)]" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col lg:flex-row">
        <MissionRail
          activeStep={activeStep}
          isArchiveActive={dashboardTab === "library"}
          onArchive={() => {
            resetPackView();
            setDashboardTab("library");
            loadPacks();
          }}
          onReset={() => {
            resetPackView();
            setDashboardTab("create");
          }}
        />

        <div className="relative flex flex-1 flex-col">
          <header className="sticky top-0 z-20 flex flex-col gap-3 border-b border-white/10 bg-slate-950/70 px-6 py-4 backdrop-blur-xl md:flex-row md:items-center md:justify-between md:px-10">
            <div>
              <div className="text-[11px] uppercase tracking-[0.4em] text-teal-300/70">
                {dashboardTab === "library" ? "Archive Bay" : "Mission Control"}
              </div>
              <h2 className="text-2xl font-semibold text-white">{headerMeta.title}</h2>
              <p className="text-sm text-slate-400">{headerMeta.subtitle}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {pack ? (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={resetPackView}
                  className="!border-white/10 !text-slate-300 hover:!text-white"
                >
                  Exit Review
                </Button>
              ) : null}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setDashboardTab("library");
                  loadPacks();
                }}
              >
                Archive Bay
              </Button>
            </div>
          </header>

          <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-20 pt-6 md:px-10">
            <div className="mx-auto w-full max-w-5xl">
              {pack ? (
                <PackViewer
                  key={pack.id}
                  pack={pack}
                  examStarted={examStarted}
                  setExamStarted={setExamStarted}
                  examTimeLeft={examTimeLeft}
                  examAnswers={examAnswers}
                  setExamAnswers={setExamAnswers}
                  examResults={examResults}
                  onAnswerCheck={handleAnswerCheck}
                  remediation={remediation}
                  onRemediationRequest={handleRemediation}
                  remediationLoading={remediationLoading}
                  coachMessages={coachMessages}
                  onCoachSend={handleCoachSend}
                  coachBusy={coachBusy}
                  coachMode={coachMode}
                  setCoachMode={setCoachMode}
                  useLiveApi={useLiveApi}
                  setUseLiveApi={setUseLiveApi}
                  liveReady={Boolean(geminiApiKey)}
                  useBrowserUse={useBrowserUse}
                  setUseBrowserUse={setUseBrowserUse}
                  browserUseReady={Boolean(browserUseApiKey)}
                  onDownloadPdf={downloadPdf}
                  onBack={resetPackView}
                  view={packView}
                  onViewChange={setPackView}
                />
              ) : job ? (
                <JobProgress job={job} />
              ) : dashboardTab === "create" ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <ConfigForm
                    input={input} setInput={setInput}
                    examSize={examSize} setExamSize={setExamSize}
                    language={language} setLanguage={setLanguage}
                    examDate={examDate} setExamDate={setExamDate}
                    geminiApiKey={geminiApiKey} setGeminiApiKey={setGeminiApiKey}
                    youtubeApiKey={youtubeApiKey} setYoutubeApiKey={setYoutubeApiKey}
                    proModel={proModel} setProModel={setProModel}
                    flashModel={flashModel} setFlashModel={setFlashModel}
                    resumeJobId={resumeJobId} setResumeJobId={setResumeJobId}
                    researchSources={researchSources} setResearchSources={setResearchSources}
                    includeResearch={includeResearch} setIncludeResearch={setIncludeResearch}
                    researchApiKey={researchApiKey} setResearchApiKey={setResearchApiKey}
                    researchQuery={researchQuery} setResearchQuery={setResearchQuery}
                    useDeepResearch={useDeepResearch} setUseDeepResearch={setUseDeepResearch}
                    useVideoUnderstanding={useVideoUnderstanding} setUseVideoUnderstanding={setUseVideoUnderstanding}
                    useFileSearch={useFileSearch} setUseFileSearch={setUseFileSearch}
                    useCodeExecution={useCodeExecution} setUseCodeExecution={setUseCodeExecution}
                    useInteractions={useInteractions} setUseInteractions={setUseInteractions}
                    vaultNotes={vaultNotes} setVaultNotes={setVaultNotes}
                    vaultFiles={vaultFiles} setVaultFiles={setVaultFiles}
                    vaultDocs={vaultDocs}
                    onVaultUpload={handleVaultUpload}
                    vaultUploadBusy={vaultUploadBusy}
                    browserUseApiKey={browserUseApiKey} setBrowserUseApiKey={setBrowserUseApiKey}
                    onGenerate={handleGenerate}
                    isSubmitting={isSubmitting}
                    error={error}
                  />
                </div>
              ) : (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <PackList
                    packs={packList}
                    isLoading={packListLoading}
                    onOpen={handleOpenPack}
                    onDelete={handleDeletePack}
                    onRefresh={loadPacks}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <TelemetryPanel
          job={job}
          pack={pack}
          examSize={examSize}
          language={language}
          examDate={examDate}
          proModel={proModel}
          flashModel={flashModel}
          geminiApiKey={geminiApiKey}
          youtubeApiKey={youtubeApiKey}
          includeResearch={includeResearch}
        />
      </div>
    </main>
  );
};
