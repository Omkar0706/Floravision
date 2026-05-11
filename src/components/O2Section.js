"use client";
import { useState } from 'react'
import Image from 'next/image'
import SectionTitle from './SectionTitle'
import { o2Plants } from '../data/plants'

const transparentImages = {
  '/images/aglaonema.png': '/images/aglaonema3.png',
}

export default function O2Section() {
  const [current, setCurrent] = useState(0)
  const total = o2Plants.length
  const plant = o2Plants[current]

  const prev = () => setCurrent(c => (c - 1 + total) % total)
  const next = () => setCurrent(c => (c + 1) % total)

  const imgSrc = transparentImages[plant.image] ?? plant.image

  return (
    <section style={{ padding: '60px 32px 80px', background: '#0f1a10' }}>
      <style>{`
        .o2-card {
          display: flex;
          flex-direction: row;
          align-items: center;
          position: relative;
          min-height: 160px;
          overflow: visible;
          background: rgba(255,255,255,0.055);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 32px;
        }
        .o2-plant-wrapper {
          flex: 0 0 46%;
          height: 600px;
          margin-top: -220px;
          margin-bottom: -20px;
          position: relative;
          z-index: 2;
        }
        .o2-text {
          flex: 1;
          padding: 52px 64px 52px 16px;
        }
        @media (max-width: 900px) {
          .o2-card {
            flex-direction: column;
            min-height: unset;
          }
          .o2-plant-wrapper {
            flex: none;
            width: 80%;
            height: 300px;
            margin-top: -100px;
            margin-bottom: 0;
          }
          .o2-text {
            padding: 24px 28px 40px;
            width: 100%;
          }
        }
        @media (max-width: 600px) {
          .o2-plant-wrapper {
            width: 90%;
            height: 220px;
            margin-top: -80px;
          }
          .o2-text {
            padding: 16px 20px 32px;
          }
        }
      `}</style>

      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <SectionTitle title="Our Best o2" />

        <div style={{ paddingTop: 100, position: 'relative' }}>
          <div className="o2-card">

            {/* Plant — overflows above the card */}
            <div className="o2-plant-wrapper">
              <Image
                key={plant.id}
                src={imgSrc}
                alt="O2 Plant"
                fill
                sizes="(max-width: 1200px) 90vw, (max-width: 900px) 80vw, 46vw"
                style={{
                  objectFit: 'contain',
                  objectPosition: 'bottom center',
                  filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.45))',
                  transition: 'opacity 0.4s ease',
                }}
              />
            </div>

            {/* Text content */}
            <div className="o2-text">
              <h3 style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: 'clamp(1.3rem, 3vw, 2.2rem)',
                color: '#fff',
                lineHeight: 1.2,
                marginBottom: 28,
                maxWidth: 520,
              }}>{plant.title}</h3>

              <p style={{
                fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
                color: 'rgba(255,255,255,0.75)',
                lineHeight: 1.75,
                marginBottom: 18,
                fontWeight: 500,
                maxWidth: 560,
              }}>{plant.text1}</p>

              <p style={{
                fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
                color: 'rgba(255,255,255,0.75)',
                lineHeight: 1.75,
                marginBottom: 36,
                maxWidth: 560,
              }}>{plant.text2}</p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
                <button style={{
                  background: 'transparent',
                  border: '1.5px solid rgba(255,255,255,0.55)',
                  color: '#fff',
                  padding: '13px 38px',
                  borderRadius: 12,
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: '1rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'background .2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >Explore</button>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginLeft: 'auto' }}>
                  <button onClick={prev} aria-label="Previous" style={{
                    width: 36, height: 36, borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.3)',
                    background: 'transparent', color: 'rgba(255,255,255,0.7)',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1rem', transition: 'background .2s, color .2s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
                  >‹</button>

                  <span style={{
                    fontSize: '0.95rem', fontWeight: 600, color: '#fff',
                    minWidth: 44, textAlign: 'center',
                    fontFamily: "'Outfit', sans-serif",
                  }}>0{current + 1}/0{total}</span>

                  <button onClick={next} aria-label="Next" style={{
                    width: 36, height: 36, borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.3)',
                    background: 'transparent', color: 'rgba(255,255,255,0.7)',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1rem', transition: 'background .2s, color .2s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
                  >›</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}