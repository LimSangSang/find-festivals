import { Providers } from './providers'
import '../src/index.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'find-festivals',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <div id="root">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  )
}
