"use client";
import Image from 'next/image'

function Stars({ rating }) {
  return (
    <div style={{ display: 'flex', gap: 2, marginTop: 4 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} style={{
          color: i <= Math.floor(rating) ? '#f5a623' : (i - 0.5 <= rating ? '#f5a623' : 'rgba(255,255,255,0.2)'),
          fontSize: '0.85rem',
        }}>★</span>
      ))}
    </div>
  )
}

export default function TestimonialCard({ review }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.055)',
      border: '1px solid rgba(255,255,255,0.09)',
      borderRadius: 28,
      padding: '30px 28px',
      transition: 'transform .3s',
      cursor: 'default',
    }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
        {/* Avatar — real photo if available, else initials */}
        <div style={{
          width: 52, height: 52, borderRadius: '50%',
          flexShrink: 0,
          overflow: 'hidden',
          position: 'relative',
          background: review.color || '#555',
        }}>
          {review.avatar ? (
            <Image
              src={review.avatar}
              alt={review.name}
              fill
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
          ) : (
            <div style={{
              width: '100%', height: '100%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem', fontWeight: 700, color: '#fff',
              letterSpacing: 0.5,
            }}>
              {review.initials}
            </div>
          )}
        </div>

        <div>
          <div style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 600, fontSize: '1rem', color: '#fff',
          }}>{review.name}</div>
          <Stars rating={review.rating} />
        </div>
      </div>

      <p style={{
        fontSize: '0.83rem',
        color: 'rgba(255,255,255,0.6)',
        lineHeight: 1.68,
      }}>{review.text}</p>
    </div>
  )
}