"use client";
export default function Button({ children, variant = 'outline', onClick, style = {}, ...props }) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    borderRadius: 50,
    fontFamily: "'Outfit', sans-serif",
    fontSize: '0.88rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background .2s',
    border: '1.5px solid rgba(255,255,255,0.5)',
    background: 'transparent',
    color: '#fff',
    padding: '11px 28px',
  }
  return (
    <button style={{ ...base, ...style }} onClick={onClick} {...props}>
      {children}
    </button>
  )
}

