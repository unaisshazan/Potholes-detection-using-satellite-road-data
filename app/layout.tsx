import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pathole Detector - AI-Powered Road Pothole Detection',
  description: 'Detect potholes on roads in real-time using AI',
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


