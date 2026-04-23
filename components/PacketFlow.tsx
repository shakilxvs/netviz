"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Wifi,
  Network,
  Zap,
  Server,
  Database,
  Globe,
} from "lucide-react";

const FLOW_NODES = [
  { icon: Monitor, label: "Browser", color: "#3b82f6" },
  { icon: Wifi, label: "ISP", color: "#06b6d4" },
  { icon: Network, label: "Backbone", color: "#8b5cf6" },
  { icon: Zap, label: "CDN", color: "#f59e0b" },
  { icon: Server, label: "Server", color: "#10b981" },
  { icon: Database, label: "Database", color: "#06b6d4" },
  { icon: Globe, label: "Response", color: "#3b82f6" },
];

interface PacketFlowProps {
  activeStep?: number;
}

export default function PacketFlow({ activeStep = 0 }: PacketFlowProps) {
  return (
    <div className="relative w-full p-4 overflow-x-auto">
      <div className="flex items-center justify-center min-w-max mx-auto gap-0">
        {FLOW_NODES.map((node, i) => {
          const isActive = i === activeStep;
          const isPast = i < activeStep;

          return (
            <div key={node.label} className="flex items-center">
              {/* Node */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-1.5"
              >
                <motion.div
                  animate={
                    isActive
                      ? {
                          boxShadow: [
                            `0 0 0px ${node.color}00`,
                            `0 0 20px ${node.color}80`,
                            `0 0 0px ${node.color}00`,
                          ],
                        }
                      : {}
                  }
                  transition={{ duration: 1, repeat: Infinity }}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                    isActive
                      ? "bg-white/10 border-white/30"
                      : isPast
                      ? "bg-white/[0.06] border-white/10"
                      : "bg-white/[0.03] border-white/[0.06]"
                  }`}
                  style={
                    isActive
                      ? { borderColor: node.color + "60", backgroundColor: node.color + "15" }
                      : {}
                  }
                >
                  <node.icon
                    className="w-5 h-5 transition-colors duration-300"
                    style={{ color: isActive ? node.color : isPast ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)" }}
                  />
                </motion.div>
                <span
                  className="text-[9px] font-mono transition-colors duration-300"
                  style={{ color: isActive ? node.color : isPast ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.15)" }}
                >
                  {node.label}
                </span>
              </motion.div>

              {/* Connector */}
              {i < FLOW_NODES.length - 1 && (
                <div className="relative w-10 h-px mx-1">
                  <div className="absolute inset-0 bg-white/[0.08]" />
                  {/* Traveling packet */}
                  {isActive && (
                    <motion.div
                      className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                      style={{ backgroundColor: node.color }}
                      initial={{ left: "0%" }}
                      animate={{ left: "100%" }}
                      transition={{ duration: 0.5, ease: "linear", repeat: Infinity }}
                    />
                  )}
                  {isPast && (
                    <div
                      className="absolute inset-0"
                      style={{ backgroundColor: node.color + "40" }}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
