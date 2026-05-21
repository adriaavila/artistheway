export interface PaymentProduct {
  id: string
  name: string
  price: number
  description: string
  deliveryNote: string
  cta: string
  featured: boolean
  visual: "test" | "deposit" | "digital" | "signature" | "premium"
  category: "payments"
  artist: "Servicios Creativos"
  image: string
}

export interface ProductDetail extends PaymentProduct {
  story: string
  dimensions: string
  materials: string
  availability: "digital"
  artistBio: string
}

export const paymentProducts: PaymentProduct[] = [
  {
    id: "stripe-test-payment",
    name: "Pago de prueba Stripe",
    price: 1,
    description: "Un pago de prueba para validar el flujo de Stripe Checkout.",
    deliveryNote: "Confirmación digital",
    cta: "Probar Stripe Checkout",
    featured: true,
    visual: "test",
    category: "payments",
    artist: "Servicios Creativos",
    image: "/sacred-geometry-abstract.png",
  },
  {
    id: "creative-project-deposit",
    name: "Depósito para proyecto creativo",
    price: 100,
    description: "Un depósito simple para iniciar un proyecto creativo o técnico pequeño con Servicios Creativos.",
    deliveryNote: "Pago de proyecto",
    cta: "Pagar con Stripe",
    featured: true,
    visual: "deposit",
    category: "payments",
    artist: "Servicios Creativos",
    image: "/images/artistheway-bg-sq.jpg",
  },
  {
    id: "custom-digital-work",
    name: "Trabajo digital personalizado",
    price: 250,
    description: "Para arte digital, landing pages, automatizaciones, soporte de diseño o tareas pequeñas de proyecto.",
    deliveryNote: "Entrega digital",
    cta: "Pagar con Stripe",
    featured: true,
    visual: "digital",
    category: "payments",
    artist: "Servicios Creativos",
    image: "/tarija-valley-landscape.png",
  },
  {
    id: "signature-project-payment",
    name: "Pago de proyecto signature",
    price: 500,
    description: "Para una entrega creativa o técnica más amplia, como landing page, automatización, dashboard o experiencia cliente.",
    deliveryNote: "Pago de proyecto",
    cta: "Pagar con Stripe",
    featured: true,
    visual: "signature",
    category: "payments",
    artist: "Servicios Creativos",
    image: "/images/artistheway-hero-bg.png",
  },
  {
    id: "premium-project-payment",
    name: "Pago de proyecto premium",
    price: 1000,
    description: "Para apps avanzadas, automatizaciones, sistemas de IA, experiencias digitales premium o hitos grandes de proyecto.",
    deliveryNote: "Pago de proyecto",
    cta: "Pagar con Stripe",
    featured: true,
    visual: "premium",
    category: "payments",
    artist: "Servicios Creativos",
    image: "/valley-flowers-painting.png",
  },
]

export const products = paymentProducts
export const featuredProducts = paymentProducts

export const productDetails: Record<string, ProductDetail> = Object.fromEntries(
  paymentProducts.map((product) => [
    product.id,
    {
      ...product,
      story: product.description,
      dimensions: "Entrega digital",
      materials: "Servicios digitales por Servicios Creativos",
      availability: "digital",
      artistBio:
        "Servicios Creativos une diseño, código e IA para convertir ideas en productos, automatizaciones y experiencias digitales listas para usar.",
    },
  ])
) as Record<string, ProductDetail>

export const categories = [{ value: "payments", label: "Pagos de proyecto" }]

export const artists = [{ value: "Servicios Creativos", label: "Servicios Creativos" }]

export const priceRanges = [
  { value: "all", label: "Todos los precios" },
  { value: "0-100", label: "$1 - $100" },
  { value: "100-250", label: "$100 - $250" },
  { value: "250-500", label: "$250 - $500" },
  { value: "500-1000", label: "$500 - $1000" },
]

export function getProductById(id: string): ProductDetail | undefined {
  return productDetails[id]
}

export type Product = PaymentProduct
