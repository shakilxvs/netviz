"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Server, Clock, Shield, TrendingUp, Layers } from "lucide-react";
import { ServerNode } from "@/data/nodes";
import { formatNumber, NODE_TYPE_LABELS } from "@/lib/utils";

interface InfoModalProps {
  node: ServerNode | null;
  onClose: () => void;
}

export default function InfoModal({ node, onClose }: InfoModalProps) {
  return (
    <AnimatePresence>
      {node && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glow */}
            <div
              className="absolute -inset-px rounded-2xl opacity-40"
              style={{ background: `radial-gradient(ellipse at top, ${node.color}40, transparent 70%)` }}
            />

            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0f0f1a]/95 backdrop-blur-xl">
              {/* Header */}
              <div className="relative px-5 pt-5 pb-4">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    background: `radial-gradient(ellipse at top left, ${node.color}, transparent 60%)`,
                  }}
                />
                <div className="relative flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{ backgroundColor: node.color }}
                      />
                      <span className="text-[10px] uppercase tracking-[0.15em] text-white/40">
                        {NODE_TYPE_LABELS[node.type]}
                      </span>
                    </div>
                    <h2 className="font-orbitron text-xl font-bold text-white">{node.city}</h2>
                    <div className="flex items-center gap-1.5 mt-1">
                      <MapPin className="w-3 h-3 text-white/40" />
                      <span className="text-sm text-white/50">{node.country}</span>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-150"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              {/* Stats Grid */}
              <div className="p-5 grid grid-cols-2 gap-3">
                {[
                  {
                    icon: Server,
                    label: "Provider",
                    value: node.provider,
                    color: "text-blue-400",
                  },
                  {
                    icon: Clock,
                    label: "Avg Latency",
                    value: `${node.avgLatency}ms`,
                    color:
                      node.avgLatency < 30
                        ? "text-green-400"
                        : node.avgLatency < 60
                        ? "text-yellow-400"
                        : "text-red-400",
                  },
                  {
                    icon: Shield,
                    label: "Uptime",
                    value: `${node.uptime}%`,
                    color: "text-green-400",
                  },
                  {
                    icon: TrendingUp,
                    label: "Packets Today",
                    value: formatNumber(node.packetsToday),
                    color: "text-cyan-400",
                  },
                ].map(({ icon: Icon, label, value, color }) => (
                  <div
                    key={label}
                    className="rounded-xl p-3 bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] transition-colors"
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      <Icon className="w-3 h-3 text-white/30" />
                      <span className="text-[9px] uppercase tracking-widest text-white/30">
                        {label}
                      </span>
                    </div>
                    <div className={`text-sm font-semibold font-mono ${color}`}>{value}</div>
                  </div>
                ))}
              </div>

              {/* Coordinates */}
              <div className="px-5 pb-5">
                <div className="rounded-xl p-3 bg-white/[0.02] border border-white/[0.05] flex items-center gap-3">
                  <Layers className="w-3.5 h-3.5 text-white/20 shrink-0" />
                  <div className="font-mono text-[11px] text-white/30">
                    {node.lat.toFixed(4)}°{node.lat >= 0 ? "N" : "S"},{" "}
                    {node.lng.toFixed(4)}°{node.lng >= 0 ? "E" : "W"}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-5 pb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[10px] text-green-400 font-mono">ONLINE</span>
                </div>
                <button
                  onClick={onClose}
                  className="text-xs text-white/30 hover:text-white/60 font-mono transition-colors"
                >
                  ESC to close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
