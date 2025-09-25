import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Analytics as VercelAnalytics } from '@vercel/analytics/react'
import { Analytics } from '../components/Analytics'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: 'Second Chance at Sunset Café - Interactive Dating Adventure',
  description: 'Experience a Full Motion Video dating simulation where your choices determine if old sparks fly at the quirky Sunset Café.',
  keywords: 'dating sim, interactive fiction, FMV game, visual novel',
  openGraph: {
    title: 'Second Chance at Sunset Café',
    description: 'An interactive dating adventure with real actors and multiple endings',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Second Chance at Sunset Café',
    description: 'An interactive dating adventure with real actors and multiple endings',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className={`${inter.className} antialiased bg-cream text-dark-brown overflow-x-hidden`}>
        <Analytics />
        {children}
        <VercelAnalytics />
      </body>
    </html>
  )
}