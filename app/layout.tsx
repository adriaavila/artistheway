import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://art.servicioscreativos.online"),
  title: "Artistheway — Project Payments by Servicios Creativos",
  description:
    "A beautiful way to pay for your project. Secure Stripe payments for digital art, apps, automations, AI systems, landing pages, and creative work by Servicios Creativos.",
  alternates: {
    canonical: "https://art.servicioscreativos.online",
  },
  openGraph: {
    title: "Artistheway — Project Payments by Servicios Creativos",
    description:
      "Project Payments by Servicios Creativos. Secure Stripe payments for digital art, apps, automations, AI systems, landing pages, and creative work.",
    url: "https://art.servicioscreativos.online",
    siteName: "Artistheway",
    type: "website",
    images: [
      {
        url: "/images/artistheway-hero-bg.png",
        width: 1600,
        height: 900,
        alt: "Project Payments by Servicios Creativos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Artistheway — Project Payments by Servicios Creativos",
    description:
      "A beautiful way to pay for your project. Secure Stripe payments by Servicios Creativos.",
    images: ["/images/artistheway-hero-bg.png"],
  },
  icons: {
    icon: [
      {
        url: "/images/artistheway-logo.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/images/artistheway-logo.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/images/artistheway-logo.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}
