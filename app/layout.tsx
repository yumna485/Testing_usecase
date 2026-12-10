import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    template: "%s | WebPredictors Studio",
    default: "WebPredictors Studio — SaaS & MVP Development for International Founders",
  },
  description:
    "We build and launch revenue-ready SaaS products, MVPs, and AI-powered web applications for founders across the US, UK, and Europe. From idea to launch in 2–4 weeks.",
  metadataBase: new URL("https://webpredictors.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://webpredictors.com",
    siteName: "WebPredictors Studio",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}