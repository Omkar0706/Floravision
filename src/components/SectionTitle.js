"use client";
export default function SectionTitle({ title }) {
  return (
    <div className="flex justify-center mb-14">
      <h2 style={{
        fontFamily: "'Outfit', sans-serif",
        fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
        fontWeight: 600,
        color: '#ffffff',
        position: 'relative',
        padding: '2px 18px',
        letterSpacing: '-0.01em',
      }}>
        {/* Top-left bracket */}
        <span style={{
          position: 'absolute', top: 0, left: 0,
          width: 16, height: 16,
          borderTop: '2.5px solid #b5c44a',
          borderLeft: '2.5px solid #b5c44a',
        }} />
        {title}
        {/* Bottom-right bracket */}
        <span style={{
          position: 'absolute', bottom: 0, right: 0,
          width: 16, height: 16,
          borderBottom: '2.5px solid #b5c44a',
          borderRight: '2.5px solid #b5c44a',
        }} />
      </h2>
    </div>
  )
}

