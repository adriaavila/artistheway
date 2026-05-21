/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/shop",
        destination: "/#payment-options",
        permanent: false,
      },
      {
        source: "/shop/:path*",
        destination: "/#payment-options",
        permanent: false,
      },
      {
        source: "/artists",
        destination: "/#payment-options",
        permanent: false,
      },
      {
        source: "/paintings",
        destination: "/#payment-options",
        permanent: false,
      },
      {
        source: "/photography",
        destination: "/#payment-options",
        permanent: false,
      },
      {
        source: "/heritage",
        destination: "/#how-it-works",
        permanent: false,
      },
      {
        source: "/about",
        destination: "https://servicioscreativos.online",
        permanent: false,
      },
      {
        source: "/contact",
        destination: "https://servicioscreativos.online/#contacto",
        permanent: false,
      },
      {
        source: "/shipping",
        destination: "/#custom-payment",
        permanent: false,
      },
      {
        source: "/returns",
        destination: "/#custom-payment",
        permanent: false,
      },
      {
        source: "/checkout/:path*",
        destination: "/#payment-options",
        permanent: false,
      },
    ]
  },
}

export default nextConfig
