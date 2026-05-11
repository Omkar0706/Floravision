"use client";
import Image from 'next/image'

export default function PlantCard({ plant }) {
  return (
    // Outer wrapper — provides space for image to overflow above
    <div style={{ paddingTop: 80, position: 'relative' }}>
      <div
        className="plant-card"
        style={{
          background: 'rgba(255,255,255,0.055)',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: 22,
          padding: '0 20px 22px',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'visible',
          position: 'relative',
        }}
      >
        {/* Plant image — overflows above the card */}
        <div style={{
          position: 'relative',
          height: 220,
          marginTop: -90,       /* bleeds above card top */
          marginBottom: 18,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          zIndex: 2,
        }}>
          <Image
            src={plant.image}
            alt={plant.name}
            fill
            className="plant-img"
            style={{
              objectFit: 'contain',
              objectPosition: 'bottom center',
              filter: 'drop-shadow(0 16px 36px rgba(0,0,0,0.55))',
            }}
          />
        </div>

        {/* Name */}
        <h3 style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 600,
          fontSize: '1.05rem',
          color: '#fff',
          marginBottom: 8,
        }}>{plant.name}</h3>

        {/* Description */}
        <p style={{
          fontSize: '0.77rem',
          color: 'rgba(255,255,255,0.55)',
          lineHeight: 1.,
          marginBottom: 18,
          flex: 1,
        }}>{plant.description}</p>

        {/* Price + cart */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700,
            fontSize: '1.25rem',
            color: '#fff',
          }}>{plant.price}</span>
          <button aria-label={`Add ${plant.name} to cart`} style={{
            width: 38, height: 38,
            borderRadius: 10,
            border: '1.5px solid rgba(255,255,255,0.3)',
            background: 'transparent',
            color: '#fff',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background .2s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}