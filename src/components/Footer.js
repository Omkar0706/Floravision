"use client";
'use client'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) { setEmail('') }
  }

  return (
    <footer style={{
      background: '#0a1309',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '60px 48px 30px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 60,
          marginBottom: 48,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <span style={{ fontSize: '1.6rem' }}>🌿</span>
              <span style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700, fontSize: '1.2rem', color: 'rgba(255,255,255,0.75)',
                letterSpacing: '-0.01em',
              }}>FloraVision.</span>
            </div>
            <p style={{
              fontSize: '0.83rem',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.7,
              maxWidth: 260,
            }}>
              &ldquo;From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment.&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600, fontSize: '0.98rem', color: '#fff',
              marginBottom: 22,
            }}>Quick Link&apos;s</h4>
            <ul style={{ listStyle: 'none' }}>
              {['Home', "Type's Of plant's", 'Contact', 'Privacy'].map(link => (
                <li key={link} style={{ marginBottom: 14 }}>
                  <a href="#" style={{
                    fontFamily: "'Outfit', sans-serif",
                    color: 'rgba(255,255,255,0.55)',
                    textDecoration: 'underline',
                    fontSize: '0.87rem',
                    transition: 'color .2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                  >{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600, fontSize: '0.98rem', color: '#fff',
              marginBottom: 22,
            }}>For Every Update.</h4>
            <form onSubmit={handleSubscribe} style={{
              display: 'flex',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: 10,
              overflow: 'hidden',
            }}>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter Email"
                aria-label="Email for newsletter"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  padding: '13px 16px',
                  color: '#fff',
                  fontSize: '0.83rem',
                  fontFamily: "'Outfit', sans-serif",
                  outline: 'none',
                }}
              />
              <button type="submit" style={{
                background: '#fff',
                color: '#131f14',
                border: 'none',
                padding: '13px 18px',
                fontFamily: "'Outfit', sans-serif",
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                letterSpacing: '0.05em',
                transition: 'background .2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = '#e8e8e8'}
                onMouseLeave={e => e.currentTarget.style.background = '#fff'}
              >SUBSCRIBE</button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.07)',
          paddingTop: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', gap: 28 }}>
            {['FB', 'TW', 'LI'].map(s => (
              <a key={s} href="#" style={{
                fontSize: '0.82rem', fontWeight: 700,
                color: 'rgba(255,255,255,0.45)',
                textDecoration: 'none',
                letterSpacing: '0.5px',
                transition: 'color .2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}
              >{s}</a>
            ))}
          </div>
          <p style={{
            fontSize: '0.8rem',
            color: 'rgba(255,255,255,0.35)',
            fontFamily: "'Outfit', sans-serif",
          }}>FloraVision &copy; all right reserve</p>
        </div>
      </div>
    </footer>
  )
}

