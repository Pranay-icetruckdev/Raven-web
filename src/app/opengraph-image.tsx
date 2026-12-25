import { ImageResponse } from 'next/og';

export const alt = 'Raven v3 — Offline AI That Picks the Right Model for Your Phone';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'radial-gradient(circle at 80% 20%, rgba(184, 29, 44, 0.35), transparent 52%), #060609',
          color: '#f4f4f6',
          fontFamily: 'sans-serif',
          border: '2px solid rgba(184, 29, 44, 0.4)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: '#17171d',
              border: '2px solid rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
              fontWeight: 700,
              color: '#ff2e47',
            }}
          >
            R
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '0.06em' }}>
              RAVEN
            </span>
            <span
              style={{
                fontSize: '18px',
                padding: '6px 14px',
                borderRadius: '999px',
                background: '#2a1216',
                border: '1px solid rgba(184, 29, 44, 0.6)',
                color: '#f2848f',
              }}
            >
              v3 • Android arm64
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div style={{ fontSize: '58px', fontWeight: 800, lineHeight: 1.08 }}>
            Offline AI that picks the right model for your phone.
          </div>
          <div style={{ fontSize: '24px', color: '#a1a1aa', lineHeight: 1.4 }}>
            Device-aware model picks • Memory that lasts • Chat with your files • Optional cloud
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#a1a1aa',
          }}
        >
          <span>Offline by default. Cloud only when you choose it.</span>
          <span style={{ color: '#f2848f', fontWeight: 600 }}>Made by Pranay</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
