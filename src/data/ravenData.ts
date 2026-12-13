export interface ApkMetadata {
  filename: string;
  version: string;
  packageId: string;
  milestoneTag: string;
  sizeBytes: number;
  sizeLabel: string;
  downloadPath: string;
  minAndroid: string;
  abi: string;
  license: string;
  author: string;
}

export const APK_METADATA: ApkMetadata = {
  filename: 'raven_v1.apk',
  version: '0.1.0 (M3 MVP)',
  packageId: 'com.pranay.raven',
  milestoneTag: 'M0–M3 Shippable MVP',
  sizeBytes: 153975276,
  sizeLabel: '146.8 MB',
  downloadPath: 'https://github.com/Pranay-icetruckdev/Raven-web/releases/download/v1.0.0/raven_v1.apk',
  minAndroid: 'Android 10+ (API 29+)',
  abi: 'arm64-v8a',
  license: 'MIT',
  author: 'Pranay',
};

export interface MilestoneFeature {
  id: 'M0' | 'M1' | 'M2' | 'M3';
  code: string;
  title: string;
  agents: string;
  tagline: string;
  status: 'shipped';
  highlights: string[];
  techSpecs: string[];
}

export const SHIPPED_MILESTONES: MilestoneFeature[] = [
  {
    id: 'M0',
    code: 'M0 // FOUNDATIONS',
    title: 'Frozen Contracts & Native Architecture',
    agents: 'A0 + A1 + A4',
    tagline:
      'Strict TypeScript monorepo with frozen cross-package interfaces, deterministic mocks, Expo prebuild Android project, and automated CI.',
    status: 'shipped',
    highlights: [
      'Frozen @raven/contracts interfaces: ChatEngine, DeviceProfile, CatalogEntry, DownloadManager, Recommender',
      'React Native + Expo development build (com.pranay.raven) preserving full native Android/Gradle control',
      'Short C++ path plugin & hoisted pnpm workspace for zero-friction native llama.cpp compilation',
      'GitHub Actions CI running lint, strict TypeScript typecheck, and Jest unit suites on every merge',
    ],
    techSpecs: ['TypeScript Strict', 'Expo Prebuild', 'Zustand + Query', 'CI/CD Ready'],
  },
  {
    id: 'M1',
    code: 'M1 // LOCAL CHAT MVP',
    title: 'On-Device GGUF Streaming Engine',
    agents: 'A1 + A4',
    tagline:
      'True offline LLM inference powered by llama.rn (llama.cpp bindings), streaming tokens in real time with live speed telemetry.',
    status: 'shipped',
    highlights: [
      'LocalEngine wrapping llama.rn@0.13.0 with token-by-token streaming and instant Stop Generation',
      'Live performance HUD reporting decode tokens/sec, prompt processing speed, and KV-cache state',
      'Pre-load available RAM guard re-checking ActivityManager.MemoryInfo before allocating weights',
      'q8_0 quantized KV-cache option, chat session save/load, and custom local .gguf file picker',
    ],
    techSpecs: ['llama.rn 0.13.0', 'Streaming Tokens', 'q8_0 KV Cache', '100% Offline'],
  },
  {
    id: 'M2',
    code: 'M2 // MODELS & DOWNLOADS',
    title: 'Curated Catalog & Resumable Manager',
    agents: 'A2 + A4',
    tagline:
      'Zero-token one-tap downloads from pinned Hugging Face revisions with atomic installs, background resume, and cryptographic verification.',
    status: 'shipped',
    highlights: [
      'Curated JSON model manifest with pinned commit hashes (no fragile runtime Hugging Face crawling)',
      'Pre-flight checks: 1.2× free storage headroom, >200 MB mobile-data warning, battery saver notice, and license gate',
      'Range-based resume into .gguf.part across app kills, network switches, or device reboots',
      'Streamed SHA-256 checksum verification + atomic .part → .gguf promotion + one-tap Storage Manager',
    ],
    techSpecs: ['Streamed SHA-256', 'Range Resume', 'Atomic Install', 'Storage Manager'],
  },
  {
    id: 'M3',
    code: 'M3 // SMART ONBOARDING',
    title: 'Silent Device Scan & 20s Benchmark',
    agents: 'A3 + A4',
    tagline:
      'No hardware forms to fill out. Raven silently reads your SoC, RAM, and thermals, recommends exact fits, and calibrates via a 20-second real test.',
    status: 'shipped',
    highlights: [
      'Guest-first welcome with zero login walls for the offline core—start chatting immediately',
      '6-intent checklist (Chatting, Study, Coding, Writing & scripts, Summarise documents, Understand images) + Speed vs. Smart toggle',
      'Native Android profiler reading Build.SOC_MODEL, ActivityManager.MemoryInfo, PowerManager thermal state, Vulkan, and ABI',
      'Ranks models into Best Fit, Faster, and Smarter slots, followed by a 20s load test & benchmark calibration loop',
    ],
    techSpecs: ['Build.SOC_MODEL', 'Best Fit / Faster / Smarter', '20s Auto-Bench', 'Guest-First'],
  },
];

