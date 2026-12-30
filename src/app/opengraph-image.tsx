import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#0b0b0c',
          color: '#f2efe8',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 800 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', width: 40, gap: 6 }}>
            <div style={{ width: 17, height: 17, borderRadius: 4, background: '#f2efe8' }} />
            <div style={{ width: 17, height: 17, borderRadius: 4, background: '#3d5afe' }} />
            <div style={{ width: 17, height: 17, borderRadius: 4, background: '#f2efe8' }} />
            <div style={{ width: 17, height: 17, borderRadius: 4, background: '#f2efe8' }} />
          </div>
          {site.name}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 24, fontSize: 104, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
          <span>We Create What’s</span>
          <span style={{ background: '#3d5afe', color: '#fff', padding: '0 20px 6px', borderRadius: 16 }}>Next.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#a9a8ad' }}>{site.tagline}</div>
      </div>
    ),
    size,
  );
}
