import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Monis Workspace Designer — Build Your Dream Office in Bali',
  description: 'Design your perfect remote workspace and rent it in Bali. Pick your desk, chair, and accessories — see it come to life.',
  openGraph: {
    title: 'Monis Workspace Designer',
    description: 'Build your dream office setup in Bali',
    siteName: 'monis.rent',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
