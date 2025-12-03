import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Hope Connects | Premium Digital Solutions',
  description: 'Transform your digital presence with bespoke solutions. Expert craftsmanship meets innovative design.',
  keywords: ['digital solutions', 'web design', 'premium services', 'bespoke development'],
  authors: [{ name: 'Hope Connects' }],
  openGraph: {
    title: 'Hope Connects | Premium Digital Solutions',
    description: 'Transform your digital presence with bespoke solutions. Expert craftsmanship meets innovative design.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hope Connects | Premium Digital Solutions',
    description: 'Transform your digital presence with bespoke solutions. Expert craftsmanship meets innovative design.',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}


