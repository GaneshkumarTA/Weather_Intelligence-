import { useState } from "react";
import { PlanningRecommendations as RecommendationsType } from "../types";
import { 
  Sparkles, 
  Footprints, 
  Shirt, 
  ShieldAlert, 
  LineChart, 
  BrainCircuit, 
  CheckCircle,
  Clock
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PlanningRecommendationsProps {
  recommendations: RecommendationsType | null;
  isLoading: boolean;
  isAiEngine: boolean; // True if powered by actual server-side Gemini, false if rule fallback
}

export default function PlanningRecommendations({ 
  recommendations, 
  isLoading, 
  isAiEngine 
}: PlanningRecommendationsProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "activities" | "clothing" | "safety">("overview");

  if (isLoading) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-4 shadow-xl" id="recommendations-loading">
        <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 border-t-2 border-r-2 border-indigo-500 rounded-full animate-spin" />
          <BrainCircuit className="h-6 w-6 text-indigo-400 animate-pulse" />
        </div>
        <div className="space-y-1">
          <h4 className="text-white font-semibold text-lg">Analyzing Weather Systems</h4>
          <p className="text-slate-400 text-sm max-w-sm mx-auto">
            Structuring daily clothing guides, leisure safety profiles, and travel outlooks...
          </p>
        </div>
      </div>
    );
  }

  if (!recommendations) return null;

  const tabItems = [
    { id: "overview", label: "Intelligence", icon: Sparkles },
    { id: "clothing", label: "Outfit & Gear", icon: Shirt },
    { id: "activities", label: "Activities", icon: Footprints },
    { id: "safety", label: "Safety & Health", icon: ShieldAlert },
  ];

  return (
    <div className="space-y-6" id="planning-recommendations-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3" id="recommendations-header">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center">
            <BrainCircuit className="h-5 w-5 mr-2 text-indigo-400 animate-pulse" />
            Planning Intel Engine
          </h3>
          <p className="text-xs text-slate-400">
            Automated hyper-local analysis for personal safety, commute, and comfort.
          </p>
        </div>

        {/* Engine status indicator */}
        <div className="shrink-0 flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-full px-3 py-1.5 text-xs">
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isAiEngine ? "bg-emerald-400" : "bg-indigo-400"}`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isAiEngine ? "bg-emerald-500" : "bg-indigo-500"}`} />
          </span>
          <span className="font-mono font-medium text-slate-300">
            {isAiEngine ? "Gemini-3.5-Flash Active" : "Local Rule-Engine"}
          </span>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-slate-800 overflow-x-auto scrollbar-none gap-2" id="recommendations-tabs">
        {tabItems.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              id={`recommendations-tab-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-t-xl text-sm font-semibold border-b-2 transition-all duration-200 shrink-0 ${
                isActive
                  ? "border-indigo-500 text-indigo-400 bg-indigo-500/10"
                  : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab contents (bento layout inside) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl" id="recommendations-pane">
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              id="recommendations-overview-pane"
              key="overview"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-6"
            >
              {/* Daily vibe overview */}
              <div className="bg-gradient-to-br from-slate-950 to-indigo-950/20 border border-slate-800 rounded-2xl p-5 flex items-start gap-4">
                <div className="p-3 bg-indigo-500/15 border border-indigo-500/20 rounded-xl shrink-0 text-indigo-400">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Strategic Weather Vibe</p>
                  <p className="text-slate-100 leading-relaxed text-sm md:text-base font-medium">
                    {recommendations.overview}
                  </p>
                </div>
              </div>

              {/* Weekly outlook sentence */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950/40 border border-slate-850 rounded-xl p-4 space-y-2">
                  <h4 className="text-white font-bold text-sm flex items-center">
                    <LineChart className="h-4 w-4 mr-2 text-indigo-400" />
                    Weekly Outlook Insight
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {recommendations.weeklyOutlook}
                  </p>
                </div>

                <div className="bg-slate-950/40 border border-slate-850 rounded-xl p-4 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h4 className="text-white font-bold text-sm flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-indigo-400" />
                      Dynamic Adjuster
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      Recommendations calibrate automatically as localized Open-Meteo feeds refresh.
                    </p>
                  </div>
                  <div className="text-right mt-2">
                    <span className="text-[10px] text-slate-600 font-mono">STABLE REF: 2026</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "clothing" && (
            <motion.div
              id="recommendations-clothing-pane"
              key="clothing"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2 text-indigo-400 mb-2">
                <Shirt className="h-5 w-5" />
                <h4 className="font-bold text-white text-sm uppercase tracking-wider">Strategic Outfit & Gear Protocol</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="clothing-grid">
                {recommendations.clothing.map((item, idx) => (
                  <div 
                    id={`clothing-item-${idx}`}
                    key={idx} 
                    className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-indigo-500/30 hover:bg-slate-900/60 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-[11px] font-mono text-slate-500 uppercase font-bold">Layer {idx + 1}</span>
                      <CheckCircle className="h-4 w-4 text-indigo-400" />
                    </div>
                    <p className="text-slate-200 text-sm leading-relaxed mt-2 flex-grow font-medium">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "activities" && (
            <motion.div
              id="recommendations-activities-pane"
              key="activities"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2 text-indigo-400 mb-2">
                <Footprints className="h-5 w-5" />
                <h4 className="font-bold text-white text-sm uppercase tracking-wider">Curated Leisure Suggestions</h4>
              </div>

              <div className="space-y-3" id="activities-list">
                {recommendations.activities.map((item, idx) => (
                  <div 
                    id={`activity-item-${idx}`}
                    key={idx} 
                    className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 flex items-start gap-4 hover:bg-slate-900/50 transition-colors duration-150"
                  >
                    <div className="h-6 w-6 rounded-full bg-indigo-500/15 text-indigo-300 flex items-center justify-center font-mono text-xs font-bold shrink-0 border border-indigo-500/25">
                      {idx + 1}
                    </div>
                    <div className="space-y-1">
                      <p className="text-slate-200 text-sm leading-relaxed font-semibold">
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "safety" && (
            <motion.div
              id="recommendations-safety-pane"
              key="safety"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2 text-indigo-400 mb-2">
                <ShieldAlert className="h-5 w-5" />
                <h4 className="font-bold text-white text-sm uppercase tracking-wider">Health & Safety Advisories</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="safety-grid">
                {recommendations.safety.map((item, idx) => (
                  <div 
                    id={`safety-item-${idx}`}
                    key={idx} 
                    className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-red-500/30 hover:bg-slate-900/60 transition-all duration-200"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="p-1 rounded bg-red-500/10 text-red-400 border border-red-500/20 shrink-0">
                        <ShieldAlert className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Protocol {idx + 1}</span>
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed mt-1 font-medium">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
