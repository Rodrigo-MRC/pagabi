"use client"

import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
// <CHANGE> Added romantic fonts for the love website
import { Dancing_Script, Pacifico } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import "./globals.css"
import type { ReactNode } from "react"

// <CHANGE> Configure romantic fonts
const dancingScript = Dancing_Script({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dancing-script",
})

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-pacifico",
})

export default function ClientLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  const searchParams = useSearchParams()

  return (
    <body
      className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${dancingScript.variable} ${pacifico.variable}`}
    >
      <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
      <Analytics />
    </body>
  )
}
