import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SendFlux - WhatsApp CRM for your business',
  description: 'The simplest way to manage your WhatsApp conversations and automate your communication',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  )
}
