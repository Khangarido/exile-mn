import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'EXILE — Mongolian Fashion',
    template: '%s | EXILE',
  },
  description: 'Монголын өндөр загварын брэнд. Чоно шиг зоримог, чи шиг өвөрмөц.',
  openGraph: {
    title: 'EXILE',
    description: 'Монголын өндөр загварын брэнд.',
    locale: 'mn_MN',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="mn" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
