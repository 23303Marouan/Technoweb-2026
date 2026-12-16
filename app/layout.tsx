import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Technoweb 2026',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="fr">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  )
}
