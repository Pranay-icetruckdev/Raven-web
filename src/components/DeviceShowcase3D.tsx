'use client';

import React, { useRef, useState } from 'react';
import { Film, Image as ImageIcon, Smartphone } from 'lucide-react';
import { RavenCrestMark } from './RavenCrestMark';

/**
 * Placeholder for real Raven v3 screen recording (<= 20s, autoplay muted)
 * or real v3 device screenshots. Replace the placeholder block below once
 * `public/media/raven-v3-demo.mp4` or screenshots are added.
 */
export function DeviceShowcase3D() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 5, ry: -8 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 14).toFixed(2)),
      ry: Number((px * 18).toFixed(2)),
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 5, ry: -8 });
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        ref={frameRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative py-3"
        style={{ perspective: '1300px' }}
      >
        <div
          className="preserve-3d relative w-[310px] sm:w-[336px] rounded-[42px] border border-white/15 bg-gradient-to-b from-[#1a1a22] via-[#0e0e13] to-[#08080b] p-3 shadow-[0_36px_80px_-18px_rgba(0,0,0,0.95),0_0_60px_-20px_rgba(184,29,44,0.35)]"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Floating 3D Spec Chip */}
          <div
            className="pointer-events-none absolute -left-16 -top-3 z-30 hidden sm:flex items-center gap-2 rounded-xl border border-[#b81d2c]/50 bg-[#120d10]/95 px-3 py-2 shadow-2xl backdrop-blur-md"
            style={{ transform: 'translateZ(42px)' }}
          >
            <Smartphone className="h-4 w-4 text-[#ff2e47]" />
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-white">
                v3.0.0 Build
              </div>
              <div className="text-[10px] text-[#a1a1aa]">Real Device Capture Slot</div>
            </div>
          </div>

          {/* Inner Screen Placeholder */}
          <div className="relative overflow-hidden rounded-[32px] border border-dashed border-[#b81d2c]/55 bg-[#09090c] p-5 min-h-[480px] flex flex-col justify-between text-center">
            <div className="flex items-center justify-between text-[10px] font-[family-name:var(--font-mono)] text-[#a1a1aa]">
              <span>RAVEN // V3 PREVIEW</span>
              <span className="rounded-full border border-[#b81d2c]/50 bg-[#2a1216] px-2 py-0.5 text-[#f2848f]">
                MEDIA PLACEHOLDER
              </span>
            </div>

            <div className="my-auto flex flex-col items-center gap-4 py-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#b81d2c]/50 bg-[#160e12]">
                <RavenCrestMark size={38} />
              </div>

              <div className="space-y-2">
                <h3 className="font-[family-name:var(--font-space)] text-lg font-bold text-white">
                  Real v3 Screen Recording / Screenshots
                </h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  Mocked chat demo removed. Drop a real{' '}
                  <code className="text-[#f2848f]">&le; 20 s</code> muted screen recording or real
                  device screenshots from <code className="text-[#f2848f]">raven_v3.apk</code> here.
                </p>
              </div>

              <div className="w-full space-y-2 rounded-2xl border border-white/10 bg-[#111116] p-3.5 text-left font-[family-name:var(--font-mono)] text-[10px] text-[#d4d4d8]">
                <div className="flex items-center gap-2 text-[#f2848f]">
                  <Film className="h-3.5 w-3.5 shrink-0" />
                  <span>public/media/raven-v3-demo.mp4</span>
                </div>
                <div className="flex items-center gap-2 text-[#a1a1aa]">
                  <ImageIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>1080×2400 (9:20) • MP4/WebM or PNGs</span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex justify-center">
              <div className="h-1 w-24 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
