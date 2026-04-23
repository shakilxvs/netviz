"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Search,
  Wifi,
  Network,
  Zap,
  Shuffle,
  Server,
  Database,
  ArrowLeftRight,
  Globe,
  Send,
  AlertCircle,
} from "lucide-react";
import { useState, useRef } from "react";
import StepCard from "@/components/StepCard";
import { JourneyStep } from "@/hooks/usePacketSimulation";

const JOURNEY_STEPS = [
  {
    id: 1,
    icon: Monitor,
    title: "Your Browser",
    detail: "You type google.com and press Enter. Your browser checks its local cache first.",
  },
  {
    id: 2,
    icon: Search,
    title: "DNS Lookup",
    detail: "DNS resolver finds the IP address for google.com → 142.250.80.46",
  },
  {
    id: 3,
    icon: Wifi,
    title: "Your ISP",
    detail: "Request leaves your device through your Internet Service Provider.",
  },
  {
    id: 4,
    icon: Network,
    title: "Internet Backbone",
    detail: "Travels through undersea cables and fiber optic backbone across continents.",
  },
  {
    id: 5,
    icon: Zap,
    title: "CDN Edge Server",
    detail: "Hits the nearest Content Delivery Network edge node to minimize latency.",
  },
  {
    id: 6,
    icon: Shuffle,
    title: "Load Balancer",
    detail: "Traffic distributed across multiple servers to prevent overload.",
  },
  {
    id: 7,
    icon: Server,
    title: "Web Server",
    detail: "Server processes the request, fetches data, builds the response.",
  },
  {
    id: 8,
    icon: Database,
    title: "Database",
    detail: "If needed, server queries the database for dynamic content.",
  },
  {
    id: 9,
    icon: ArrowLeftRight,
    title: "Response Travels Back",
    detail: "Response packets travel back through the same route in milliseconds.",
  },
  {
    id: 10,
    icon: Globe,
    title: "Your Screen",
    detail: "Browser receives packets, assembles the page, and renders it for you.",
  },
];

interface SidebarProps {
  journeySteps: JourneyStep[];
  isSimulating: boolean;
  onSendPacket: (domain?: string) => void;
  currentDomain: string;
  simulationSpeed: "slow" | "normal" | "fast";
  onSpeedChange: (speed: "slow" | "normal" | "fast") => void;
}

export default function Sidebar({
  journeySteps,
  isSimulating,
  onSendPacket,
  currentDomain,
  simulationSpeed,
  onSpeedChange,
}: SidebarProps) {
  const [urlInput, setUrlInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    const domain = urlInput.trim() || "google.com";
    const clean = domain.replace(/^https?:\/\//, "").split("/")[0];
    onSendPacket(clean);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isSimulating) handleSend();
  };

  const completedSteps = journeySteps.filter((s) => s.status === "done").length;
  const progress = (completedSteps / 10) * 100;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="shrink-0 px-4 pt-4 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-orbitron text-sm font-bold text-white tracking-wide">
              PACKET JOURNEY
            </h2>
            <p className="text-[10px] text-white/30 mt-0.5 font-mono">
              {currentDomain} → trace route
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isSimulating && (
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-blue-500/10 border border-blue-500/20"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-[10px] font-mono text-blue-400">TRACING</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[9px] font-mono text-white/20">
            {completedSteps}/10 hops
          </span>
          <span className="text-[9px] font-mono text-white/20">
            {progress.toFixed(0)}%
          </span>
        </div>
      </div>

      {/* Steps list */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-0.5 scrollbar-thin">
        {JOURNEY_STEPS.map((step, index) => {
          const journeyStep = journeySteps.find((s) => s.id === step.id);
          return (
            <StepCard
              key={step.id}
              stepNumber={step.id}
              icon={step.icon}
              title={step.title}
              detail={step.detail}
              status={journeyStep?.status ?? "pending"}
              domain={currentDomain}
              index={index}
            />
          );
        })}
      </div>

      {/* Footer controls */}
      <div className="shrink-0 border-t border-white/[0.06] p-4 space-y-3">
        {/* URL Input */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="github.com"
              disabled={isSimulating}
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white placeholder-white/20 font-mono focus:outline-none focus:border-blue-500/40 focus:bg-white/[0.06] transition-all duration-200 disabled:opacity-40"
            />
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
              <span className="text-[9px] text-white/15 font-mono">URL</span>
            </div>
          </div>
        </div>

        {/* Speed control */}
        <div className="flex items-center gap-2">
          <span className="text-[9px] uppercase tracking-widest text-white/25 shrink-0">Speed</span>
          <div className="flex gap-1 flex-1">
            {(["slow", "normal", "fast"] as const).map((speed) => (
              <button
                key={speed}
                onClick={() => onSpeedChange(speed)}
                className={`flex-1 py-1.5 rounded-md text-[10px] font-mono capitalize transition-all duration-150 ${
                  simulationSpeed === speed
                    ? "bg-blue-500/20 border border-blue-500/30 text-blue-400"
                    : "bg-white/[0.03] border border-white/[0.06] text-white/30 hover:text-white/50 hover:bg-white/[0.05]"
                }`}
              >
                {speed}
              </button>
            ))}
          </div>
        </div>

        {/* Send button */}
        <motion.button
          onClick={handleSend}
          disabled={isSimulating}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-all duration-200 ${
            isSimulating
              ? "bg-white/[0.04] border border-white/[0.06] text-white/25 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white shadow-lg shadow-blue-500/20 border border-blue-500/30"
          }`}
        >
          {isSimulating ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-4 h-4 border-2 border-white/20 border-t-white/50 rounded-full"
              />
              <span className="font-mono">Tracing route...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send Packet</span>
            </>
          )}
        </motion.button>

        {/* Alert */}
        <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-yellow-500/[0.06] border border-yellow-500/10">
          <AlertCircle className="w-3 h-3 text-yellow-500/50 shrink-0" />
          <p className="text-[9px] text-white/20 leading-relaxed">
            Simulation only. No real network requests are made.
          </p>
        </div>
      </div>
    </div>
  );
}
