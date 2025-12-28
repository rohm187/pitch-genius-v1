import type { Metadata } from "next";
import { Inter } from 'next/font/google'
import './globals.css'
import { SessionProvider } from '@/components/session-provider'
import { Header } from '@/components/header'
import { Toaster } from '@/components/ui/toaster'
import { GoogleAnalytics } from '@next/third-parties/google'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pitch Deck Capital - Get Funding Ready",
  description: "Analyze your pitch deck and get AI-powered feedback to secure funding from angel investors",
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Pitch Deck Capital - Get Funding Ready",
    description: "Analyze your pitch deck and get AI-powered feedback to secure funding from angel investors",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased font-sans`}>
        <SessionProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Toaster />
        </SessionProvider>
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </body>
    </html>
  )
}