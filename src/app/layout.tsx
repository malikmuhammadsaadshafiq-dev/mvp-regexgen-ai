import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RegexGen AI - Natural Language to Regex',
  description: 'Generate regular expressions from plain English descriptions and test them instantly',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="aurora-bg">
          <div className="aurora-blob"></div>
          <div className="aurora-blob"></div>
          <div className="aurora-blob"></div>
        </div>
        {children}
      </body>
    </html>
  )
}