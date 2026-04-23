"use client";

import { motion } from "framer-motion";
import { Radio, Settings, Info, Eye, Layers } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString("en-US", { hour12: false }));

  // Update clock
  typeof window !== "undefined" &&
    setInterval(() => {
      setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    }, 1000);

  return (
    <nav className="relative z-50 border-b border-white/[0.06] bg-[#0a0a0f]/90 backdrop-blur-xl">
      <div className="flex items-center justify-between px-5 py-3">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          {/* Logo mark */}
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
              <Radio className="w-4 h-4 text-blue-400" />
            </div>
            <div className="absolute inset-0 rounded-lg bg-blue-500/10 animate-pulse" />
          </div>
          <div>
            <div className="font-orbitron text-white font-bold text-base tracking-widest leading-none">
              NET<span className="text-blue-400">VIZ</span>
            </div>
            <div className="text-[9px] uppercase tracking-[0.2em] text-white/30 leading-none mt-0.5">
              Internet Traffic Visualizer
            </div>
          </div>
        </motion.div>

        {/* Center status */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="hidden md:flex items-center gap-6"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-white/40 font-mono">LIVE</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase tracking-widest text-white/25">System</span>
            <span className="text-[10px] font-mono text-green-400">OPERATIONAL</span>
          </div>
          <div className="hidden lg:flex items-center gap-3">
            {["TCP/IP", "UDP", "HTTP/3", "QUIC"].map((proto) => (
              <span
                key={proto}
                className="text-[9px] font-mono px-2 py-0.5 rounded border border-white/[0.08] text-white/30 bg-white/[0.02]"
              >
                {proto}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right controls */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          {/* Time */}
          <div className="hidden sm:block text-[11px] font-mono text-white/30 mr-2">
            {time} <span className="text-white/15">UTC</span>
          </div>

          {[
            { icon: Eye, label: "View" },
            { icon: Layers, label: "Layers" },
            { icon: Info, label: "Info" },
            { icon: Settings, label: "Settings" },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              title={label}
              className="w-7 h-7 rounded-md flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/[0.05] transition-all duration-150"
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          ))}
        </motion.div>
      </div>
    </nav>
  );
}
