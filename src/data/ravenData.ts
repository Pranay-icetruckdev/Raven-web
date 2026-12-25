export interface ApkRelease {
  version: string;
  filename: string;
  packageId: string;
  sizeBytes: number;
  sizeLabel: string;
  sha256: string;
  downloadUrl: string;
  releaseNotesUrl: string;
  minAndroid: string;
  abi: string;
  license: string;
  author: string;
}

export const GITHUB_REPO_URL = 'https://github.com/Pranay-icetruckdev/Raven-web';
export const GITHUB_RELEASES_URL = 'https://github.com/Pranay-icetruckdev/Raven/releases';

export const LATEST_RELEASE: ApkRelease = {
  version: 'v3.0.0',
  filename: 'raven_v3.apk',
  packageId: 'com.pranay.raven',
  sizeBytes: 193655969,
  sizeLabel: '184.7 MB',
  sha256: '0F59337C92580B32D50550EA41999445DE8B172D6A46D237305DCA017291FA2B',
  downloadUrl: `${GITHUB_RELEASES_URL}/download/v3.0.0/raven_v3.apk`,
  releaseNotesUrl: `${GITHUB_RELEASES_URL}/tag/v3.0.0`,
  minAndroid: 'Android 7.0+ (API 24+)',
  abi: 'arm64-v8a (universal APK)',
  license: 'MIT',
  author: 'Pranay',
};

export const PREVIOUS_RELEASES: ApkRelease[] = [
  {
    version: 'v2.0.0',
    filename: 'raven_v2.apk',
    packageId: 'com.pranay.raven',
    sizeBytes: 193524361,
    sizeLabel: '184.6 MB',
    sha256: 'B53A382B2B40AE6709E7C24A36F1D2AF457217B67B12C7BBA7668DEB28DD302',
    downloadUrl: `${GITHUB_RELEASES_URL}/download/v2.0.0/raven_v2.apk`,
    releaseNotesUrl: `${GITHUB_RELEASES_URL}/tag/v2.0.0`,
    minAndroid: 'Android 7.0+ (API 24+)',
    abi: 'arm64-v8a (universal APK)',
    license: 'MIT',
    author: 'Pranay',
  },
  {
    version: 'v1.0.0',
    filename: 'raven_v1.apk',
    packageId: 'com.pranay.raven',
    sizeBytes: 153975276,
    sizeLabel: '146.8 MB',
    sha256: '1DBC918B55793061473C3A3A87F45E2300DE3CD19ADB34ED36DD753B31442DDA',
    downloadUrl: `${GITHUB_RELEASES_URL}/download/v1.0.0/raven_v1.apk`,
    releaseNotesUrl: `${GITHUB_RELEASES_URL}/tag/v1.0.0`,
    minAndroid: 'Android 7.0+ (API 24+)',
    abi: 'arm64-v8a (universal APK)',
    license: 'MIT',
    author: 'Pranay',
  },
];

export const CHANGELOG_V1_TO_V3: string[] = [
  'Added persistent SQLite chat history, editable pinned memory, rolling conversation summaries, and a live context budget meter.',
  'Added KV-prefix session caching so reopening long local chats resumes faster without reprocessing the prompt prefix.',
  'Added document chat for PDF (up to 80 pages), DOCX, Markdown, TXT, and CSV files up to 10 MB.',
  'Added image attachments with multimodal vision models (including Qwen3.5 0.8B Vision) and automatic on-device OCR fallback for text-only models.',
  'Added optional hybrid cloud mode using your own Gemini or Groq API keys stored in Android Keystore, with clear On device / Cloud labels.',
  'Added Think mode toggle for step-by-step reasoning streams and expanded the curated catalog to 14 verified models.',
];

