import type { Metadata } from 'next'
import './globals.css'
import content from '../content.json'

const c = content as Record<string, string>

export const metadata: Metadata = {
  title: c.businessName || c.name || c.orgName || c.eventName || c.companyName || '스마택트 템플릿',
  description: c.tagline || '',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  )
}
