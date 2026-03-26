import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import 'lenis/dist/lenis.css'
import './globals.css'
import { SmoothScroll } from '@/components/smooth-scroll'
import { ConditionalCursor } from '@/components/conditional-cursor'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Cobra Terminal | The Ultimate Pump.fun Toolkit',
  description: 'Deploy. Trade. Boost. The ultimate Solana token SaaS platform with Jito bundles, volume tools, and sniper protection.',
  generator: 'v0.app',
  icons: {
    icon: '/cobra-icon.png',
  },
  openGraph: {
    title: 'Cobra Terminal | The Ultimate Pump.fun Toolkit',
    description: 'Deploy. Trade. Boost. The ultimate Solana token SaaS platform with Jito bundles, volume tools, and sniper protection.',
    images: ['/cobra-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cobra Terminal | The Ultimate Pump.fun Toolkit',
    description: 'Deploy. Trade. Boost. The ultimate Solana token SaaS platform with Jito bundles, volume tools, and sniper protection.',
    images: ['/cobra-banner.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#020202',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" style={{ backgroundColor: "#020202" }}>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: "html,body{background-color:#020202!important}",
          }}
        />
        <link rel="preload" href="/logocobra.svg" as="image" />
      </head>
      <body className={`${manrope.variable} font-sans antialiased`} style={{ backgroundColor: "#020202" }}>
        <SmoothScroll>
          <ConditionalCursor>
            {children}
          </ConditionalCursor>
          <Analytics />
        </SmoothScroll>
      </body>
    </html>
  )
}
