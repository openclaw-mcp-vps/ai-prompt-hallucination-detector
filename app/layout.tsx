import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HalluciDetect — AI Hallucination Detector',
  description: 'Detect AI hallucinations in prompt outputs. Analyze AI responses for factual inconsistencies, contradictions, and made-up information.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5bf89ffe-4a96-403a-be7c-52b94924c868"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
