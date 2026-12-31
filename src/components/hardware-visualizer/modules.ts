export type ModuleId = "base" | "sensor" | "compute" | "audio" | "cover";

export interface ModuleInfo {
  id: ModuleId;
  title: string;
  height: number;
  technicalData: string;
  leftLabel: string;
  leftValue: string;
  rightLabel: string;
  rightValue: string;
  summary: string;
}

export const MODULES: ModuleInfo[] = [
  {
    id: "base",
    title: "Base Enclosure & Power",
    height: 1.06,
    technicalData:
      "Conceptual enclosure geometry showing the proposed base, power routing and mounting arrangement. It is not a verified production enclosure or bill of materials.",
    leftLabel: "Backplane",
    leftValue: "Conceptual mounting cavity and I/O routing",
    rightLabel: "Power",
    rightValue: "Power subsystem concept; field battery pack not verified",
    summary: "Mechanical foundation and battery power subsystem.",
  },
  {
    id: "sensor",
    title: "Camera & Sensor Assembly",
    height: 1.04,
    technicalData:
      "The model depicts a camera assembly. The deployed prototype uses its visual camera path; a PIR sensor shown here is illustrative and is not claimed as installed.",
    leftLabel: "Optics",
    leftValue: "Stacked opaque lens barrel for forward capture",
    rightLabel: "Motion",
    rightValue: "Camera path deployed; PIR module illustrative only",
    summary: "Primary visual and motion ingress module.",
  },
  {
    id: "compute",
    title: "Edge Compute Core (Raspberry Pi)",
    height: 1.02,
    technicalData:
      "Raspberry Pi 5 performs local CPU inference for person/dog presence and supported weapon classes. The rendered communications hardware is conceptual.",
    leftLabel: "Compute",
    leftValue: "Raspberry Pi 5 · 4 GB edge compute",
    rightLabel: "Comm",
    rightValue: "Network uplink through configured Wi-Fi / Ethernet",
    summary: "Edge inference and communications backbone.",
  },
  {
    id: "audio",
    title: "Audio Input & Speaker Output (Prototype)",
    height: 0.98,
    technicalData:
      "This render is conceptual. A node-controlled speaker playback path exists; microphone donation and acoustic threat inference are not deployed, and automated deterrence is disabled.",
    leftLabel: "DSP",
    leftValue: "Audio classifier not deployed",
    rightLabel: "Transducers",
    rightValue: "Speaker playback path; browser microphone path unavailable",
    summary: "Playback only; no active acoustic threat detection or automatic actuation.",
  },
  {
    id: "cover",
    title: "Weatherproof Top Cover",
    height: 0.28,
    technicalData:
      "A conceptual weather lid and gasket are shown for visualisation; environmental and ingress protection have not been field-validated.",
    leftLabel: "Fastening",
    leftValue: "Four top-corner security fasteners",
    rightLabel: "Tamper",
    rightValue: "Neutral weather gasket ring beneath the lid",
    summary: "Weather sealing and tamper-resistant top assembly.",
  },
];

export const MODULE_BY_ID: Record<ModuleId, ModuleInfo> = MODULES.reduce(
  (acc, module) => {
    acc[module.id] = module;
    return acc;
  },
  {} as Record<ModuleId, ModuleInfo>,
);

const ASSEMBLED_GAP = 0.1;
const EXPLODED_GAP = 1.35;

function computeYPositions(gap: number): number[] {
  const positions: number[] = [];
  let cursor = 0;

  for (const module of MODULES) {
    const centerY = cursor + module.height / 2;
    positions.push(centerY);
    cursor += module.height + gap;
  }

  return positions;
}

export function computeAssembledY(): number[] {
  return computeYPositions(ASSEMBLED_GAP);
}

export function computeExplodedY(): number[] {
  return computeYPositions(EXPLODED_GAP);
}
