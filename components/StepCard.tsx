"use client";

import { motion } from "framer-motion";
import { CheckCircle, ChevronRight } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface StepCardProps {
  stepNumber: number;
  icon: LucideIcon;
  title: string;
  detail: string;
  status: "pending" | "active" | "done";
  domain?: string;
  index: number;
}

export default function StepCard({
  stepNumber,
  icon: Icon,
  title,
  detail,
  status,
  domain,
  index,
}: StepCardProps) {
  const isPending = status === "pending";
  const isActive = status === "active";
  const isDone = status === "done";

  // Replace placeholder domain
  const displayDetail = domain
    ? detail.replace("google.com", domain).replace("142.250.80.46", "resolving...")
    : detail;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="relative"
    >
      {/* Connector line */}
      {stepNumber < 10 && (
        <div
          className={`absolute left-[19px] top-[52px] w-px h-4 transition-colors duration-500 ${
            isDone ? "bg-green-500/40" : "bg-white/[0.06]"
          }`}
        />
      )}

      <div
        className={`relative flex items-start gap-3 p-3 rounded-xl transition-all duration-500 ${
          isActive
            ? "bg-blue-500/10 border border-blue-500/30"
            : isDone
            ? "bg-green-500/[0.05] border border-green-500/10"
            : "border border-transparent hover:bg-white/[0.02]"
        }`}
      >
        {/* Active glow */}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              background:
                "radial-gradient(ellipse at left, rgba(59,130,246,0.15), transparent 70%)",
            }}
          />
        )}

        {/* Step indicator */}
        <div className="relative shrink-0 mt-0.5">
          <motion.div
            className={`w-[38px] h-[38px] rounded-xl flex items-center justify-center transition-all duration-500 ${
              isActive
                ? "bg-blue-500/20 border border-blue-500/50"
                : isDone
                ? "bg-green-500/15 border border-green-500/30"
                : "bg-white/[0.04] border border-white/[0.07]"
            }`}
            animate={
              isActive
                ? {
                    boxShadow: [
                      "0 0 0px rgba(59,130,246,0)",
                      "0 0 12px rgba(59,130,246,0.5)",
                      "0 0 0px rgba(59,130,246,0)",
                    ],
                  }
                : {}
            }
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {isDone ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 15 }}
              >
                <CheckCircle className="w-4 h-4 text-green-400" />
              </motion.div>
            ) : (
              <Icon
                className={`w-4 h-4 transition-colors duration-300 ${
                  isActive ? "text-blue-400" : isPending ? "text-white/20" : "text-white/50"
                }`}
              />
            )}
          </motion.div>

          {/* Step number badge */}
          <div
            className={`absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center font-mono transition-colors duration-300 ${
              isActive
                ? "bg-blue-500 text-white"
                : isDone
                ? "bg-green-500/70 text-white"
                : "bg-white/10 text-white/30"
            }`}
          >
            {stepNumber}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span
              className={`text-xs font-semibold transition-colors duration-300 ${
                isActive
                  ? "text-white"
                  : isDone
                  ? "text-white/70"
                  : "text-white/30"
              }`}
            >
              {title}
            </span>
            {isActive && (
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <ChevronRight className="w-3 h-3 text-blue-400" />
              </motion.div>
            )}
          </div>
          <p
            className={`text-[11px] leading-relaxed transition-colors duration-300 ${
              isActive
                ? "text-white/60"
                : isDone
                ? "text-white/30"
                : "text-white/15"
            }`}
          >
            {displayDetail}
          </p>

          {/* Active progress bar */}
          {isActive && (
            <motion.div
              className="mt-2 h-0.5 rounded-full bg-blue-500/20 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="h-full bg-blue-400 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.85, ease: "linear" }}
              />
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
