"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { SERVER_NODES, ARC_ROUTES } from "@/data/nodes";
import { randomInt, randomBetween } from "@/lib/utils";

export interface PacketStats {
  totalPackets: number;
  avgLatency: number;
  activeNodes: number;
  successRate: number;
  dataTransferred: number; // in KB
}

export interface ActiveArc {
  id: string;
  srcLat: number;
  srcLng: number;
  dstLat: number;
  dstLng: number;
  color: string;
  status: "traveling" | "success" | "error" | "slow";
  startTime: number;
  duration: number;
}

export type JourneyStep = {
  id: number;
  status: "pending" | "active" | "done";
};

export function usePacketSimulation() {
  const [stats, setStats] = useState<PacketStats>({
    totalPackets: 14823,
    avgLatency: 42,
    activeNodes: 10,
    successRate: 99.7,
    dataTransferred: 384.2,
  });

  const [activeArcs, setActiveArcs] = useState<ActiveArc[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [journeySteps, setJourneySteps] = useState<JourneyStep[]>(
    Array.from({ length: 10 }, (_, i) => ({ id: i + 1, status: "pending" }))
  );
  const [currentDomain, setCurrentDomain] = useState("google.com");
  const [simulationSpeed, setSimulationSpeed] = useState<"slow" | "normal" | "fast">("normal");

  const speedMultiplier = simulationSpeed === "slow" ? 2 : simulationSpeed === "fast" ? 0.4 : 1;

  const statsIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const arcCleanupRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Continuously update background stats
  useEffect(() => {
    statsIntervalRef.current = setInterval(() => {
      setStats((prev) => ({
        totalPackets: prev.totalPackets + randomInt(8, 40),
        avgLatency: Math.round(randomBetween(12, 180)),
        activeNodes: 10,
        successRate: parseFloat((randomBetween(99.1, 99.99)).toFixed(1)),
        dataTransferred: parseFloat((prev.dataTransferred + randomBetween(0.8, 8.2)).toFixed(1)),
      }));
    }, 2000);

    // Add random background arcs periodically
    const bgArcInterval = setInterval(() => {
      if (!isSimulating) {
        addRandomArc();
      }
    }, 1500);

    return () => {
      if (statsIntervalRef.current) clearInterval(statsIntervalRef.current);
      clearInterval(bgArcInterval);
    };
  }, [isSimulating]);

  // Clean up old arcs
  useEffect(() => {
    arcCleanupRef.current = setInterval(() => {
      const now = Date.now();
      setActiveArcs((prev) =>
        prev.filter((arc) => now - arc.startTime < arc.duration + 500)
      );
    }, 500);
    return () => {
      if (arcCleanupRef.current) clearInterval(arcCleanupRef.current);
    };
  }, []);

  const addRandomArc = useCallback(() => {
    const route = ARC_ROUTES[randomInt(0, ARC_ROUTES.length - 1)];
    const srcNode = SERVER_NODES.find((n) => n.id === route.src);
    const dstNode = SERVER_NODES.find((n) => n.id === route.dst);
    if (!srcNode || !dstNode) return;

    const statusRoll = Math.random();
    const status: ActiveArc["status"] =
      statusRoll > 0.95 ? "error" : statusRoll > 0.85 ? "slow" : statusRoll > 0.5 ? "success" : "traveling";

    const colorMap = {
      traveling: "#3b82f6",
      success: "#10b981",
      slow: "#f59e0b",
      error: "#ef4444",
    };

    const arc: ActiveArc = {
      id: `${Date.now()}-${Math.random()}`,
      srcLat: srcNode.lat,
      srcLng: srcNode.lng,
      dstLat: dstNode.lat,
      dstLng: dstNode.lng,
      color: colorMap[status],
      status,
      startTime: Date.now(),
      duration: randomInt(1500, 3000),
    };

    setActiveArcs((prev) => [...prev.slice(-20), arc]);
  }, []);

  const sendPacket = useCallback(
    async (domain?: string) => {
      if (isSimulating) return;
      setIsSimulating(true);
      if (domain) setCurrentDomain(domain);

      // Reset steps
      setJourneySteps(
        Array.from({ length: 10 }, (_, i) => ({ id: i + 1, status: "pending" }))
      );

      const stepDelay = 900 * speedMultiplier;

      // Add arcs as packet travels
      const routeIds = ["nyc", "lon", "fra", "sgp", "tyo"];
      const shuffledRoute = [...routeIds].sort(() => Math.random() - 0.5).slice(0, 4);

      for (let step = 1; step <= 10; step++) {
        // Mark current step active
        setJourneySteps((prev) =>
          prev.map((s) => ({
            ...s,
            status:
              s.id === step ? "active" : s.id < step ? "done" : "pending",
          }))
        );

        // Add arc at certain steps
        if (step === 4 || step === 5 || step === 6) {
          const idx = step - 4;
          const srcNode = SERVER_NODES.find((n) => n.id === shuffledRoute[idx]);
          const dstNode = SERVER_NODES.find(
            (n) => n.id === shuffledRoute[Math.min(idx + 1, shuffledRoute.length - 1)]
          );
          if (srcNode && dstNode) {
            const arc: ActiveArc = {
              id: `send-${Date.now()}-${step}`,
              srcLat: srcNode.lat,
              srcLng: srcNode.lng,
              dstLat: dstNode.lat,
              dstLng: dstNode.lng,
              color: "#06b6d4",
              status: "traveling",
              startTime: Date.now(),
              duration: stepDelay * 0.9,
            };
            setActiveArcs((prev) => [...prev.slice(-20), arc]);
          }
        }

        await new Promise((r) => setTimeout(r, stepDelay));
      }

      // Mark all done
      setJourneySteps(
        Array.from({ length: 10 }, (_, i) => ({ id: i + 1, status: "done" }))
      );

      // Add success arc
      addRandomArc();

      setIsSimulating(false);
    },
    [isSimulating, speedMultiplier, addRandomArc]
  );

  return {
    stats,
    activeArcs,
    isSimulating,
    journeySteps,
    currentDomain,
    simulationSpeed,
    setSimulationSpeed,
    sendPacket,
    addRandomArc,
  };
}
