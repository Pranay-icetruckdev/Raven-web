'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import {
  Activity,
  ArrowDownToLine,
  ArrowRight,
  Brain,
  Check,
  Clock,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  Gauge,
  HardDrive,
  KeyRound,
  Lock,
  Rotate3d,
  Shield,
  Smartphone,
  Terminal,
  UserCheck,
} from 'lucide-react';
import {
  CHANGELOG_V1_TO_V3,
  CURATED_MODELS,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
  LATEST_RELEASE,
  NEXT_ROADMAP,
  PREVIOUS_RELEASES,
  RAM_TIERS,
  REAL_DEVICE_BENCHMARKS,
  SHIPPED_FEATURES,
} from '@/data/ravenData';
import { DeviceShowcase3D } from './DeviceShowcase3D';
import { RavenCrestMark } from './RavenCrestMark';
import { TiltCard3D } from './TiltCard3D';

const RavenScene3D = dynamic(
  () => import('./RavenScene3D').then((m) => m.RavenScene3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full items-center justify-center sm:h-[440px]">
        <RavenCrestMark size={132} className="opacity-85" />
      </div>
    ),
  }
);

const RUNTIME_OVERHEAD_BYTES = 380 * 1024 * 1024;

export function RavenLanding() {
  const [selectedRamIndex, setSelectedRamIndex] = useState<number>(2); // Default 8 GB
  const [copiedSha, setCopiedSha] = useState(false);

  const activeTier = RAM_TIERS[selectedRamIndex] ?? RAM_TIERS[2]!;
  // Recommender formula: min(0.45 * totalRam, 0.80 * availRam); assume ~58% availRam baseline
  const tierBudgetBytes = Math.min(
    0.45 * activeTier.totalRamBytes,
    0.8 * (activeTier.totalRamBytes * 0.58)
  );

  const modelFitsSelectedTier = (model: (typeof CURATED_MODELS)[number]) => {
    const ctx = Math.min(activeTier.defaultCtxNum, model.trainedCtx);
    const estMem =
      model.sizeBytes +
      ctx * model.kvBytesPerToken +
      RUNTIME_OVERHEAD_BYTES +
      (model.mmprojBytes ?? 0);
    return estMem <= tierBudgetBytes;
  };

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(LATEST_RELEASE.sha256);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2200);
    } catch {
      // Clipboard may be blocked in non-HTTPS contexts
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#f4f4f6] raven-grid-bg overflow-x-hidden">
      {/* Sticky Liquid-Glass Topbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070a]/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#111116] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#b81d2c]/60">
              <RavenCrestMark size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-[family-name:var(--font-space)] text-lg font-bold tracking-tight text-white">
                  RAVEN
                </span>
                <span className="whitespace-nowrap rounded-full border border-[#b81d2c]/50 bg-[#2a1216] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-[#f2848f]">
                  {LATEST_RELEASE.version}
                </span>
              </div>
              <p className="whitespace-nowrap text-[11px] text-[#a1a1aa]">Made by Pranay</p>
            </div>
          </a>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm text-[#a1a1aa] whitespace-nowrap"
          >
            <a href="#features-m3" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#catalog" className="hover:text-white transition-colors">
              Models
            </a>
            <a href="#benchmarks" className="hover:text-white transition-colors">
              Speed
            </a>
            <a href="#coming-soon" className="hover:text-white transition-colors">
              Next
            </a>
            <a href="#download-apk" className="hover:text-white transition-colors">
              Download
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#111116] px-3.5 py-2 text-xs font-medium text-[#d4d4d8] hover:border-[#b81d2c]/60 hover:text-white transition"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={LATEST_RELEASE.downloadUrl}
              className="crimson-btn inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download v3 APK</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO SECTION WITH 3D WEBGL SCULPTURE */}
        <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-72 perspective-floor overflow-hidden"
          >
            <div className="perspective-floor-plane h-full w-full" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Hero Left Copy */}
              <div className="lg:col-span-6 space-y-7">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#b81d2c]/45 bg-[#1b0d11]/90 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#ff2e47] animate-pulse-crimson" />
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#f2848f]">
                    v3 • Android arm64
                  </span>
                </div>

                <div className="space-y-4">
                  <h1 className="font-[family-name:var(--font-space)] text-4xl font-bold tracking-tight text-white sm:text-6xl leading-[1.04]">
                    Offline AI that picks the{' '}
                    <span className="bg-gradient-to-r from-[#ff3b53] via-[#d42a3a] to-[#f2848f] bg-clip-text text-transparent">
                      right model
                    </span>{' '}
                    for your phone.
                  </h1>
                  <p className="max-w-xl text-base sm:text-lg text-[#b4b4bd] leading-relaxed">
                    Device-aware model picks, memory that lasts, chat with your files, and optional
                    cloud. Offline by default—cloud only when you choose it, with every reply
                    labelled <strong className="text-white font-medium">On device</strong> or{' '}
                    <strong className="text-white font-medium">Cloud (provider)</strong>.
                  </p>
                </div>

                {/* Primary Download & Secondary Links */}
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={LATEST_RELEASE.downloadUrl}
                    className="crimson-btn inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold text-white"
                  >
                    <ArrowDownToLine className="h-5 w-5" />
                    <span>Download {LATEST_RELEASE.filename}</span>
                    <span className="rounded-full bg-black/30 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs text-white/90">
                      {LATEST_RELEASE.sizeLabel}
                    </span>
                  </a>

                  <a
                    href="#features-m3"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111115]/90 px-5 py-3.5 text-sm font-medium text-[#f4f4f6] hover:border-[#b81d2c]/60 hover:bg-[#17171d] transition-all"
                  >
                    <span>Explore Features</span>
                    <ArrowRight className="h-4 w-4 text-[#e66874]" />
                  </a>

                  <a
                    href={LATEST_RELEASE.releaseNotesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#a1a1aa] hover:text-white transition"
                  >
                    <span>Release notes</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Accurate Architecture Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {[
                    { label: 'Default Mode', value: 'Offline first' },
                    { label: 'Account', value: 'Not needed offline' },
                    { label: 'Local Engine', value: 'llama.rn' },
                    { label: 'Creator', value: 'Pranay' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-[#0e0e13]/85 px-3.5 py-3 backdrop-blur-md"
                    >
                      <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#9ca3af]">
                        {stat.label}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-white">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Right: 3D WebGL Raven Sculpture */}
              <div className="lg:col-span-6 relative">
                <div className="relative mx-auto flex max-w-[540px] flex-col items-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 rounded-full blur-3xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(184, 29, 44, 0.34) 0%, rgba(184, 29, 44, 0.08) 45%, transparent 72%)',
                    }}
                  />
                  <RavenScene3D className="h-[340px] w-full sm:h-[440px]" />
                  <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111115]/90 px-3.5 py-1.5 text-[11px] text-[#b4b4bd]">
                    <Rotate3d className="h-3.5 w-3.5 text-[#ff2e47]" />
                    <span>Interactive 3D Obsidian Crest — move pointer or drag to spin</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* V3 DEVICE CAPTURE PLACEHOLDER + CORE DESIGN */}
        <section className="relative border-y border-white/10 bg-[#08080b]/90 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-5">
                <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#e66874]">
                  BUILT FOR REAL ANDROID PHONES
                </span>
                <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Honest Speed, Real Memory Limits.
                </h2>
                <p className="text-sm sm:text-base text-[#b4b4bd] leading-relaxed">
                  Android kills memory-hungry apps aggressively, and 1B–3B quantized models run at
                  single-digit to low-teens tokens/sec on phone CPUs. Raven checks available RAM
                  before loading weights, runs a 20-second benchmark after install, and builds
                  persistent memory around small context windows.
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    {
                      icon: Cpu,
                      title: 'Silent Hardware Scan',
                      desc: 'Reads RAM, free storage, ABI, Android API level, Vulkan support, and SoC model automatically.',
                    },
                    {
                      icon: Shield,
                      title: 'Verified GGUF Downloads',
                      desc: 'Downloads stream into .gguf.part with Range resume and streamed SHA-256 verification.',
                    },
                    {
                      icon: Gauge,
                      title: '20-Second Calibration Loop',
                      desc: 'Measures real prompt and decode speed on your phone; warns under 3 tok/s and adjusts fit.',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-white/8 bg-[#111115]/80 p-3.5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#b81d2c]/40 bg-[#2a1216] text-[#ff2e47]">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                        <p className="mt-0.5 text-xs text-[#a1a1aa] leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 flex justify-center">
                <DeviceShowcase3D />
              </div>
            </div>
          </div>
        </section>

        {/* SHIPPED FEATURES SECTION (FOUNDATIONS + CONTEXT + FILES + HYBRID CLOUD + THINK MODE) */}
        <section id="features-m3" className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3 mb-14">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#e66874]">
                SHIPPED IN RAVEN V3
              </span>
              <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Everything You Need on Device, Plus Cloud When You Opt In.
              </h2>
              <p className="text-sm sm:text-base text-[#b4b4bd]">
                From smart model selection and persistent local memory to document chat, on-device
                OCR, and optional BYOK cloud models—every feature below is live in{' '}
                <code className="text-[#f2848f]">{LATEST_RELEASE.filename}</code>.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {SHIPPED_FEATURES.map((feat) => (
                <TiltCard3D
                  key={feat.id}
                  className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#131319] to-[#0c0c10] p-6 sm:p-7 shadow-2xl"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="mb-4">
                        <span className="rounded-full border border-[#b81d2c]/50 bg-[#2a1216] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#f2848f]">
                          {feat.eyebrow}
                        </span>
                      </div>

                      <h3 className="font-[family-name:var(--font-space)] text-2xl font-bold text-white">
                        {feat.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#b4b4bd] leading-relaxed">{feat.summary}</p>

                      <ul className="mt-5 space-y-2.5">
                        {feat.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#d4d4d8]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e11d38]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 border-t border-white/8 pt-4">
                      {feat.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-[#17171d] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#b4b4bd]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>

            {/* Shipped Think Mode Card */}
            <div className="mt-8 rounded-3xl border border-[#b81d2c]/45 bg-[#120d11] p-6 sm:p-7">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4 max-w-3xl">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#b81d2c]/50 bg-[#2a1216] text-[#ff2e47]">
                    <Brain className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-[family-name:var(--font-space)] text-lg font-bold text-white">
                        Think Mode (Step-by-Step Reasoning)
                      </h3>
                      <span className="rounded-full border border-[#b81d2c]/50 bg-[#2a1216] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#f2848f]">
                        SHIPPED IN V3
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#b4b4bd] leading-relaxed">
                      Toggle <strong className="text-white">Think: On / Off</strong> right in the
                      chat composer to separate <code className="text-[#f2848f]">&lt;think&gt;</code>{' '}
                      / <code className="text-[#f2848f]">&lt;thought&gt;</code> reasoning streams
                      into a collapsible panel with elapsed think time.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0a0a0d] p-3.5 text-xs text-[#a1a1aa] md:max-w-sm">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#f2848f]">
                    Known Limits
                  </span>
                  <p className="mt-1 leading-relaxed">
                    Allocates up to 40% of your max output token budget to reasoning, delays the
                    first visible answer token, and smaller local models may produce brief or
                    untagged thoughts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRIVACY SECTION */}
        <section id="privacy" className="border-t border-white/10 bg-[#08080b]/95 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3 mb-12">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#e66874]">
                CLEAR DATA BOUNDARIES
              </span>
              <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Offline by Default. Cloud Only When You Choose It.
              </h2>
              <p className="text-sm sm:text-base text-[#b4b4bd]">
                Every reply in Raven is clearly labelled{' '}
                <strong className="text-white">On device</strong> or{' '}
                <strong className="text-white">Cloud (provider)</strong>. Nothing leaves your
                phone unless you explicitly switch a thread to a cloud model.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Database,
                  title: 'Stays on Your Device',
                  body: 'Chats, rolling summaries, pinned memory, indexed file chunks, benchmark results, and downloaded GGUF weights live locally in SQLite and internal app storage.',
                },
                {
                  icon: FileText,
                  title: 'Leaves Only in Cloud Mode',
                  body: 'When you switch to Gemini or Groq, only the assembled prompt (and attached images on vision models) goes directly to that provider. Gemini Free Tier prompts may be used by Google to improve products.',
                },
                {
                  icon: KeyRound,
                  title: 'BYOK Keys in Android Keystore',
                  body: 'Your Gemini and Groq API keys are stored encrypted on-device via expo-secure-store (Android Keystore) and sent only to the provider API you chose.',
                },
                {
                  icon: UserCheck,
                  title: 'No Account Required Offline',
                  body: 'Guest mode runs the entire offline core—onboarding, device scan, downloads, local chat, memory, and files—without creating an account.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-[#101015] p-5 space-y-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#b81d2c]/40 bg-[#2a1216] text-[#ff2e47]">
                    <card.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-white">{card.title}</h3>
                  <p className="text-xs text-[#a1a1aa] leading-relaxed">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE RAM TIERS & REAL 14-MODEL CATALOG */}
        <section id="catalog" className="border-t border-white/10 bg-[#060609] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3 mb-12">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#e66874]">
                CURATED MANIFEST // 14 TESTED MODELS
              </span>
              <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Interactive RAM Budget &amp; Curated GGUF Catalog.
              </h2>
              <p className="text-sm sm:text-base text-[#b4b4bd]">
                Raven filters its pinned catalog using{' '}
                <code className="rounded bg-[#17171d] px-2 py-0.5 font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                  budget = min(0.45 × totalRAM, 0.80 × availRAM)
                </code>{' '}
                and checks{' '}
                <code className="rounded bg-[#17171d] px-2 py-0.5 font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                  fileSize + nCtx × kvBytesPerToken + 380 MB + mmproj
                </code>
                . Select a RAM tier to preview fits.
              </p>
            </div>

            {/* Interactive RAM Tier Selector */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-8">
              {RAM_TIERS.map((tier, idx) => {
                const active = idx === selectedRamIndex;
                return (
                  <button
                    key={tier.totalRam}
                    type="button"
                    onClick={() => setSelectedRamIndex(idx)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-[#d42a3a] bg-gradient-to-br from-[#2a1216] to-[#131116] shadow-[0_12px_30px_-10px_rgba(184,29,44,0.55)]'
                        : 'border-white/10 bg-[#111115] hover:border-white/25'
                    }`}
                  >
                    <div className="font-[family-name:var(--font-space)] text-lg font-bold text-white">
                      {tier.totalRam}
                    </div>
                    <div className="mt-1 font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                      {tier.safeBudget}
                    </div>
                    <div className="mt-1 text-[11px] text-[#a1a1aa]">{tier.defaultCtx}</div>
                  </button>
                );
              })}
            </div>

            {/* Active Tier Summary Banner */}
            <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#b81d2c]/40 bg-[#140d10] p-5">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#e66874]">
                  Active Tier: {activeTier.totalRam} ({activeTier.safeBudget})
                </div>
                <div className="mt-1 text-base font-semibold text-white">
                  Default Context: {activeTier.defaultCtx}
                </div>
                <p className="mt-0.5 text-xs text-[#a1a1aa]">{activeTier.formulaNote}</p>
              </div>
              <div className="font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                {CURATED_MODELS.filter(modelFitsSelectedTier).length} of {CURATED_MODELS.length}{' '}
                models fit this tier
              </div>
            </div>

            {/* 14 Curated Models Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CURATED_MODELS.map((model) => {
                const fits = modelFitsSelectedTier(model);
                return (
                  <TiltCard3D
                    key={model.id}
                    maxTilt={5}
                    className={`rounded-2xl border p-5 transition-colors ${
                      fits
                        ? 'border-[#b81d2c]/60 bg-[#141116]'
                        : 'border-white/10 bg-[#0d0d11] opacity-60'
                    }`}
                  >
                    <div className="flex h-full flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#e66874]">
                            {model.family} • {model.params}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] ${
                              fits
                                ? 'bg-[#2a1216] text-[#f2848f] border border-[#b81d2c]/50'
                                : 'bg-white/5 text-[#a1a1aa]'
                            }`}
                          >
                            {fits ? 'FITS TIER' : `${model.minRamTier.toUpperCase()}+`}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold text-white">{model.name}</h3>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-[#a1a1aa]">
                          <span>{model.size}</span>
                          <span>•</span>
                          <span>{model.quant}</span>
                          {model.mmprojSize && (
                            <span className="text-[#f2848f]">{model.mmprojSize}</span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1.5">
                          {model.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/10 bg-[#17171d] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#d4d4d8]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#9ca3af]">
                            {model.license}
                          </span>
                          {model.isNonCommercial && (
                            <span className="rounded-full border border-amber-500/45 bg-amber-500/15 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] font-medium text-amber-300">
                              Non-commercial licence
                            </span>
                          )}
                          {!model.isNonCommercial && model.requiresAcceptance && (
                            <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] text-[#d4d4d8]">
                              Accept licence
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* REAL-DEVICE RESULTS SECTION */}
        <section id="benchmarks" className="border-t border-white/10 bg-[#09090d] py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3 mb-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#b81d2c]/45 bg-[#2a1216] px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                <Activity className="h-3.5 w-3.5 text-[#ff2e47]" />
                <span>REAL-DEVICE RESULTS</span>
              </div>
              <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Measured Speed on Real Android Hardware
              </h2>
              <p className="text-sm text-[#b4b4bd]">
                <strong className="text-white">How we measured:</strong> Using Raven&apos;s
                built-in 20-second on-device benchmark on CPU after loading the GGUF model.
                Configurations not yet run on physical hardware are marked{' '}
                <span className="text-[#f2848f]">Not yet measured</span>.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#101015]">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-[#14141b] font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#a1a1aa]">
                    <th className="px-5 py-3.5">Phone Class</th>
                    <th className="px-5 py-3.5">RAM</th>
                    <th className="px-5 py-3.5">Model</th>
                    <th className="px-5 py-3.5">Speed (tok/s)</th>
                    <th className="px-5 py-3.5">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8">
                  {REAL_DEVICE_BENCHMARKS.map((row, idx) => (
                    <tr key={`${row.model}_${idx}`} className="hover:bg-white/[0.02] transition">
                      <td className="px-5 py-4 font-medium text-white">{row.phoneClass}</td>
                      <td className="px-5 py-4 font-[family-name:var(--font-mono)] text-xs text-[#d4d4d8]">
                        {row.ram}
                      </td>
                      <td className="px-5 py-4 text-[#d4d4d8]">{row.model}</td>
                      <td className="px-5 py-4 font-[family-name:var(--font-mono)] text-xs">
                        {row.measured ? (
                          <span className="rounded-full border border-[#b81d2c]/50 bg-[#2a1216] px-2.5 py-1 font-semibold text-[#f2848f]">
                            {row.tokensPerSec}
                          </span>
                        ) : (
                          <span className="text-[#9ca3af]">{row.tokensPerSec}</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-xs text-[#a1a1aa]">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* DEDICATED APK DOWNLOAD VAULT */}
        <section id="download-apk" className="border-t border-white/10 py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <TiltCard3D
              maxTilt={3}
              className="rounded-[32px] border border-[#b81d2c]/55 bg-gradient-to-br from-[#1b0c10] via-[#111116] to-[#0a0a0d] p-7 sm:p-12 shadow-[0_32px_90px_-20px_rgba(184,29,44,0.45)]"
            >
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#b81d2c]/60 bg-[#2a1216] px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                    <Smartphone className="h-3.5 w-3.5 text-[#ff2e47]" />
                    <span>RELEASE {LATEST_RELEASE.version} // ANDROID APK</span>
                  </div>

                  <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold text-white sm:text-4xl">
                    Download Raven {LATEST_RELEASE.version} for Android
                  </h2>
                  <p className="text-sm sm:text-base text-[#b4b4bd] leading-relaxed">
                    Signed release build from the native Android Gradle pipeline (
                    <code className="text-[#f2848f]">{LATEST_RELEASE.packageId}</code>). Offline by
                    default—no account needed to start chatting locally.
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-1">
                    <a
                      href={LATEST_RELEASE.downloadUrl}
                      className="crimson-btn inline-flex items-center gap-3 rounded-full px-7 py-4 text-base font-semibold text-white"
                    >
                      <ArrowDownToLine className="h-5 w-5" />
                      <span>Download {LATEST_RELEASE.filename}</span>
                      <span className="rounded-full bg-black/35 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs">
                        {LATEST_RELEASE.sizeLabel}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySha}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#14141a] px-4 py-3.5 font-[family-name:var(--font-mono)] text-xs text-[#d4d4d8] hover:border-[#b81d2c]/60 hover:text-white transition"
                    >
                      {copiedSha ? (
                        <>
                          <Check className="h-4 w-4 text-[#ff2e47]" />
                          <span>SHA-256 Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#a1a1aa]" />
                          <span>Copy SHA-256</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Published SHA-256 & One-Line Verification */}
                  <div className="space-y-2 rounded-2xl border border-white/10 bg-[#09090c]/90 p-4 font-[family-name:var(--font-mono)] text-[11px] text-[#b4b4bd]">
                    <div className="break-all">
                      <span className="text-[#9ca3af] select-none">SHA-256: </span>
                      <span className="text-white">{LATEST_RELEASE.sha256}</span>
                    </div>
                    <div className="border-t border-white/10 pt-2 text-[10.5px] text-[#a1a1aa] break-all">
                      <span className="text-[#f2848f]">Verify: </span>
                      <code>sha256sum raven_v3.apk</code>
                      <span className="mx-1.5 text-[#71717a]">|</span>
                      <code>certutil -hashfile raven_v3.apk SHA256</code>
                    </div>
                  </div>

                  {/* Short Changelog v1 -> v3 */}
                  <div className="rounded-2xl border border-white/10 bg-[#0b0b0f]/90 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#e66874]">
                        What Changed (v1 → v3)
                      </span>
                      <div className="flex items-center gap-3 text-xs">
                        <a
                          href={GITHUB_REPO_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#d4d4d8] hover:text-white"
                        >
                          <span>GitHub Source</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href={LATEST_RELEASE.releaseNotesUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#f2848f] hover:text-white"
                        >
                          <span>Release Notes</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                    <ul className="space-y-2 text-xs text-[#d4d4d8]">
                      {CHANGELOG_V1_TO_V3.map((entry) => (
                        <li key={entry} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e11d38]" />
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column: Spec Sheet + Previous Versions */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-[#0b0b0f]/90 p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2.5">
                      <span className="text-[#9ca3af] font-[family-name:var(--font-mono)]">
                        ARTIFACT DETAILS
                      </span>
                      <span className="text-[#f2848f] font-[family-name:var(--font-mono)]">
                        {LATEST_RELEASE.version}
                      </span>
                    </div>
                    {[
                      ['Package ID', LATEST_RELEASE.packageId],
                      ['Author', `Made by ${LATEST_RELEASE.author}`],
                      ['Target ABI', LATEST_RELEASE.abi],
                      ['Minimum OS', LATEST_RELEASE.minAndroid],
                      [
                        'Binary Size',
                        `${LATEST_RELEASE.sizeLabel} (${LATEST_RELEASE.sizeBytes.toLocaleString(
                          'en-US'
                        )} B)`,
                      ],
                      ['License', LATEST_RELEASE.license],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#a1a1aa]">{k}</span>
                        <span className="font-[family-name:var(--font-mono)] text-right text-white">
                          {v}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Previous Versions */}
                  <div className="rounded-2xl border border-white/10 bg-[#0b0b0f]/90 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#e66874]">
                        Previous Versions
                      </span>
                      <a
                        href={GITHUB_RELEASES_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-[family-name:var(--font-mono)] text-[10px] text-[#a1a1aa] hover:text-white"
                      >
                        All releases ↗
                      </a>
                    </div>
                    <div className="space-y-2.5">
                      {PREVIOUS_RELEASES.map((rel) => (
                        <div
                          key={rel.version}
                          className="rounded-xl border border-white/8 bg-[#121218] p-3 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className="font-semibold text-white">{rel.version}</span>
                              <span className="ml-2 font-[family-name:var(--font-mono)] text-[11px] text-[#a1a1aa]">
                                {rel.filename} • {rel.sizeLabel}
                              </span>
                            </div>
                            <a
                              href={rel.downloadUrl}
                              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] text-white hover:border-[#b81d2c]/60"
                            >
                              <Download className="h-3 w-3" />
                              APK
                            </a>
                          </div>
                          <div className="mt-1.5 font-[family-name:var(--font-mono)] text-[9.5px] text-[#9ca3af] break-all">
                            SHA-256: {rel.sha256}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </section>

        {/* NEXT ROADMAP SECTION */}
        <section id="coming-soon" className="border-t border-white/10 bg-[#07070a] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3 mb-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#b81d2c]/45 bg-[#2a1216] px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                <Clock className="h-3.5 w-3.5 text-[#ff2e47]" />
                <span>NEXT ON THE ROADMAP</span>
              </div>
              <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                What&apos;s Coming Next
              </h2>
              <p className="text-sm sm:text-base text-[#b4b4bd]">
                With local chat, memory, document RAG, image OCR, and BYOK cloud shipped in v3, the
                next two updates focus on tools and store-ready hardware polish.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {NEXT_ROADMAP.map((item) => (
                <TiltCard3D
                  key={item.id}
                  maxTilt={6}
                  className="rounded-3xl border border-white/10 bg-[#101015] p-6 sm:p-7"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b81d2c]/50 bg-[#2a1216] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#f2848f]">
                          {item.id === 'mcp-tools' ? (
                            <Terminal className="h-3.5 w-3.5" />
                          ) : (
                            <HardDrive className="h-3.5 w-3.5" />
                          )}
                          {item.statusLabel}
                        </span>
                      </div>

                      <h3 className="font-[family-name:var(--font-space)] text-2xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#b4b4bd] leading-relaxed">{item.summary}</p>

                      <ul className="mt-4 space-y-2.5">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#d4d4d8] leading-relaxed"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b81d2c]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center gap-2 border-t border-white/8 pt-3 font-[family-name:var(--font-mono)] text-[11px] text-[#9ca3af]">
                      <Lock className="h-3.5 w-3.5 text-[#e66874]" />
                      <span>Scheduled after v3</span>
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#050507] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5">
            <RavenCrestMark size={30} />
            <div>
              <div className="font-[family-name:var(--font-space)] text-sm font-bold text-white">
                Raven {LATEST_RELEASE.version} — Offline AI for Android
              </div>
              <p className="text-xs text-[#a1a1aa]">
                Made by <span className="font-semibold text-[#f2848f]">Pranay</span> •{' '}
                <code className="text-[#9ca3af]">{LATEST_RELEASE.packageId}</code> • MIT License
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#a1a1aa]">
            <a href="#features-m3" className="hover:text-white transition">
              Features
            </a>
            <a href="#privacy" className="hover:text-white transition">
              Privacy
            </a>
            <a href="#catalog" className="hover:text-white transition">
              Models
            </a>
            <a href="#benchmarks" className="hover:text-white transition">
              Speed
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              GitHub
            </a>
            <a
              href={LATEST_RELEASE.downloadUrl}
              className="font-semibold text-[#f2848f] hover:text-white transition"
            >
              Download {LATEST_RELEASE.filename}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
