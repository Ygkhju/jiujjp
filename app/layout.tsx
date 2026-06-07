import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/ui/Nav'
import { Toast } from '@/components/ui/Toast'

export const metadata: Metadata = {
  title: 'Savora — Premium Food Delivery',
  description: 'Premium food delivery platform for customers, restaurants and admins.',
  manifest: '/site.webmanifest',
  icons: { icon: '/savora-logo.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#080808] text-white antialiased">
        <Nav />
        <main>{children}</main>
        <Toast />
      </body>
    </html>
  )
}