export interface CuratedModel {
  id: string;
  name: string;
  family: string;
  params: string;
  size: string;
  quant: string;
  tags: string[];
  tier: string;
  license: string;
}

export const CURATED_MODELS: CuratedModel[] = [
  {
    id: 'qwen2.5-0.5b',
    name: 'Qwen 2.5 0.5B Instruct',
    family: 'Qwen',
    params: '0.5B',
    size: '398 MB',
    quant: 'Q4_K_M',
    tags: ['chat', 'study', 'summarise'],
    tier: '4 GB RAM+',
    license: 'Apache-2.0',
  },
  {
    id: 'llama-3.2-1b',
    name: 'Llama 3.2 1B Instruct',
    family: 'Llama',
    params: '1.0B',
    size: '808 MB',
    quant: 'Q4_K_M',
    tags: ['chat', 'study', 'writing', 'summarise'],
    tier: '4 GB RAM+',
    license: 'Llama 3.2',
  },
  {
    id: 'qwen2.5-1.5b',
    name: 'Qwen 2.5 1.5B Instruct',
    family: 'Qwen',
    params: '1.5B',
    size: '986 MB',
    quant: 'Q4_K_M',
    tags: ['chat', 'study', 'writing', 'summarise'],
    tier: '6 GB RAM+',
    license: 'Apache-2.0',
  },
  {
    id: 'smollm2-1.7b',
    name: 'SmolLM2 1.7B Instruct',
    family: 'SmolLM2',
    params: '1.7B',
    size: '1.06 GB',
    quant: 'Q4_K_M',
    tags: ['chat', 'study', 'writing'],
    tier: '6 GB RAM+',
    license: 'Apache-2.0',
  },
  {
    id: 'qwen2.5-coder-1.5b',
    name: 'Qwen 2.5 Coder 1.5B',
    family: 'Qwen Coder',
    params: '1.5B',
    size: '1.12 GB',
    quant: 'Q4_K_M',
    tags: ['coding', 'chat', 'study'],
    tier: '6 GB RAM+',
    license: 'Apache-2.0',
  },
  {
    id: 'llama-3.2-3b',
    name: 'Llama 3.2 3B Instruct',
    family: 'Llama',
    params: '3.0B',
    size: '2.02 GB',
    quant: 'Q4_K_M',
    tags: ['chat', 'study', 'writing', 'tools'],
    tier: '8 GB RAM+',
    license: 'Llama 3.2',
  },
  {
    id: 'qwen2.5-coder-3b',
    name: 'Qwen 2.5 Coder 3B',
    family: 'Qwen Coder',
    params: '3.0B',
    size: '2.10 GB',
    quant: 'Q4_K_M',
    tags: ['coding', 'chat', 'tools'],
    tier: '8 GB RAM+',
    license: 'Qwen Research',
  },
  {
    id: 'phi-4-mini',
    name: 'Phi-4 Mini 3.8B Instruct',
    family: 'Phi',
    params: '3.8B',
    size: '2.49 GB',
    quant: 'Q4_K_M',
    tags: ['chat', 'study', 'coding', 'writing', 'tools'],
    tier: '8–12 GB RAM',
    license: 'MIT',
  },
];

export interface RamTier {
  totalRam: string;
  safeBudget: string;
  modelFit: string;
  defaultCtx: string;
  formulaNote: string;
}

