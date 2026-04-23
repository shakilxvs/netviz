"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import StatsBar from "@/components/StatsBar";
import Sidebar from "@/components/Sidebar";
import InfoModal from "@/components/InfoModal";
import PacketFlow from "@/components/PacketFlow";
import { usePacketSimulation } from "@/hooks/usePacketSimulation";
import { ServerNode } from "@/data/nodes";

// Dynamic import for Globe (SSR disabled for WebGL)
const Globe = dynamic(() => import("@/components/Globe"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-[#0a0a0f]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-20 h-20">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border border-blue-500/30 animate-ping"
              style={{ animationDelay: `${i * 0.5}s`, animationDuration: "2s" }}
            />
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-blue-500/30 animate-pulse" />
          </div>
        </div>
        <p className="font-mono text-xs text-white/20 animate-pulse">Loading globe...</p>
      </div>
    </div>
  ),
});

export default function HomePage() {
  const {
    stats,
    activeArcs,
    isSimulating,
    journeySteps,
    currentDomain,
    simulationSpeed,
    setSimulationSpeed,
    sendPacket,
  } = usePacketSimulation();

  const [selectedNode, setSelectedNode] = useState<ServerNode | null>(null);

  // Get active step index for PacketFlow mobile component
  const activeStepIndex = journeySteps.findIndex((s) => s.status === "active");

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0a0a0f] grid-bg noise-overlay">
      {/* Top navbar */}
      <Navbar />

      {/* Stats bar */}
      <StatsBar stats={stats} />

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Globe - left panel (desktop) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="hidden md:flex flex-col flex-[3] relative overflow-hidden"
        >
          {/* Vignette overlay */}
          <div className="absolute inset-0 pointer-events-none z-10">
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/80 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0f]/60" />
          </div>

          <Globe activeArcs={activeArcs} onNodeClick={(node) => setSelectedNode(node)} />
        </motion.div>

        {/* Mobile globe placeholder - PacketFlow */}
        <div className="flex md:hidden flex-col w-full">
          <div className="border-b border-white/[0.06] bg-[#0a0a0f]/80">
            <div className="px-4 pt-3 pb-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
                  Packet Route
                </span>
              </div>
            </div>
            <PacketFlow activeStep={activeStepIndex >= 0 ? Math.floor(activeStepIndex * 0.7) : 0} />
          </div>
        </div>

        {/* Sidebar - right panel */}
        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full md:w-[320px] lg:w-[360px] xl:w-[400px] flex-shrink-0 border-l border-white/[0.06] bg-[#0a0a0f]/80 backdrop-blur-sm overflow-hidden"
        >
          <Sidebar
            journeySteps={journeySteps}
            isSimulating={isSimulating}
            onSendPacket={sendPacket}
            currentDomain={currentDomain}
            simulationSpeed={simulationSpeed}
            onSpeedChange={setSimulationSpeed}
          />
        </motion.aside>
      </div>

      {/* Info Modal */}
      <InfoModal node={selectedNode} onClose={() => setSelectedNode(null)} />

      {/* Background ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/[0.04] blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-cyan-500/[0.03] blur-3xl" />
        <div className="absolute top-3/4 left-1/2 w-64 h-64 rounded-full bg-green-500/[0.02] blur-3xl" />
      </div>
    </div>
  );
}
