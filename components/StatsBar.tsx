"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Activity, Clock, Globe2, Shield, Zap } from "lucide-react";
import { PacketStats } from "@/hooks/usePacketSimulation";
import { formatNumber } from "@/lib/utils";
import { useEffect, useState } from "react";

interface StatsBarProps {
  stats: PacketStats;
}

function AnimatedNumber({ value, suffix = "" }: { value: number | string; suffix?: string }) {
  const [displayed, setDisplayed] = useState(value);

  useEffect(() => {
    setDisplayed(value);
  }, [value]);

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={String(value)}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.3 }}
        className="tabular-nums"
      >
        {displayed}{suffix}
      </motion.span>
    </AnimatePresence>
  );
}

export default function StatsBar({ stats }: StatsBarProps) {
  const items = [
    {
      icon: Activity,
      label: "Packets Sent",
      value: formatNumber(stats.totalPackets),
      color: "text-blue-400",
      dotColor: "bg-blue-400",
    },
    {
      icon: Clock,
      label: "Avg Latency",
      value: `${stats.avgLatency}ms`,
      color: stats.avgLatency > 100 ? "text-yellow-400" : "text-green-400",
      dotColor: stats.avgLatency > 100 ? "bg-yellow-400" : "bg-green-400",
    },
    {
      icon: Globe2,
      label: "Active Nodes",
      value: stats.activeNodes.toString(),
      color: "text-cyan-400",
      dotColor: "bg-cyan-400",
    },
    {
      icon: Shield,
      label: "Success Rate",
      value: `${stats.successRate}%`,
      color: "text-green-400",
      dotColor: "bg-green-400",
    },
    {
      icon: Zap,
      label: "Data Transferred",
      value: `${stats.dataTransferred.toFixed(1)} KB`,
      color: "text-purple-400",
      dotColor: "bg-purple-400",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-cyan-500/5" />
      <div className="relative border-b border-white/[0.06] bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="flex items-stretch divide-x divide-white/[0.06]">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="flex-1 flex items-center gap-3 px-4 py-3 group hover:bg-white/[0.02] transition-colors duration-200"
            >
              {/* Status dot */}
              <div className="relative shrink-0">
                <div className={`w-1.5 h-1.5 rounded-full ${item.dotColor} animate-pulse`} />
                <div className={`absolute inset-0 w-1.5 h-1.5 rounded-full ${item.dotColor} opacity-40 scale-150`} />
              </div>

              {/* Icon */}
              <item.icon className={`w-3.5 h-3.5 ${item.color} shrink-0 opacity-70`} />

              {/* Content */}
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-white/30 font-medium leading-none mb-1">
                  {item.label}
                </div>
                <div className={`text-sm font-semibold font-mono ${item.color}`}>
                  <AnimatedNumber value={item.value} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
