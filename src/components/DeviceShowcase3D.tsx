'use client';

import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Download,
  Gauge,
  MessageSquare,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { RavenCrestMark } from './RavenCrestMark';

type ScreenTab = 'onboarding' | 'fit' | 'download' | 'chat';

const TABS: Array<{ id: ScreenTab; label: string; badge: string }> = [
  { id: 'onboarding', label: 'M3 Goals', badge: 'M3' },
  { id: 'fit', label: 'M3 Scan & Bench', badge: 'M3' },
  { id: 'download', label: 'M2 Download', badge: 'M2' },
  { id: 'chat', label: 'M1 Local Chat', badge: 'M1' },
];

export function DeviceShowcase3D() {
  const [activeTab, setActiveTab] = useState<ScreenTab>('chat');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([
    'Coding',
    'Study',
    'Chatting',
  ]);
  const [prefersSpeed, setPrefersSpeed] = useState(true);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 6, ry: -10 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 16).toFixed(2)),
      ry: Number((px * 20).toFixed(2)),
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 6, ry: -10 });
  };

  const toggleGoal = (goal: string) => {
    setSelectedGoals((prev) => {
      if (prev.includes(goal)) {
        return prev.length > 1 ? prev.filter((g) => g !== goal) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), goal];
      }
      return [...prev, goal];
    });
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Interactive Screen Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-[#111115]/90 p-1.5 backdrop-blur-xl">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                active
                  ? 'bg-[#b81d2c] text-white shadow-[0_6px_18px_rgba(184,29,44,0.5)]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <span className="font-[family-name:var(--font-mono)] text-[10px] opacity-80">
                {tab.badge}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3D Tilting Android Device Frame */}
      <div
        ref={frameRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative py-4"
        style={{ perspective: '1300px' }}
      >
        <div
          className="preserve-3d relative w-[310px] sm:w-[332px] rounded-[42px] border border-white/15 bg-gradient-to-b from-[#1a1a22] via-[#0e0e13] to-[#08080b] p-3 shadow-[0_36px_80px_-18px_rgba(0,0,0,0.95),0_0_60px_-20px_rgba(184,29,44,0.35)]"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Floating 3D Telemetry Chip (Left) */}
          <div
            className="pointer-events-none absolute -left-20 -top-4 z-30 hidden sm:flex items-center gap-2 rounded-xl border border-[#b81d2c]/50 bg-[#120d10]/95 px-3 py-2 shadow-2xl backdrop-blur-md"
            style={{ transform: 'translateZ(46px)' }}
          >
            <Gauge className="h-4 w-4 text-[#ff2e47]" />
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-white">
                11.4 tok/s
              </div>
              <div className="text-[10px] text-[#a1a1aa]">On-device CPU</div>
            </div>
          </div>

          {/* Floating 3D Hardware Badge (Right) */}
          <div
            className="pointer-events-none absolute -right-16 -bottom-3 z-30 hidden sm:flex items-center gap-2 rounded-xl border border-white/15 bg-[#111116]/95 px-3 py-2 shadow-2xl backdrop-blur-md"
            style={{ transform: 'translateZ(52px)' }}
          >
            <ShieldCheck className="h-4 w-4 text-[#e66874]" />
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-white">
                SHA-256 OK
              </div>
              <div className="text-[10px] text-[#a1a1aa]">Zero Cloud Leak</div>
            </div>
          </div>

          {/* Inner Screen */}
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#09090c] p-4 min-h-[470px] flex flex-col justify-between">
            {/* Status Bar */}
            <div className="flex items-center justify-between text-[10px] font-[family-name:var(--font-mono)] text-[#71717a] mb-3">
              <span>RAVEN // ARM64</span>
              <span className="flex items-center gap-1 text-[#f2848f]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff2e47] animate-pulse-crimson" />
                OFFLINE CORE
              </span>
            </div>

            {/* Tab Content */}
            {activeTab === 'onboarding' && (
              <div className="flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <RavenCrestMark size={24} />
                    <span className="text-xs font-semibold text-white">
                      Smart Onboarding
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#f4f4f6]">
                    What will you use Raven for?
                  </p>
                  <p className="text-[11px] text-[#a1a1aa] mb-3">
                    Pick up to 3. Hardware is scanned silently.
                  </p>

                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      'Chatting',
                      'Study',
                      'Coding',
                      'Writing & scripts',
                      'Summarise docs',
                      'Understand images',
                    ].map((goal) => {
                      const active = selectedGoals.includes(goal);
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => toggleGoal(goal)}
                          className={`flex items-center justify-between rounded-xl border px-2.5 py-2 text-left text-[11px] transition-all ${
                            active
                              ? 'border-[#b81d2c] bg-[#2a1216] text-white'
                              : 'border-white/10 bg-[#14141a] text-[#a1a1aa]'
                          }`}
                        >
                          <span className="truncate">{goal}</span>
                          {active && (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#ff2e47]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Speed vs Smart toggle */}
                <div className="grid grid-cols-2 gap-1 rounded-full border border-white/10 bg-[#131318] p-1">
                  <button
                    type="button"
                    onClick={() => setPrefersSpeed(true)}
                    className={`rounded-full py-1.5 text-[10px] font-medium transition ${
                      prefersSpeed ? 'bg-[#b81d2c] text-white' : 'text-[#a1a1aa]'
                    }`}
                  >
                    Faster replies
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrefersSpeed(false)}
                    className={`rounded-full py-1.5 text-[10px] font-medium transition ${
                      !prefersSpeed ? 'bg-[#b81d2c] text-white' : 'text-[#a1a1aa]'
                    }`}
                  >
                    Smarter replies
                  </button>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#111115] p-2.5 text-[11px]">
                  <div className="font-[family-name:var(--font-mono)] text-[9px] text-[#e66874] uppercase tracking-wider">
                    Silent Device Scan Complete
                  </div>
                  <div className="mt-1 flex justify-between text-[#f4f4f6]">
                    <span>8 GB RAM • arm64-v8a</span>
                    <span className="font-[family-name:var(--font-mono)] text-[#a1a1aa]">
                      3.6 GB budget
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'fit' && (
              <div className="flex-1 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                      <Cpu className="h-3.5 w-3.5 text-[#ff2e47]" />
                      Model Fit & 20s Bench
                    </span>
                    <span className="rounded-full bg-[#2a1216] border border-[#b81d2c]/50 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] text-[#f2848f]">
                      8 GB TIER
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="rounded-xl border border-[#b81d2c]/70 bg-gradient-to-br from-[#231014] to-[#121217] p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-[#ff6b7c]">
                          ★ Best Fit
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#a1a1aa]">
                          986 MB • Q4_K_M
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-white mt-0.5">
                        Qwen 2.5 1.5B Instruct
                      </div>
                      <div className="text-[10px] text-[#a1a1aa] mt-0.5">
                        4,096 ctx • Apache-2.0 • Measured 11.4 tok/s
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#121217] p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-[#a1a1aa]">
                          ⚡ Faster
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#71717a]">
                          398 MB • Q4_K_M
                        </span>
                      </div>
                      <div className="text-xs font-medium text-white mt-0.5">
                        Qwen 2.5 0.5B Instruct
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#121217] p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase text-[#a1a1aa]">
                          ◆ Smarter
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#71717a]">
                          2.49 GB • Q4_K_M
                        </span>
                      </div>
                      <div className="text-xs font-medium text-white mt-0.5">
                        Phi-4 Mini 3.8B Instruct
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#111115] p-2.5">
                  <div className="flex items-center justify-between text-[10px] mb-1.5">
                    <span className="text-[#a1a1aa]">20s Calibration Loop</span>
                    <span className="font-[family-name:var(--font-mono)] text-[#f2848f]">
                      THERMAL: NOMINAL
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 font-[family-name:var(--font-mono)] text-[10px]">
                    <div className="rounded-lg bg-[#09090c] p-1.5 text-center">
                      <div className="text-white font-semibold">11.4</div>
                      <div className="text-[9px] text-[#71717a]">tok/s</div>
                    </div>
                    <div className="rounded-lg bg-[#09090c] p-1.5 text-center">
                      <div className="text-white font-semibold">1.42G</div>
                      <div className="text-[9px] text-[#71717a]">Peak RAM</div>
                    </div>
                    <div className="rounded-lg bg-[#09090c] p-1.5 text-center">
                      <div className="text-white font-semibold">420ms</div>
                      <div className="text-[9px] text-[#71717a]">TTFT</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'download' && (
              <div className="flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Download className="h-4 w-4 text-[#ff2e47]" />
                    <span className="text-xs font-semibold text-white">
                      One-Tap Hugging Face Pipeline
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#b81d2c]/45 bg-[#151115] p-3 mb-3">
                    <div className="flex justify-between items-center text-xs font-semibold text-white">
                      <span>Qwen2.5-Coder-1.5B.gguf</span>
                      <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#e66874]">
                        74%
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[74%] rounded-full bg-gradient-to-r from-[#b81d2c] to-[#ff2e47]" />
                    </div>
                    <div className="mt-2 flex justify-between font-[family-name:var(--font-mono)] text-[10px] text-[#a1a1aa]">
                      <span>826 MB / 1.12 GB</span>
                      <span>Range Resume Active</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-[11px]">
                    {[
                      { step: '1. Pre-flight storage (1.2×)', state: 'PASS' },
                      { step: '2. Pinned HF revision HEAD', state: 'LOCKED' },
                      { step: '3. Streamed .gguf.part download', state: 'ACTIVE' },
                      { step: '4. Streamed SHA-256 verify', state: 'QUEUED' },
                      { step: '5. Atomic rename + Load test', state: 'QUEUED' },
                    ].map((row) => (
                      <div
                        key={row.step}
                        className="flex items-center justify-between rounded-lg border border-white/5 bg-[#121217] px-2.5 py-1.5"
                      >
                        <span className="text-[#d4d4d8]">{row.step}</span>
                        <span
                          className={`font-[family-name:var(--font-mono)] text-[9px] ${
                            row.state === 'ACTIVE'
                              ? 'text-[#ff2e47]'
                              : row.state === 'PASS' || row.state === 'LOCKED'
                              ? 'text-[#f2848f]'
                              : 'text-[#71717a]'
                          }`}
                        >
                          {row.state}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <div className="flex-1 rounded-full border border-white/15 bg-white/5 py-1.5 text-center text-[11px] font-medium text-white">
                    Pause
                  </div>
                  <div className="flex-1 rounded-full border border-[#b81d2c]/60 bg-[#2a1216] py-1.5 text-center text-[11px] font-medium text-[#f2848f]">
                    Storage Manager
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'chat' && (
              <div className="flex-1 flex flex-col justify-between gap-2.5">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-2">
                    <RavenCrestMark size={22} />
                    <div>
                      <div className="text-xs font-semibold text-white">
                        Qwen 2.5 1.5B
                      </div>
                      <div className="font-[family-name:var(--font-mono)] text-[9px] text-[#e66874]">
                        On device • q8 KV cache
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-[#15151b] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] text-[#a1a1aa]">
                    11.4 tok/s
                  </span>
                </div>

                <div className="space-y-2.5 text-[11px] leading-relaxed">
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm border border-[#b81d2c]/35 bg-[#1c1317] px-3 py-2 text-[#f4f4f6]">
                    Write a binary search in TypeScript without internet.
                  </div>
                  <div className="mr-auto max-w-[92%] rounded-2xl rounded-bl-sm border border-white/10 bg-[#131318] px-3 py-2 text-[#e4e4e7]">
                    <div className="flex items-center gap-1 text-[10px] font-[family-name:var(--font-mono)] text-[#e66874] mb-1">
                      <Terminal className="h-3 w-3" /> llama.rn streaming
                    </div>
                    <pre className="rounded-lg bg-[#08080b] p-2 font-[family-name:var(--font-mono)] text-[9.5px] text-[#f4f4f6] overflow-x-auto">
{`function search(a: number[], t: number) {
  let l = 0, r = a.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (a[m] === t) return m;
    a[m] < t ? (l = m + 1) : (r = m - 1);
  }
  return -1;
}`}
                    </pre>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-full border border-white/15 bg-[#14141a] px-3 py-2">
                  <span className="flex items-center gap-1.5 text-[11px] text-[#71717a]">
                    <MessageSquare className="h-3.5 w-3.5" />
                    Ask offline...
                  </span>
                  <span className="rounded-full bg-[#b81d2c] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    Send
                  </span>
                </div>
              </div>
            )}

            {/* Home Pill */}
            <div className="mt-3 flex justify-center">
              <div className="h-1 w-24 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
