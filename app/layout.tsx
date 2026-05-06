import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify Abandoned Checkout Forensics',
  description: 'Find why customers abandon at checkout. Analyze Shopify checkout abandonment patterns with heatmaps, form field analytics, and payment failure tracking.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="95645223-9f33-428f-ae47-8dcaa443eaf0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
