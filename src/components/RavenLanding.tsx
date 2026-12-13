'use client';

import React, { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  Clock,
  Cpu,
  Download,
  HardDrive,
  Layers,
  Lock,
  Rotate3d,
  Rocket,
  Shield,
  Smartphone,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  APK_METADATA,
  COMING_SOON_MILESTONES,
  CURATED_MODELS,
  RAM_TIERS,
  SHIPPED_MILESTONES,
} from '@/data/ravenData';
import { DeviceShowcase3D } from './DeviceShowcase3D';
import { RavenCrestMark } from './RavenCrestMark';
import { RavenScene3D } from './RavenScene3D';
import { TiltCard3D } from './TiltCard3D';

export function RavenLanding() {
  const [selectedRamIndex, setSelectedRamIndex] = useState<number>(2); // Default 8 GB
  const [downloadTriggered, setDownloadTriggered] = useState(false);

  const activeTier = RAM_TIERS[selectedRamIndex] ?? RAM_TIERS[2]!;

  const handleDownloadClick = () => {
    setDownloadTriggered(true);
    setTimeout(() => setDownloadTriggered(false), 3500);
  };

  const modelFitsSelectedTier = (tierLabel: string) => {
    if (selectedRamIndex === 0) return tierLabel === '4 GB RAM+';
    if (selectedRamIndex === 1) return tierLabel === '4 GB RAM+' || tierLabel === '6 GB RAM+';
    if (selectedRamIndex === 2)
      return tierLabel === '4 GB RAM+' || tierLabel === '6 GB RAM+' || tierLabel === '8 GB RAM+';
    return true;
  };

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#f4f4f6] raven-grid-bg overflow-x-hidden">
      {/* Sticky Liquid-Glass Topbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070a]/80 backdrop-blur-2xl">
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
                  v1 • M3
                </span>
              </div>
              <p className="whitespace-nowrap text-[11px] text-[#a1a1aa]">Made by Pranay</p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm text-[#a1a1aa] whitespace-nowrap">
            <a href="#features-m3" className="hover:text-white transition-colors">
              Features (M0–M3)
            </a>
            <a href="#catalog" className="hover:text-white transition-colors">
              Device Fit & Catalog
            </a>
            <a href="#coming-soon" className="hover:text-white transition-colors">
              Coming Soon
            </a>
            <a href="#download-apk" className="hover:text-white transition-colors">
              APK Vault
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={APK_METADATA.downloadPath}
              download={APK_METADATA.filename}
              onClick={handleDownloadClick}
              className="crimson-btn inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download APK</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO SECTION WITH 3D WEBGL SCULPTURE */}
        <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28">
          {/* 3D Perspective Floor Grid */}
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
                    M0–M3 MVP Live • Android arm64 • Made by Pranay
                  </span>
                </div>

                <div className="space-y-4">
                  <h1 className="font-[family-name:var(--font-space)] text-4xl font-bold tracking-tight text-white sm:text-6xl leading-[1.04]">
                    LM Studio for{' '}
                    <span className="bg-gradient-to-r from-[#ff3b53] via-[#d42a3a] to-[#f2848f] bg-clip-text text-transparent">
                      Android.
                    </span>
                    <br />
                    Pocket LLM, Offline First.
                  </h1>
                  <p className="max-w-xl text-base sm:text-lg text-[#a1a1aa] leading-relaxed">
                    Pick your use case, let Raven silently profile your phone&apos;s RAM &amp;
                    silicon, download a verified GGUF model in one tap, benchmark it in 20 seconds,
                    and chat completely offline with <code className="text-[#f2848f]">llama.cpp</code>.
                  </p>
                </div>

                {/* Primary Download & Quick Actions */}
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={APK_METADATA.downloadPath}
                    download={APK_METADATA.filename}
                    onClick={handleDownloadClick}
                    className="crimson-btn inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold text-white"
                  >
                    <ArrowDownToLine className="h-5 w-5" />
                    <span>Download {APK_METADATA.filename}</span>
                    <span className="rounded-full bg-black/30 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs text-white/90">
                      {APK_METADATA.sizeLabel}
                    </span>
                  </a>

                  <a
                    href="#features-m3"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111115]/90 px-5 py-3.5 text-sm font-medium text-[#f4f4f6] hover:border-[#b81d2c]/60 hover:bg-[#17171d] transition-all"
                  >
                    <span>Explore M0–M3</span>
                    <ArrowRight className="h-4 w-4 text-[#e66874]" />
                  </a>
                </div>

                {downloadTriggered && (
                  <div className="inline-flex items-center gap-2 rounded-xl border border-[#b81d2c]/50 bg-[#2a1216]/90 px-4 py-2 text-xs text-[#f2848f]">
                    <Check className="h-4 w-4 text-[#ff2e47]" />
                    <span>
                      Downloading <strong>raven_v1.apk</strong> ({APK_METADATA.sizeLabel}) — check
                      your browser downloads.
                    </span>
                  </div>
                )}

                {/* Hardware & Creator Metadata Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {[
                    { label: 'Engine', value: 'llama.rn 0.13' },
                    { label: 'Architecture', value: 'arm64-v8a' },
                    { label: 'Login Gate', value: 'Zero (Guest-First)' },
                    { label: 'Creator', value: 'Pranay' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-[#0e0e13]/85 px-3.5 py-3 backdrop-blur-md"
                    >
                      <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#71717a]">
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
                  {/* Ambient Crimson Halo */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 rounded-full blur-3xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(184, 29, 44, 0.34) 0%, rgba(184, 29, 44, 0.08) 45%, transparent 72%)',
                    }}
                  />
                  <RavenScene3D className="h-[370px] w-full sm:h-[460px]" />
                  <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111115]/90 px-3.5 py-1.5 text-[11px] text-[#a1a1aa]">
                    <Rotate3d className="h-3.5 w-3.5 text-[#ff2e47]" />
                    <span>Interactive 3D Obsidian Crest — move pointer or drag to spin</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE 3D DEVICE PREVIEW SECTION */}
        <section className="relative border-y border-white/10 bg-[#08080b]/90 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-5">
                <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#e66874]">
                  INSIDE RAVEN V1 (M0 → M3)
                </span>
                <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Built Around Real Android Constraints.
                </h2>
                <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
                  Phones kill heavy processes aggressively, and small 1B–3B models run at
                  single-digit to low-teens tokens/sec on CPU. Instead of guessing specs or hiding
                  latency behind vague sliders, Raven scans your real device, calculates a safe
                  memory ceiling, and runs a 20-second benchmark right after model install.
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    {
                      icon: Cpu,
                      title: 'Silent Hardware Telemetry',
                      desc: 'Reads Build.SOC_MODEL, ActivityManager.MemoryInfo, free storage, ABI, and thermal state automatically.',
                    },
                    {
                      icon: Shield,
                      title: 'Strict Cryptographic Integrity',
                      desc: 'Downloads stream into .gguf.part with Range resume and verify streamed SHA-256 before promotion.',
                    },
                    {
                      icon: Zap,
                      title: 'Honest Speed Calibration',
                      desc: 'Under 3 tok/s triggers a smaller-model suggestion; spare RAM headroom unlocks the next tier up.',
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

        {/* M0 TO M3 FEATURES SECTION */}
        <section id="features-m3" className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl space-y-3">
                <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#e66874]">
                  SHIPPED IN RAVEN_V1.APK // MVP CUT LINE
                </span>
                <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Every Milestone Through M3, Live Today.
                </h2>
                <p className="text-sm sm:text-base text-[#a1a1aa]">
                  From frozen TypeScript package contracts in M0 to full silent device profiling and
                  20-second benchmarking in M3—everything in the MVP cut line is packed into{' '}
                  <code className="text-[#f2848f]">raven_v1.apk</code>.
                </p>
              </div>

              {/* Milestone Progress Bar */}
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#111115] px-4 py-3">
                {(['M0', 'M1', 'M2', 'M3'] as const).map((m) => (
                  <div
                    key={m}
                    className="flex items-center gap-1.5 rounded-lg bg-[#2a1216] border border-[#b81d2c]/50 px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#f2848f]"
                  >
                    <Check className="h-3 w-3 text-[#ff2e47]" />
                    {m}
                  </div>
                ))}
                <span className="px-1 text-[#71717a]">→</span>
                <div className="rounded-lg border border-white/10 bg-[#17171d] px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[#a1a1aa]">
                  M4–M8 Soon
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {SHIPPED_MILESTONES.map((ms) => (
                <TiltCard3D
                  key={ms.id}
                  className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#131319] to-[#0c0c10] p-6 sm:p-7 shadow-2xl"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="rounded-full border border-[#b81d2c]/50 bg-[#2a1216] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#f2848f]">
                          {ms.code}
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#71717a]">
                          Agents: {ms.agents}
                        </span>
                      </div>

                      <h3 className="font-[family-name:var(--font-space)] text-2xl font-bold text-white">
                        {ms.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#a1a1aa] leading-relaxed">{ms.tagline}</p>

                      <ul className="mt-5 space-y-2.5">
                        {ms.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#d4d4d8]">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e11d38]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 border-t border-white/8 pt-4">
                      {ms.techSpecs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-white/10 bg-[#17171d] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#a1a1aa]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE RAM TIERS & CURATED MODEL CATALOG */}
        <section id="catalog" className="border-t border-white/10 bg-[#08080b]/90 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3 mb-12">
              <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#e66874]">
                M2 + M3 INTELLIGENCE // DEVICE-AWARE CATALOG
              </span>
              <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Interactive RAM Budget &amp; Curated GGUF Manifest.
              </h2>
              <p className="text-sm sm:text-base text-[#a1a1aa]">
                Raven never crawls unvetted repos at runtime. Every entry below is pinned to a
                verified Hugging Face commit hash and filtered by the conservative memory formula:{' '}
                <code className="rounded bg-[#17171d] px-2 py-0.5 font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                  budget = min(0.45 × totalRAM, 0.80 × availRAM)
                </code>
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
                  Active Tier: {activeTier.totalRam}
                </div>
                <div className="mt-1 text-base font-semibold text-white">
                  {activeTier.modelFit} • Default Context: {activeTier.defaultCtx}
                </div>
                <p className="mt-0.5 text-xs text-[#a1a1aa]">{activeTier.formulaNote}</p>
              </div>
              <div className="font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                Highlight = Recommended Fit
              </div>
            </div>

            {/* 8 Curated Models Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CURATED_MODELS.map((model) => {
                const fits = modelFitsSelectedTier(model.tier);
                return (
                  <TiltCard3D
                    key={model.id}
                    maxTilt={6}
                    className={`rounded-2xl border p-5 transition-colors ${
                      fits
                        ? 'border-[#b81d2c]/60 bg-[#141116]'
                        : 'border-white/10 bg-[#0d0d11] opacity-55'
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
                                : 'bg-white/5 text-[#71717a]'
                            }`}
                          >
                            {fits ? 'FITS TIER' : model.tier}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold text-white">{model.name}</h3>
                        <div className="mt-2 flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-[#a1a1aa]">
                          <span>{model.size}</span>
                          <span>•</span>
                          <span>{model.quant}</span>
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
                        <div className="font-[family-name:var(--font-mono)] text-[10px] text-[#71717a]">
                          License: {model.license}
                        </div>
                      </div>
                    </div>
                  </TiltCard3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* DEDICATED APK DOWNLOAD VAULT */}
        <section id="download-apk" className="py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <TiltCard3D
              maxTilt={4}
              className="rounded-[32px] border border-[#b81d2c]/55 bg-gradient-to-br from-[#1b0c10] via-[#111116] to-[#0a0a0d] p-7 sm:p-12 shadow-[0_32px_90px_-20px_rgba(184,29,44,0.45)]"
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#b81d2c]/60 bg-[#2a1216] px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                    <Smartphone className="h-3.5 w-3.5 text-[#ff2e47]" />
                    <span>RELEASE BUILD // {APK_METADATA.milestoneTag}</span>
                  </div>

                  <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold text-white sm:text-4xl">
                    Download Raven v1 for Android
                  </h2>
                  <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
                    Direct release APK built from the native Android Gradle pipeline (
                    <code className="text-[#f2848f]">{APK_METADATA.packageId}</code>). Zero
                    tracking, guest-first offline launch, and full M0–M3 features included.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <a
                      href={APK_METADATA.downloadPath}
                      download={APK_METADATA.filename}
                      onClick={handleDownloadClick}
                      className="crimson-btn inline-flex items-center gap-3 rounded-full px-7 py-4 text-base font-semibold text-white"
                    >
                      <ArrowDownToLine className="h-5 w-5" />
                      <span>Download {APK_METADATA.filename}</span>
                      <span className="rounded-full bg-black/35 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs">
                        {APK_METADATA.sizeLabel}
                      </span>
                    </a>
                  </div>
                </div>

                {/* Spec Sheet & Quick Install Steps */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-[#0b0b0f]/90 p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2.5">
                      <span className="text-[#71717a] font-[family-name:var(--font-mono)]">
                        ARTIFACT DETAILS
                      </span>
                      <span className="text-[#f2848f] font-[family-name:var(--font-mono)]">
                        VERIFIED RELEASE
                      </span>
                    </div>
                    {[
                      ['Package ID', APK_METADATA.packageId],
                      ['Author', `Made by ${APK_METADATA.author}`],
                      ['Target ABI', APK_METADATA.abi],
                      ['Minimum OS', APK_METADATA.minAndroid],
                      ['Binary Size', `${APK_METADATA.sizeLabel} (${APK_METADATA.sizeBytes.toLocaleString('en-US')} B)`],
                      ['License', APK_METADATA.license],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between text-xs">
                        <span className="text-[#a1a1aa]">{k}</span>
                        <span className="font-[family-name:var(--font-mono)] text-white">{v}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0b0b0f]/90 p-5 space-y-2.5">
                    <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#e66874]">
                      Quick Sideload Guide
                    </div>
                    <ol className="space-y-1.5 text-xs text-[#d4d4d8] list-decimal list-inside">
                      <li>Download <code className="text-[#f2848f]">raven_v1.apk</code> on your Android phone.</li>
                      <li>Allow &ldquo;Install unknown apps&rdquo; for your browser / file manager.</li>
                      <li>Open Raven as a Guest, pick up to 3 goals, and tap your Best Fit model.</li>
                    </ol>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </section>

        {/* MORE FEATURES COMING SOON (M4 - M8) */}
        <section id="coming-soon" className="border-t border-white/10 bg-[#07070a] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#b81d2c]/45 bg-[#2a1216] px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-[#f2848f]">
                  <Rocket className="h-3.5 w-3.5 text-[#ff2e47]" />
                  <span>MORE FEATURES COMING SOON // M4 → M8</span>
                </div>
                <h2 className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  The Differentiators on Deck.
                </h2>
                <p className="text-sm sm:text-base text-[#a1a1aa]">
                  With the M0–M3 MVP live, development moves into Raven&apos;s signature intelligence
                  layers: infinite-feel context memory, local RAG &amp; vision, optional hybrid
                  cloud escalation, and Streamable HTTP MCP tools.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {COMING_SOON_MILESTONES.map((item) => (
                <TiltCard3D
                  key={item.id}
                  maxTilt={7}
                  className="rounded-3xl border border-white/10 bg-[#101015] p-6"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#e66874]">
                          {item.code}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#17171d] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#a1a1aa]">
                          <Clock className="h-3 w-3 text-[#ff2e47]" />
                          {item.eta}
                        </span>
                      </div>

                      <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
                        {item.summary}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {item.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-xs text-[#d4d4d8] leading-relaxed"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b81d2c]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center gap-2 border-t border-white/8 pt-3 font-[family-name:var(--font-mono)] text-[11px] text-[#71717a]">
                      {item.id === 'M4' && <Layers className="h-3.5 w-3.5 text-[#e66874]" />}
                      {item.id === 'M5' && <HardDrive className="h-3.5 w-3.5 text-[#e66874]" />}
                      {item.id === 'M6' && <Lock className="h-3.5 w-3.5 text-[#e66874]" />}
                      {item.id === 'M7' && <Terminal className="h-3.5 w-3.5 text-[#e66874]" />}
                      {item.id === 'M8' && <Shield className="h-3.5 w-3.5 text-[#e66874]" />}
                      <span>Queued on Raven Roadmap</span>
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
                Raven — Pocket LLM for Android
              </div>
              <p className="text-xs text-[#a1a1aa]">
                Made by <span className="font-semibold text-[#f2848f]">Pranay</span> •{' '}
                <code className="text-[#71717a]">com.pranay.raven</code> • MIT License
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#a1a1aa]">
            <a href="#features-m3" className="hover:text-white transition">
              M0–M3 Features
            </a>
            <a href="#catalog" className="hover:text-white transition">
              Curated Models
            </a>
            <a href="#coming-soon" className="hover:text-white transition">
              Coming Soon
            </a>
            <a
              href={APK_METADATA.downloadPath}
              download={APK_METADATA.filename}
              className="font-semibold text-[#f2848f] hover:text-white transition"
            >
              Download raven_v1.apk
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
