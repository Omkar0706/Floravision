"use client";
'use client'
import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'transparent',
      backdropFilter: 'none',
      borderBottom: 'none',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        padding: '20px 48px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <span style={{ fontSize: '1.3rem' }}>🌿</span>
          <span style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700, fontSize: '1.1rem',
            color: '#fff', letterSpacing: '-0.01em',
          }}>FloraVision.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex" style={{ gap: 36, alignItems: 'center' }}>
          {[
            { label: 'Home' },
            { label: 'Plants Type', dropdown: true },
            { label: 'More' },
            { label: 'Contact' },
          ].map(({ label, dropdown }) => (
            <a key={label} href="#" style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '0.88rem', fontWeight: 400,
              color: 'rgba(255,255,255,0.75)',
              textDecoration: 'none',
              display: 'flex', alignItems: 'center', gap: 4,
              transition: 'color .2s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.75)'}
            >
              {label}
              {dropdown && <span style={{ fontSize: '0.6rem', opacity: 0.7 }}>▾</span>}
            </a>
          ))}
        </div>

        {/* Icons */}
        <div className="hidden md:flex" style={{ gap: 4, alignItems: 'center' }}>
          <button aria-label="Search" style={{
            background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)',
            cursor: 'pointer', padding: '7px', borderRadius: '50%',
          }}
            onMouseEnter={e => e.currentTarget.style.color = '#fff'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button aria-label="Cart" style={{
            background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)',
            cursor: 'pointer', padding: '7px', borderRadius: '50%',
          }}
            onMouseEnter={e => e.currentTarget.style.color = '#fff'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </button>
          <button aria-label="Menu" style={{
            background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)',
            cursor: 'pointer', padding: '7px', borderRadius: '50%',
          }}
            onMouseEnter={e => e.currentTarget.style.color = '#fff'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: 6 }}>
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {menuOpen
              ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
              : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
            }
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div style={{
          background: 'rgba(13,26,14,0.97)', backdropFilter: 'blur(14px)',
          borderTop: '1px solid rgba(255,255,255,0.06)', padding: '16px 24px 20px',
        }}>
          {['Home', 'Plants Type', 'More', 'Contact'].map(link => (
            <a key={link} href="#" onClick={() => setMenuOpen(false)} style={{
              display: 'block', padding: '12px 0',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              color: 'rgba(255,255,255,0.7)', textDecoration: 'none',
              fontSize: '0.95rem', fontFamily: "'Outfit', sans-serif",
            }}>{link}</a>
          ))}
        </div>
      )}
    </nav>
  )
}