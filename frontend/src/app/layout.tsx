import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fyn - Creación de cuenta',
  description: 'Sistema de registro y verificación de usuarios',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="data:," />
      </head>
      <body>{children}</body>
    </html>
  )
}