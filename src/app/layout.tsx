import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'امتحان الكيمياء الحيوية العملية',
  description: 'Clinical Biochemistry Practical Case Bank Quiz — 248 questions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