export const RAM_TIERS: RamTier[] = [
  {
    totalRam: '4 GB RAM',
    safeBudget: '~1.8 GB budget',
    modelFit: 'Up to ~1.0 GB (0.5B–1B Q4)',
    defaultCtx: '2,048 ctx',
    formulaNote: 'Ultra-lean baseline with instant startup',
  },
  {
    totalRam: '6 GB RAM',
    safeBudget: '~2.7 GB budget',
    modelFit: 'Up to ~1.8 GB (1B–3B Q4)',
    defaultCtx: '4,096 ctx',
    formulaNote: 'Balanced daily driver for study & coding',
  },
  {
    totalRam: '8 GB RAM',
    safeBudget: '~3.6 GB budget',
    modelFit: 'Up to ~2.6 GB (3B–4B Q4)',
    defaultCtx: '4,096–8,192 ctx',
    formulaNote: 'High-capability Phi-4 Mini & Llama 3.2 3B',
  },
  {
    totalRam: '12 GB+ RAM',
    safeBudget: '~5.4 GB budget',
    modelFit: 'Up to ~4.5 GB (7B borderline)',
    defaultCtx: '8,192 ctx',
    formulaNote: 'Flagship silicon with generous KV headroom',
  },
];

export interface UpcomingMilestone {
  id: 'M4' | 'M5' | 'M6' | 'M7' | 'M8';
  code: string;
  title: string;
  eta: string;
  summary: string;
  capabilities: string[];
}

export const COMING_SOON_MILESTONES: UpcomingMilestone[] = [
  {
    id: 'M4',
    code: 'M4 // COMING SOON',
    title: 'Context Engine & Pinned Memory',
    eta: 'Next Release',
    summary:
      'Makes compact 2K–4K local context windows feel massive without blowing RAM budgets.',
    capabilities: [
      '6-layer KV-cache-friendly prompt assembler (byte-identical system + pinned prefix)',
      'Background rolling summarisation when prompt crosses 70% token budget',
      'SQLite vector retrieval with cosine similarity, recency boost & MMR deduplication',
      'User-editable Pinned Memory facts + live context meter UI',
    ],
  },
  {
    id: 'M5',
    code: 'M5 // COMING SOON',
    title: 'Files RAG & Multimodal Vision',
    eta: 'In Development',
    summary:
      'Chat with PDFs, DOCX, Markdown, and images on-device—with automatic hardware-aware fallbacks.',
    capabilities: [
      'Local file pipeline: extract, clean, 300–500 token chunking, background GGUF embeddings',
      'Map-reduce whole-document summarisation for multi-page PDFs',
      'Path A: Native multimodal GGUF + mmproj vision models for capable phones',
      'Path B: Google ML Kit OCR fallback so text-only models can still read screenshots & notes',
    ],
  },
  {
    id: 'M6',
    code: 'M6 // COMING SOON',
    title: 'Hybrid Cloud Mode & Optional Sync',
    eta: 'Planned',
    summary:
      'Local by default, cloud only when you tap to escalate—with crystal-clear privacy labelling.',
    capabilities: [
      'Unified ChatEngine interface switching seamlessly between LocalEngine and RemoteEngine',
      'Phase 1 BYOK in hardware-backed SecureStore (Gemini Free Tier, Groq, OpenRouter)',
      'Phase 2 Supabase Edge Function managed proxy with metered caps & encrypted chat sync',
      'Explicit per-message badges: On Device vs. Cloud (provider) + automatic offline fallback',
    ],
  },
  {
    id: 'M7',
    code: 'M7 // COMING SOON',
    title: 'MCP Connectors & On-Device Tools',
    eta: 'Planned',
    summary:
      'Connect remote Streamable HTTP MCP servers and offline Android tools behind strict confirmation gates.',
    capabilities: [
      'Remote Streamable HTTP MCP client with in-app OAuth & semantic Top-K tool routing',
      'Grammar/JSON-schema constrained tool calls for local models + untrusted-data injection guard',
      'Side-effect confirmation sheet, per-server allowlist, kill switch & max-5 loop cap',
      'Native offline tools: notes, imported file search, calculator, clipboard, date/time & calendar',
    ],
  },
  {
    id: 'M8',
    code: 'M8 // COMING SOON',
    title: 'Hardware Hardening & Play Store',
    eta: 'Planned',
    summary:
      'Full multi-tier physical device matrix verification for battery, thermals, and rock-solid stability.',
    capabilities: [
      'Cross-chipset regression matrix across 4 GB, 6–8 GB, and 12 GB+ Android devices',
      'Sustained 10-minute thermal throttling & battery drain optimization',
      'Crash-free session hardening for airplane-mode transitions and low-memory OS kills',
      'Google Play Store production release pipeline',
    ],
  },
];
