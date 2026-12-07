import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Ember } from "@/lib/font"
import { Providers } from "@/components/Providers"

export const metadata: Metadata = {
  title: "Project AURA - Amazon-like E-commerce Platform",
  description: "AI-powered product authenticity and trust scoring system",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${Ember.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