export interface ShippedFeatureCard {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export const SHIPPED_FEATURES: ShippedFeatureCard[] = [
  {
    id: 'foundations',
    eyebrow: 'FOUNDATIONS',
    title: 'Device-Aware Local Core',
    summary:
      'Built to run open-source GGUF weights reliably on everyday Android phones without guessing specs.',
    bullets: [
      'Silent hardware scan reads RAM, free storage, ABI, Android API, Vulkan support, and SoC model before suggesting models.',
      'One-tap curated downloads from pinned Hugging Face commits with pause/resume (.gguf.part) and SHA-256 verification.',
      '20-second on-device benchmark measures prompt speed, decode tokens/sec, peak RAM, and thermal state after install.',
      'Real-time token streaming via llama.rn (llama.cpp) with stop generation, q8 KV-cache support, and custom .gguf import.',
    ],
    tags: ['llama.rn', 'SHA-256 Verified', '20s Benchmark', 'RAM Guard'],
  },
  {
    id: 'context-memory',
    eyebrow: 'CONTEXT & MEMORY',
    title: 'Memory That Lasts',
    summary:
      'Keeps small local context windows useful over long conversations without overflowing phone memory.',
    bullets: [
      'Chats, messages, summaries, and pinned facts persist locally in SQLite (WAL mode) across restarts.',
      'Editable pinned memory stays at the start of the prompt with a byte-identical prefix for KV-cache reuse.',
      'Rolling summaries compress older turns when the budget fills up, while keeping original turns viewable.',
      'KV-prefix session snapshots speed up reopening long local chats alongside a live token breakdown meter.',
    ],
    tags: ['SQLite Storage', 'Pinned Memory', 'Rolling Summaries', 'Context Meter'],
  },
  {
    id: 'files-images',
    eyebrow: 'FILES & IMAGES',
    title: 'Chat With Your Files & Photos',
    summary:
      'Bring documents and screenshots straight into local or cloud chats with automatic hardware-aware handling.',
    bullets: [
      'Supports PDF (text-layer, up to 80 pages), DOCX, Markdown, TXT, LOG, JSON, and CSV files up to 10 MB.',
      'Chunks and indexes attached documents locally so relevant sections are retrieved into the prompt.',
      'Attach or capture photos (auto-resized to max 1024px JPEG, <= 512 KB) for multimodal vision models.',
      'Automatic on-device ML Kit OCR fallback extracts text from screenshots and notes when using text-only models.',
    ],
    tags: ['PDF <= 80 Pages', 'DOCX / MD / CSV', '10 MB Limit', 'On-Device OCR'],
  },
  {
    id: 'hybrid-cloud',
    eyebrow: 'HYBRID CLOUD',
    title: 'Optional Cloud When You Want It',
    summary:
      'Stay offline by default, or switch any thread to your own cloud API keys for larger context and heavy tasks.',
    bullets: [
      'Supports Bring Your Own Key (BYOK) for Google Gemini (Free Tier models) and Groq (Llama, GPT-OSS, Qwen).',
      'Every message carries a visible On device or Cloud (provider) badge so data boundaries stay clear.',
      'API keys are stored locally in Android Keystore via expo-secure-store and never leave the phone except to the provider.',
      'Shows clear notices when offline or missing an API key instead of silently sending local prompts to the cloud.',
    ],
    tags: ['Gemini BYOK', 'Groq BYOK', 'Android Keystore', 'Reply Badges'],
  },
];

export interface CuratedModel {
  id: string;
  name: string;
  family: string;
  params: string;
  size: string;
  sizeBytes: number;
  mmprojSize?: string;
  mmprojBytes?: number;
  quant: string;
  kvBytesPerToken: number;
  trainedCtx: number;
  tags: string[];
  minRamTier: '4gb' | '6gb' | '8gb' | '12gb';
  license: string;
  requiresAcceptance: boolean;
  isNonCommercial: boolean;
}

export const CURATED_MODELS: CuratedModel[] = [
  {
    id: 'qwen2.5-0.5b-instruct-q4km',
    name: 'Qwen 2.5 0.5B Instruct',
    family: 'Qwen',
    params: '0.5B',
    size: '379 MB',
    sizeBytes: 397808192,
    quant: 'Q4_K_M',
    kvBytesPerToken: 12288,
    trainedCtx: 32768,
    tags: ['chat', 'study', 'summarise'],
    minRamTier: '4gb',
    license: 'Apache-2.0',
    requiresAcceptance: false,
    isNonCommercial: false,
  },
  {
    id: 'smolvlm-500m-instruct-q8_0',
    name: 'SmolVLM 500M Instruct',
    family: 'SmolVLM',
    params: '0.5B',
    size: '417 MB',
    sizeBytes: 436806912,
    mmprojSize: '+104 MB mmproj',
    mmprojBytes: 108783360,
    quant: 'Q8_0',
    kvBytesPerToken: 24576,
    trainedCtx: 8192,
    tags: ['vision', 'chat', 'study'],
    minRamTier: '4gb',
    license: 'Apache-2.0',
    requiresAcceptance: false,
    isNonCommercial: false,
  },
  {
    id: 'qwen3.5-0.8b-q4km',
    name: 'Qwen3.5 0.8B Vision',
    family: 'Qwen3.5',
    params: '0.8B',
    size: '508 MB',
    sizeBytes: 532517120,
    mmprojSize: '+196 MB mmproj',
    mmprojBytes: 204987232,
    quant: 'Q4_K_M',
    kvBytesPerToken: 16384,
    trainedCtx: 32768,
    tags: ['vision', 'chat', 'study', 'summarise'],
    minRamTier: '4gb',
    license: 'Apache-2.0',
    requiresAcceptance: false,
    isNonCommercial: false,
  },
  {
    id: 'llama-3.2-1b-instruct-q4km',
    name: 'Llama 3.2 1B Instruct',
    family: 'Llama',
    params: '1.0B',
    size: '770 MB',
    sizeBytes: 807694464,
    quant: 'Q4_K_M',
    kvBytesPerToken: 32768,
    trainedCtx: 131072,
    tags: ['chat', 'study', 'writing', 'summarise'],
    minRamTier: '4gb',
    license: 'Llama 3.2 Community',
    requiresAcceptance: true,
    isNonCommercial: false,
  },
  {
    id: 'qwen2.5-1.5b-instruct-q4km',
    name: 'Qwen 2.5 1.5B Instruct',
    family: 'Qwen',
    params: '1.5B',
    size: '940 MB',
    sizeBytes: 986048768,
    quant: 'Q4_K_M',
    kvBytesPerToken: 28672,
    trainedCtx: 32768,
    tags: ['chat', 'study', 'writing', 'summarise'],
    minRamTier: '4gb',
    license: 'Apache-2.0',
    requiresAcceptance: false,
    isNonCommercial: false,
  },
  {
    id: 'smollm2-1.7b-instruct-q4km',
    name: 'SmolLM2 1.7B Instruct',
    family: 'SmolLM2',
    params: '1.7B',
    size: '1,007 MB',
    sizeBytes: 1055609824,
    quant: 'Q4_K_M',
    kvBytesPerToken: 49152,
    trainedCtx: 8192,
    tags: ['chat', 'study', 'writing'],
    minRamTier: '6gb',
    license: 'Apache-2.0',
    requiresAcceptance: false,
    isNonCommercial: false,
  },
  {
    id: 'qwen2.5-coder-1.5b-instruct-q4km',
    name: 'Qwen 2.5 Coder 1.5B',
    family: 'Qwen Coder',
    params: '1.5B',
    size: '1.04 GB',
    sizeBytes: 1117320768,
    quant: 'Q4_K_M',
    kvBytesPerToken: 28672,
    trainedCtx: 32768,
    tags: ['coding', 'chat', 'study'],
    minRamTier: '6gb',
    license: 'Apache-2.0',
    requiresAcceptance: false,
    isNonCommercial: false,
  },
  {
    id: 'qwen2-vl-2b-instruct-q4km',
    name: 'Qwen2-VL 2B Instruct',
    family: 'Qwen2-VL',
    params: '2.0B',
    size: '940 MB',
    sizeBytes: 986046944,
    mmprojSize: '+677 MB mmproj',
    mmprojBytes: 709883360,
    quant: 'Q4_K_M',
    kvBytesPerToken: 28672,
    trainedCtx: 32768,
    tags: ['vision', 'chat', 'study', 'summarise'],
    minRamTier: '6gb',
    license: 'Apache-2.0',
    requiresAcceptance: false,
    isNonCommercial: false,
  },
  {
    id: 'smolvlm-2.2b-instruct-q4km',
    name: 'SmolVLM 2.2B Instruct',
    family: 'SmolVLM',
    params: '2.2B',
    size: '1.04 GB',
    sizeBytes: 1112242368,
    mmprojSize: '+565 MB mmproj',
    mmprojBytes: 592521344,
    quant: 'Q4_K_M',
    kvBytesPerToken: 49152,
    trainedCtx: 8192,
    tags: ['vision', 'chat', 'study'],
    minRamTier: '6gb',
    license: 'Apache-2.0',
    requiresAcceptance: false,
    isNonCommercial: false,
  },
  {
    id: 'llama-3.2-3b-instruct-q4km',
    name: 'Llama 3.2 3B Instruct',
    family: 'Llama',
    params: '3.0B',
    size: '1.88 GB',
    sizeBytes: 2019377696,
    quant: 'Q4_K_M',
    kvBytesPerToken: 114688,
    trainedCtx: 131072,
    tags: ['chat', 'study', 'writing', 'summarise', 'tools'],
    minRamTier: '8gb',
    license: 'Llama 3.2 Community',
    requiresAcceptance: true,
    isNonCommercial: false,
  },
  {
    id: 'qwen2.5-coder-3b-instruct-q4km',
    name: 'Qwen 2.5 Coder 3B',
    family: 'Qwen Coder',
    params: '3.0B',
    size: '1.96 GB',
    sizeBytes: 2104932800,
    quant: 'Q4_K_M',
    kvBytesPerToken: 73728,
    trainedCtx: 32768,
    tags: ['coding', 'chat', 'tools'],
    minRamTier: '8gb',
    license: 'Qwen Research',
    requiresAcceptance: true,
    isNonCommercial: true,
  },
  {
    id: 'phi-4-mini-instruct-q4km',
    name: 'Phi-4 Mini 3.8B Instruct',
    family: 'Phi',
    params: '3.8B',
    size: '2.32 GB',
    sizeBytes: 2491874688,
    quant: 'Q4_K_M',
    kvBytesPerToken: 131072,
    trainedCtx: 131072,
    tags: ['chat', 'study', 'coding', 'writing', 'summarise', 'tools'],
    minRamTier: '8gb',
    license: 'MIT',
    requiresAcceptance: false,
    isNonCommercial: false,
  },
  {
    id: 'qwen2.5-vl-3b-instruct-q4km',
    name: 'Qwen2.5-VL 3B Instruct',
    family: 'Qwen2.5-VL',
    params: '3.0B',
    size: '1.80 GB',
    sizeBytes: 1929901056,
    mmprojSize: '+806 MB mmproj',
    mmprojBytes: 844757728,
    quant: 'Q4_K_M',
    kvBytesPerToken: 36864,
    trainedCtx: 32768,
    tags: ['vision', 'chat', 'study', 'summarise'],
    minRamTier: '12gb',
    license: 'Qwen Research',
    requiresAcceptance: true,
    isNonCommercial: true,
  },
  {
    id: 'gemma-3-4b-it-q4km',
    name: 'Gemma 3 4B IT',
    family: 'Gemma',
    params: '4.0B',
    size: '2.32 GB',
    sizeBytes: 2489758112,
    mmprojSize: '+812 MB mmproj',
    mmprojBytes: 851251104,
    quant: 'Q4_K_M',
    kvBytesPerToken: 98304,
    trainedCtx: 131072,
    tags: ['vision', 'chat', 'study', 'writing', 'summarise'],
    minRamTier: '12gb',
    license: 'Gemma Terms of Use',
    requiresAcceptance: true,
    isNonCommercial: false,
  },
];

export interface RamTier {
  id: '4gb' | '6gb' | '8gb' | '12gb';
  totalRam: string;
  totalRamBytes: number;
  safeBudget: string;
  defaultCtxNum: number;
  defaultCtx: string;
  formulaNote: string;
}

const GB = 1024 * 1024 * 1024;

export const RAM_TIERS: RamTier[] = [
  {
    id: '4gb',
    totalRam: '4 GB RAM',
    totalRamBytes: 4 * GB,
    safeBudget: '~1.8 GB budget',
    defaultCtxNum: 2048,
    defaultCtx: '2,048 ctx',
    formulaNote: 'Baseline tier (multiplied by 0.88 if Android flags low-RAM device).',
  },
  {
    id: '6gb',
    totalRam: '6 GB RAM',
    totalRamBytes: 6 * GB,
    safeBudget: '~2.7 GB budget',
    defaultCtxNum: 4096,
    defaultCtx: '4,096 ctx',
    formulaNote: 'Fits 1.5B–2B models plus lightweight multimodal vision packs.',
  },
  {
    id: '8gb',
    totalRam: '8 GB RAM',
    totalRamBytes: 8 * GB,
    safeBudget: '~3.6 GB budget',
    defaultCtxNum: 4096,
    defaultCtx: '4,096 ctx',
    formulaNote: 'Comfortable headroom for 3B–3.8B models like Phi-4 Mini.',
  },
  {
    id: '12gb',
    totalRam: '12 GB+ RAM',
    totalRamBytes: 12 * GB,
    safeBudget: '~5.4 GB budget',
    defaultCtxNum: 8192,
    defaultCtx: '8,192 ctx',
    formulaNote: 'Supports full 8K context and heavier vision-language models.',
  },
];

export interface RealDeviceBenchmarkRow {
  phoneClass: string;
  ram: string;
  model: string;
  tokensPerSec: string;
  notes: string;
  measured: boolean;
}

export const REAL_DEVICE_BENCHMARKS: RealDeviceBenchmarkRow[] = [
  {
    phoneClass: 'Entry-level Android phone',
    ram: '4 GB',
    model: 'Qwen 2.5 1.5B (Q4_K_M)',
    tokensPerSec: '6–7 tok/s',
    notes: 'Measured on CPU during real device run',
    measured: true,
  },
  {
    phoneClass: 'Mid-range Android phone',
    ram: '8 GB',
    model: 'Qwen 2.5 Coder 1.5B (Q4_K_M)',
    tokensPerSec: '8–9 tok/s',
    notes: 'Measured on CPU during real device run',
    measured: true,
  },
  {
    phoneClass: 'Entry-level Android phone',
    ram: '4 GB',
    model: 'Qwen3.5 0.8B Vision (Q4_K_M)',
    tokensPerSec: 'Not yet measured',
    notes: 'Pending physical device benchmark',
    measured: false,
  },
  {
    phoneClass: 'Flagship Android phone',
    ram: '12 GB+',
    model: 'Phi-4 Mini 3.8B / Gemma 3 4B',
    tokensPerSec: 'Not yet measured',
    notes: 'Pending physical device benchmark',
    measured: false,
  },
];

export interface NextRoadmapItem {
  id: string;
  title: string;
  statusLabel: string;
  summary: string;
  bullets: string[];
}

export const NEXT_ROADMAP: NextRoadmapItem[] = [
  {
    id: 'mcp-tools',
    title: 'MCP Connectors & On-Device Tools',
    statusLabel: 'Next',
    summary:
      'Connect remote tools and safe offline utilities behind explicit user confirmation.',
    bullets: [
      'Remote Streamable HTTP MCP servers with OAuth sign-in and semantic tool filtering.',
      'Confirmation sheet before any write or side-effect tool action runs.',
      'Offline on-device utilities for notes, imported file search, calculator, clipboard, and calendar read.',
    ],
  },
  {
    id: 'hardening-store',
    title: 'Hardening & Google Play Release',
    statusLabel: 'Next',
    summary:
      'Broad physical device testing and polish ahead of public store distribution.',
    bullets: [
      'Multi-device thermal, battery drain, and low-memory recovery testing across 4 GB to 12 GB+ phones.',
      'Crash-free session hardening across airplane-mode switches and interrupted downloads.',
      'Play Store listing assets, signed release bundles, and rollout checks.',
    ],
  },
];
