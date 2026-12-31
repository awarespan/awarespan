import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { CameraControls, ContactShadows, Environment } from "@react-three/drei";
import Device from "./Device";
import { ModuleId, MODULE_BY_ID, MODULES, computeAssembledY } from "./modules";

const CAMERA: [number, number, number] = [9.2, 4.8, 10.6];

export function HardwareVisualizer() {
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState<ModuleId | null>(null);
  const [activeModule, setActiveModule] = useState<ModuleId | null>(null);
  const selected = activeModule ?? hovered;
  const info = selected ? MODULE_BY_ID[selected] : null;
  const totalHeight = useMemo(() => {
    const y = computeAssembledY();
    return y[y.length - 1] + MODULES[MODULES.length - 1].height / 2;
  }, []);

  useEffect(() => setMounted(true), []);

  const reset = () => {
    setActiveModule(null);
    setHovered(null);
  };

  return (
    <div className="relative isolate h-[clamp(34rem,78vh,54rem)] overflow-hidden border border-iron bg-[#0a0a0a]">
      <div className="pointer-events-none absolute left-5 top-5 z-10 text-white">
        <p className="text-[10px] tracking-[0.22em] text-slate-200">AWARESPAN / EDGE NODE</p>
        <p className="mt-1 text-[10px] text-slate-400">
          INTERACTIVE EXPLODED ASSEMBLY · SELECT A MODULE
        </p>
      </div>
      {mounted ? (
        <Canvas
          shadows
          dpr={[1, 1.6]}
          camera={{ position: CAMERA, fov: 34 }}
          gl={{ antialias: true, alpha: true }}
          onPointerMissed={reset}
        >
          <ambientLight intensity={0.28} color="#eef3ff" />
          <directionalLight
            position={[8, 12, 9]}
            intensity={2.1}
            castShadow
            shadow-mapSize-width={1536}
            shadow-mapSize-height={1536}
          />
          <directionalLight position={[-8, 4, -7]} intensity={0.72} color="#c6d0de" />
          <directionalLight position={[0, 8, -10]} intensity={0.5} color="#7b8797" />
          <Environment preset="studio" environmentIntensity={0.85} />
          <Device
            hovered={hovered}
            activeModule={activeModule}
            setHovered={setHovered}
            setActiveModule={setActiveModule}
          />
          <ContactShadows
            position={[0, -totalHeight / 2 - 0.9, 0]}
            opacity={0.34}
            scale={16.5}
            blur={1.85}
            far={7}
            color="#0f1114"
          />
          <CameraControls
            makeDefault
            smoothTime={0.72}
            draggingSmoothTime={0.1}
            minPolarAngle={0.18}
            maxPolarAngle={Math.PI / 2 - 0.08}
            minDistance={3.6}
            maxDistance={20}
          />
        </Canvas>
      ) : (
        <div className="absolute inset-0 grid place-items-center text-xs font-mono text-slate-400">
          Loading interactive hardware assembly…
        </div>
      )}

      <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-xl border border-slate-700 bg-black/75 p-4 text-slate-100 shadow-xl backdrop-blur-md">
          <p className="text-[10px] tracking-[0.18em] text-slate-400">
            {info ? "SELECTED MODULE" : "INTERACTION"}
          </p>
          <h3 className="mt-1 text-sm font-semibold text-white">
            {info?.title ?? "Explore the AWARESPAN node"}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            {info?.technicalData ??
              "Drag to orbit, scroll to zoom, and click a component to separate its enclosure and inspect the internal assembly."}
          </p>
          {info && <p className="mt-2 text-[10px] text-slate-400">{info.summary}</p>}
        </div>
        <button
          onClick={reset}
          className="border border-slate-600 bg-black/80 px-4 py-2 text-[10px] tracking-widest text-white backdrop-blur-md hover:border-white"
        >
          RESET ASSEMBLY
        </button>
      </div>
      <p className="pointer-events-none absolute right-5 top-5 z-10 hidden text-[10px] tracking-widest text-slate-400 sm:block">
        DRAG · ORBIT · SCROLL · ZOOM
      </p>
    </div>
  );
}
