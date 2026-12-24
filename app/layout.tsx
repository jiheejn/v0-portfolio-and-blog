import React from "react"
import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jihee Jeon | Game Design & Web Development',
  description: 'Personal portfolio and blog of Jihee Jeon - Game Design, Web Development, and Creative Projects',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png?v=jiheejn',
        sizes: '32x32',
        type: 'image/png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png?v=jiheejn',
        sizes: '32x32',
        type: 'image/png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg?v=jiheejn',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
    apple: { url: '/apple-icon.png?v=jiheejn', sizes: '180x180', type: 'image/png' },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <main className="min-h-screen">
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  )
}
