"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ServerNode, SERVER_NODES } from "@/data/nodes";
import { ActiveArc } from "@/hooks/usePacketSimulation";
import { NODE_TYPE_LABELS } from "@/lib/utils";

interface GlobeProps {
  activeArcs: ActiveArc[];
  onNodeClick: (node: ServerNode) => void;
}

interface GlobeInstance {
  pointOfView: (pov: { lat: number; lng: number; altitude: number }, ms?: number) => void;
  controls: () => { autoRotate: boolean; autoRotateSpeed: number; enableZoom: boolean };
  width: (w?: number) => number;
  height: (h?: number) => number;
  scene: () => unknown;
}

export default function Globe({ activeArcs, onNodeClick }: GlobeProps) {
  const globeRef = useRef<HTMLDivElement>(null);
  const globeInstanceRef = useRef<GlobeInstance | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<ServerNode | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!globeRef.current || typeof window === "undefined") return;

    let isMounted = true;

    const initGlobe = async () => {
      try {
        const GlobeModule = await import("react-globe.gl");
        const GlobeGL = GlobeModule.default;

        if (!isMounted || !globeRef.current) return;

        // Clear container
        globeRef.current.innerHTML = "";

        // Create globe
        const globe = GlobeGL({ animateIn: true })(globeRef.current);

        globe
          .globeImageUrl(null as unknown as string)
          .backgroundImageUrl(null as unknown as string)
          .backgroundColor("rgba(0,0,0,0)")
          .showAtmosphere(true)
          .atmosphereColor("#1e40af")
          .atmosphereAltitude(0.15)
          .width(globeRef.current.clientWidth || 500)
          .height(globeRef.current.clientHeight || 500);

        // Custom globe with dark ocean
        try {
          globe.globeMaterial().color.set(0x060b18);
          globe.globeMaterial().emissive.set(0x020408);
          globe.globeMaterial().emissiveIntensity = 0.3;
          globe.globeMaterial().roughness = 0.8;
          globe.globeMaterial().metalness = 0.1;
        } catch {
          // Material might not be available
        }

        // Points (server nodes)
        globe
          .pointsData(SERVER_NODES)
          .pointLat("lat")
          .pointLng("lng")
          .pointColor((d: object) => {
            const node = d as ServerNode;
            return node.color + "ee";
          })
          .pointAltitude(0.02)
          .pointRadius(0.45)
          .pointsMerge(false)
          .onPointClick((point: object) => {
            const node = point as ServerNode;
            onNodeClick(node);
          })
          .onPointHover((point: object | null, prevPoint: object | null, event: MouseEvent | null) => {
            const node = point as ServerNode | null;
            setHoveredNode(node);
            if (event) {
              setTooltipPos({ x: event.clientX, y: event.clientY });
            }
          });

        // Labels for nodes
        globe
          .labelsData(SERVER_NODES)
          .labelLat("lat")
          .labelLng("lng")
          .labelText("city")
          .labelSize(0.5)
          .labelColor(() => "rgba(255,255,255,0.6)")
          .labelResolution(2)
          .labelAltitude(0.04)
          .labelDotRadius(0.3)
          .labelDotOrientation(() => "bottom" as "bottom");

        // Arcs
        globe
          .arcsData(activeArcs)
          .arcStartLat("srcLat")
          .arcStartLng("srcLng")
          .arcEndLat("dstLat")
          .arcEndLng("dstLng")
          .arcColor((d: object) => {
            const arc = d as ActiveArc;
            return [arc.color + "40", arc.color + "cc", arc.color + "40"];
          })
          .arcAltitude(0.25)
          .arcStroke(0.5)
          .arcDashLength(0.4)
          .arcDashGap(0.2)
          .arcDashAnimateTime((d: object) => {
            const arc = d as ActiveArc;
            return arc.duration;
          });

        // Auto-rotation
        const controls = globe.controls();
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.3;
        controls.enableZoom = true;

        // Initial view
        globe.pointOfView({ lat: 20, lng: 10, altitude: 2.2 }, 1500);

        globeInstanceRef.current = globe as unknown as GlobeInstance;

        if (isMounted) {
          setIsLoaded(true);
        }
      } catch (err) {
        console.error("Globe init error:", err);
        if (isMounted) setIsLoaded(true);
      }
    };

    initGlobe();

    return () => {
      isMounted = false;
    };
  }, []);

  // Update arcs when they change
  useEffect(() => {
    if (!globeInstanceRef.current) return;
    try {
      const globe = globeInstanceRef.current as unknown as {
        arcsData: (data: ActiveArc[]) => void;
      };
      globe.arcsData(activeArcs);
    } catch {
      // Globe might not be ready
    }
  }, [activeArcs]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (globeInstanceRef.current && globeRef.current) {
        try {
          const g = globeInstanceRef.current as unknown as {
            width: (w: number) => void;
            height: (h: number) => void;
          };
          g.width(globeRef.current.clientWidth);
          g.height(globeRef.current.clientHeight);
        } catch {
          //
        }
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative w-full h-full select-none">
      {/* Globe container */}
      <div
        ref={globeRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        style={{ background: "transparent" }}
      />

      {/* Loading overlay */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0f] z-10"
          >
            {/* Animated rings */}
            <div className="relative w-24 h-24">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border border-blue-500/30"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.6,
                    ease: "easeOut",
                  }}
                />
              ))}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse" />
                </div>
              </div>
            </div>
            <div className="mt-6 font-orbitron text-xs text-blue-400/60 tracking-widest animate-pulse">
              INITIALIZING GLOBE
            </div>
            <div className="mt-2 font-mono text-[10px] text-white/20">
              Loading network topology...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover tooltip */}
      <AnimatePresence>
        {hoveredNode && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="fixed z-50 pointer-events-none"
            style={{ left: tooltipPos.x + 12, top: tooltipPos.y - 8 }}
          >
            <div className="bg-[#0f0f1a]/95 border border-white/10 rounded-xl px-3 py-2 backdrop-blur-xl shadow-xl">
              <div className="flex items-center gap-2 mb-0.5">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: hoveredNode.color }}
                />
                <span className="text-sm font-semibold text-white">{hoveredNode.city}</span>
              </div>
              <div className="text-[10px] text-white/40">{hoveredNode.country}</div>
              <div className="text-[10px] font-mono mt-1" style={{ color: hoveredNode.color + "cc" }}>
                {NODE_TYPE_LABELS[hoveredNode.type]}
              </div>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-[10px] text-white/30">
                  <span className="text-white/50">Latency</span>{" "}
                  <span className="font-mono text-green-400">{hoveredNode.avgLatency}ms</span>
                </span>
                <span className="text-[10px] text-white/30">
                  <span className="text-white/50">Uptime</span>{" "}
                  <span className="font-mono text-green-400">{hoveredNode.uptime}%</span>
                </span>
              </div>
              <div className="text-[9px] text-white/20 mt-1 font-mono">Click for details</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 10 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-4 left-4 flex flex-col gap-1.5"
      >
        {[
          { color: "#3b82f6", label: "Normal" },
          { color: "#10b981", label: "Success" },
          { color: "#f59e0b", label: "High Latency" },
          { color: "#ef4444", label: "Error" },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2">
            <div className="w-6 h-0.5 rounded-full" style={{ backgroundColor: color + "cc" }} />
            <span className="text-[9px] font-mono text-white/30">{label}</span>
          </div>
        ))}
      </motion.div>

      {/* Node count badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ delay: 0.8 }}
        className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
        <span className="text-[10px] font-mono text-white/40">
          {SERVER_NODES.length} nodes online
        </span>
      </motion.div>

      {/* Drag hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-4 right-4 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.05]"
      >
        <span className="text-[9px] font-mono text-white/20">Drag to rotate • Click nodes</span>
      </motion.div>
    </div>
  );
}
