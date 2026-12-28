import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const revalidate = false;
export const alt = 'Furniro – Modern Furniture Store by YoungXCode Private Limited';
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
          padding: '72px',
          background: '#f9f1e7',
          color: '#333333',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 14, height: 64, background: '#b88e2f' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: 2 }}>FURNIRO</span>
            <span style={{ fontSize: 15, letterSpacing: 3, color: '#777777' }}>MODERN FURNITURE STORE</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 900 }}>
          <span style={{ fontSize: 68, lineHeight: 1.12, fontWeight: 700 }}>Make room for better living.</span>
          <span style={{ marginTop: 24, fontSize: 26, color: '#666666' }}>Furniture • Living • Dining • Bedroom</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #d9cbb7', paddingTop: 24 }}>
          <span style={{ fontSize: 22, fontWeight: 600 }}>Designed by YoungXCode Private Limited</span>
          <span style={{ fontSize: 18, color: '#8a6b2b' }}>FURNIRO DEMO</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
