import { ImageResponse } from 'next/og';

export const alt = 'Dudu: just say it. Dudu keeps the books.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 84, background: 'radial-gradient(circle at 85% 20%, #4a2e0c 0%, #0f0c09 55%)', color: '#f6efe4' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 76, height: 76, borderRadius: 22, background: 'linear-gradient(135deg,#ffc46b,#e8801c)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 22, height: 38, borderRadius: 12, background: '#1d1208' }} />
          </div>
          <div style={{ fontSize: 56, fontWeight: 800 }}>Dudu</div>
        </div>
        <div style={{ marginTop: 48, fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Just say it.</div>
        <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, color: '#f2a23a' }}>Dudu keeps the books.</div>
        <div style={{ marginTop: 36, fontSize: 30, color: '#c9bca8' }}>The voice-first income &amp; expense tracker</div>
      </div>
    ),
    size,
  );
}
