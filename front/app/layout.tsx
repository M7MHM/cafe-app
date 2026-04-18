import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import { Providers } from '../components/providers/Providers'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { CartDrawer } from '../components/cart/CartDrawer'

export const metadata: Metadata = {
  title: {
    default: 'Brew & Co — Premium Coffee Store',
    template: '%s | Brew & Co',
  },
  description: 'Discover the world\'s finest coffees, machines and brewing tools.',
  keywords: ['coffee', 'espresso', 'turkish coffee', 'coffee beans', 'coffee machines'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Limelight&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{
        background: 'var(--cream-50)',
        color: 'var(--espresso)',
        fontFamily: 'var(--font-sans)',
        WebkitFontSmoothing: 'antialiased',
        margin: 0,
        padding: 0,
      }}>
        <Providers>
          <Navbar />
          <main style={{ minHeight: '100vh' }}>{children}</main>
          <Footer />
          <CartDrawer />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1A0A00',
                color: '#FFF8E7',
                fontFamily: 'Inter, system-ui, sans-serif',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.1)',
              },
              success: { iconTheme: { primary: '#e48c30', secondary: '#1A0A00' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}