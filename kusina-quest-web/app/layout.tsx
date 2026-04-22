import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Kusina Quest - Personalized Food Crawl Planning App for Metro Manila',
  description:
    'Discover Metro Manila, one bite at a time. Kusina Quest helps you build personalized food crawls based on your taste, budget, and cravings. Download the APK for Android.',
  keywords: [
    'food crawl',
    'Metro Manila',
    'restaurant finder',
    'food tourism',
    'culinary guide',
    'Android app',
  ],
  authors: [{ name: 'Kusina Quest Team' }],
  generator: 'v0.app',
  openGraph: {
    title: 'Kusina Quest - Discover Metro Manila Food Crawls',
    description:
      'Personalized food crawl planning app for Metro Manila with 500+ restaurants and 12 curated trails.',
    type: 'website',
    url: 'https://kusina-quest.com',
    siteName: 'Kusina Quest',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
