import './globals.css'

export const metadata = {
  title: 'FloraVision — Earth\'s Exhale',
  description: 'Premium indoor plants for your home and workspace',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
