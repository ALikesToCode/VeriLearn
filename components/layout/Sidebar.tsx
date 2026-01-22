import React from "react";

interface SidebarProps {
    pack: any;
    job: any;
    dashboardTab: "create" | "library";
    setPack: (pack: any) => void;
    setJob: (job: any) => void;
    setDashboardTab: (tab: "create" | "library") => void;
    loadPacks: () => void;
    geminiApiKey: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
    pack,
    job,
    dashboardTab,
    setPack,
    setJob,
    setDashboardTab,
    loadPacks,
    geminiApiKey,
}) => {

    // Helper to determine if a tab is active
    const isActive = (tab: "create" | "library") => !pack && !job && dashboardTab === tab;

    return (
        <aside className="w-72 border-r border-white/5 bg-slate-950/80 backdrop-blur-xl flex flex-col z-50 transition-all duration-300 h-full">

            {/* Header / Logo */}
            <div className="p-8 pb-10">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-slate-900 font-bold font-serif shadow-lg shadow-amber-500/20">
                        V
                    </div>
                    <h1 className="text-2xl font-serif text-white tracking-tight">
                        VeriLearn
                    </h1>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-3">

                {/* Create Pack Button */}
                <button
                    onClick={() => {
                        setPack(null);
                        setJob(null);
                        setDashboardTab("create");
                    }}
                    className={`w-full text-left px-5 py-4 rounded-2xl transition-all duration-200 font-medium flex items-center gap-4 relative overflow-hidden group
                        ${isActive("create")
                            ? "bg-slate-800 text-amber-400 border border-amber-500/20 shadow-[0_0_20px_-5px_rgba(251,191,36,0.1)]"
                            : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                        }`}
                >
                    <div className={`w-1 h-8 absolute left-0 top-1/2 -translate-y-1/2 rounded-r-full transition-all duration-300 ${isActive("create") ? "bg-amber-400 opacity-100" : "opacity-0"}`} />

                    <svg className={`w-5 h-5 transition-colors ${isActive("create") ? "text-amber-400" : "text-slate-500 group-hover:text-white"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="relative z-10">Create Pack</span>
                </button>

                {/* Library Button */}
                <button
                    onClick={() => {
                        setPack(null);
                        setJob(null);
                        setDashboardTab("library");
                        loadPacks();
                    }}
                    className={`w-full text-left px-5 py-4 rounded-2xl transition-all duration-200 font-medium flex items-center gap-4 relative overflow-hidden group
                        ${isActive("library")
                            ? "bg-slate-800 text-amber-400 border border-amber-500/20 shadow-[0_0_20px_-5px_rgba(251,191,36,0.1)]"
                            : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                        }`}
                >
                    <div className={`w-1 h-8 absolute left-0 top-1/2 -translate-y-1/2 rounded-r-full transition-all duration-300 ${isActive("library") ? "bg-amber-400 opacity-100" : "opacity-0"}`} />

                    <svg className={`w-5 h-5 transition-colors ${isActive("library") ? "text-amber-400" : "text-slate-500 group-hover:text-white"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    <span className="relative z-10">My Library</span>
                </button>

            </nav>

            {/* Footer / Status */}
            <div className="p-6 mt-auto">
                <div className={`p-4 rounded-xl border ${geminiApiKey ? "bg-emerald-500/10 border-emerald-500/20" : "bg-slate-800/50 border-white/5"} flex items-center gap-3 transition-colors`}>
                    <div className={`w-2.5 h-2.5 rounded-full ${geminiApiKey ? "bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" : "bg-slate-600"}`} />
                    <div className="flex flex-col">
                        <span className={`text-xs font-bold tracking-wide uppercase ${geminiApiKey ? "text-emerald-400" : "text-slate-400"}`}>
                            {geminiApiKey ? "System Online" : "Disconnected"}
                        </span>
                        <span className="text-[10px] text-slate-500">
                            {geminiApiKey ? "Ready to generate" : "Check credentials"}
                        </span>
                    </div>
                </div>
            </div>

        </aside>
    );
};
