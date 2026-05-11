"use client";
'use client'
import Image from 'next/image'
import SectionTitle from './SectionTitle'

export default function HeroAndTrending() {
  return (
    <div style={{ position: 'relative' }}>

      {/* ── Single topiary bg ── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        <Image
          src="/images/topiary.jpg"
          alt=""
          fill
          style={{ objectFit: 'contain', objectPosition: 'center 0%', opacity: 1 }}
          priority
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, #0d1a0e 0%, transparent 6%, transparent 94%, #0d1a0e 100%)',
        }} />
      </div>

      {/* ═══════════ HERO ═══════════ */}
      <section style={{
        position: 'relative', zIndex: 2,
        minHeight: '65vh',
        display: 'flex', alignItems: 'flex-start',  /* align to top, not center */
        paddingTop: 90,                               /* just below navbar */
      }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto', padding: '0 48px', width: '100%',
          display: 'grid', gridTemplateColumns: '1fr 280px', gap: 62,
          alignItems: 'flex-start',   /* both columns start from top */
        }}>

          {/* LEFT */}
          <div style={{ paddingTop: 20 }}>
            {/* ONE LINE — no <br/> */}
            <h1 style={{
              fontFamily: "'Outfit', sans-serif", fontWeight: 400,
              fontSize: 'clamp(3.5rem, 8vw, 7.5rem)', lineHeight: 1.0,
              color: '#fff', marginBottom: 10, letterSpacing: '-0.03em',
              whiteSpace: 'nowrap',
            }}>Earth&apos;s Exhale</h1>

            <p style={{
              fontSize: '1.1rem', fontWeight: 300, color: 'rgba(255,255,255,0.6)', lineHeight: 1.65,
              marginBottom: 16, maxWidth: 600, fontFamily: "'Outfit', sans-serif",
            }}>
              &ldquo;Earth Exhale&rdquo; symbolizes the purity and vitality of the Earth&apos;s natural environment and its essential role in sustaining life.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <button style={{
                fontFamily: "'Outfit', sans-serif", background: 'transparent',
                border: '1.5px solid rgba(255,255,255,0.7)', color: '#fff',
                padding: '11px 28px', borderRadius: 50, fontSize: '0.88rem',
                fontWeight: 500, cursor: 'pointer', transition: 'background .2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >Buy Now</button>
              <button style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 10,
                color: 'rgba(255,255,255,0.65)', fontFamily: "'Outfit', sans-serif", fontSize: '0.85rem',
              }}>
                <span style={{
                  width: 36, height: 36, borderRadius: '50%',
                  border: '1.5px solid rgba(255,255,255,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', paddingLeft: 2,
                }}>▶</span>
                Live Demo…
              </button>
            </div>

            {/* Reviewer */}
            <div style={{
              display: 'inline-flex', alignItems: 'flex-start', gap: 12, marginTop: 44,
              backdropFilter: 'blur(16px)',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20,
              padding: '16px 18px', maxWidth: 270,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                overflow: 'hidden', position: 'relative',
              }}>
                <Image
                  src="/images/monstera.png"
                  alt="Ronnie Hamill"
                  fill
                  sizes="40px"
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: 3 }}>Ronnie Hamill</div>
                <div style={{ color: '#f5a623', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: 6 }}>★ ★ ★ ★ ★</div>
                <p style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>
                  I can&apos;t express how thrilled I am with my new natural plants! They bring such a fresh and vibrant energy to my home.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: card — plant overflows above, close to navbar */}
          <div style={{ paddingTop: 0, position: 'relative' }}>
            {/* paddingTop on wrapper gives space for plant overflow */}
            <div style={{ paddingTop: 10 }}>
              <div style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(30px)',
                border: '1px solid rgba(255,255,255,0.13)', borderRadius: 24,
                overflow: 'visible',
                position: 'relative',
              }}>
                {/* Plant overflows above card */}
                <div style={{
                  position: 'relative', width: '100%', height: 300,
                  marginTop: -120, zIndex: 2,
                }}>
                  <Image
                    src="/images/aglaonema3.png"
                    alt="Aglaonema plant"
                    fill
                    style={{
                      objectFit: 'contain', objectPosition: 'bottom center',
                      padding: '0 20px',
                    }}
                    priority
                  />
                </div>
                <div style={{ padding: '10px 28px 18px' }}>
                  <div style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>Indoor Plant</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                    <span style={{ fontWeight: 200, fontSize: '1.45rem' }}>Aglaonema plant</span>
                    <span style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.88rem', cursor: 'pointer',
                    }}>›</span>
                  </div>
                  <button style={{
                    width: '100%', background: 'rgba(255,255,255,0.12)',
                    border: '1.5px solid rgba(255,255,255,0.25)', color: '#fff',
                    padding: '10px', borderRadius: 50, fontFamily: "'Outfit', sans-serif",
                    fontSize: '0.88rem', fontWeight: 500, cursor: 'pointer', marginBottom: 12,
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
                  >Buy Now</button>
                  <div style={{ display: 'flex', gap: 5, justifyContent: 'center' }}>
                    <span style={{ width: 20, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.85)' }} />
                    <span style={{ width: 5, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.25)' }} />
                    <span style={{ width: 5, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.25)' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════ TRENDING ═══════════ */}
      <section style={{ position: 'relative', zIndex: 2, padding: '0 48px 140px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <SectionTitle title="Our Trendy plants" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>

            {/* Card 1 — hosta overflows above */}
            <div style={{ paddingTop: 100, position: 'relative' }}>
              <div className="trending-card" style={{
                background: 'rgba(255,255,255,0.04)',
                display: 'flex', flexDirection: 'row', alignItems: 'center',
                backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: 100, overflow: 'visible', minHeight: 240,
              }}>
                <div style={{ flex: '0 0 400px', height: 400, position: 'relative', marginTop: -120, zIndex: 3 }}>
                  <Image
                    src="/images/aloe.png" alt="Desk plant" fill className="plant-img"
                    style={{
                      objectFit: 'contain', objectPosition: 'bottom center',

                    }}
                  />
                </div>
                <div style={{ flex: 1, padding: '44px 56px' }}>
                  <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 'clamp(1.3rem, 2.5vw, 1.65rem)', color: '#fff', marginBottom: 14 }}>
                    For Your Desks Decorations</h3>
                  <p style={{ fontSize: '0.87rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 22, maxWidth: 440 }}>
                    I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!</p>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fff', marginBottom: 26 }}>Rs. 599/-</div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button style={{
                      background: 'transparent', border: '1.5px solid rgba(255,255,255,0.5)', color: '#fff',
                      padding: '11px 30px', borderRadius: 50, fontFamily: "'Outfit', sans-serif",
                      fontSize: '0.88rem', fontWeight: 500, cursor: 'pointer',
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >Explore</button>
                    <button style={{
                      width: 46, height: 46, borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.35)',
                      background: 'transparent', color: '#fff', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 — swiss.png on right, overflows ABOVE */}
            <div style={{ paddingTop: 100, position: 'relative' }}>   {/* ← paddingTop not paddingBottom */}
              <div className="trending-card" style={{
                background: 'rgba(255,255,255,0.04)',
                display: 'flex', flexDirection: 'row-reverse', alignItems: 'center',
                backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: 100, overflow: 'visible', minHeight: 280,
              }}>
                <div style={{
                  flex: '0 0 400px', height: 500,
                  position: 'relative',
                  marginTop: -130,
                  zIndex: 3,
                }}>
                  <Image
                    src="/images/san.png"
                    alt="Swiss plant"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    style={{ objectFit: 'contain', objectPosition: 'bottom center' }}
                  />
                </div>
                <div style={{ flex: 1, padding: '44px 24px 44px 56px' }}>
                  <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: 'clamp(1.3rem, 2.5vw, 1.65rem)', color: '#fff', marginBottom: 14 }}>
                    For Your Desks Decorations</h3>
                  <p style={{ fontSize: '0.87rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 22, maxWidth: 440 }}>
                    The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming</p>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fff', marginBottom: 26 }}>Rs. 399/-</div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button style={{
                      background: 'transparent', border: '1.5px solid rgba(255,255,255,0.5)', color: '#fff',
                      padding: '11px 30px', borderRadius: 50, fontFamily: "'Outfit', sans-serif",
                      fontSize: '0.88rem', fontWeight: 500, cursor: 'pointer',
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >Explore</button>
                    <button style={{
                      width: 46, height: 46, borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.35)',
                      background: 'transparent', color: '#fff', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}