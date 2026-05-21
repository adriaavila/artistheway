export type ProductKind = "art" | "service"

export interface PaymentProduct {
  id: string
  kind: ProductKind
  name: string
  price: number
  description: string
  deliveryNote: string
  cta: string
  featured: boolean
  visual: "test" | "deposit" | "digital" | "signature" | "premium" | "art"
  category: "art" | "payments"
  artist: string
  image: string
}

export interface ProductDetail extends PaymentProduct {
  story: string
  dimensions: string
  materials: string
  availability: "digital"
  artistBio: string
}

export const artProducts: PaymentProduct[] = [
  {
    id: "art-atardecer-andino",
    kind: "art",
    name: "Atardecer Andino",
    price: 24,
    description: "Pintura digital en alta resolución. Atardecer sobre la cordillera, tonos cálidos sobre azul profundo.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar arte digital",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Servicios Creativos",
    image: "/andean-sunset-oil.png",
  },
  {
    id: "art-flores-del-valle",
    kind: "art",
    name: "Flores del Valle",
    price: 18,
    description: "Composición botánica de los valles de Tarija. Para imprimir o usar como wallpaper.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar arte digital",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Servicios Creativos",
    image: "/valley-flowers-painting.png",
  },
  {
    id: "art-paisaje-tarija",
    kind: "art",
    name: "Paisaje de Tarija",
    price: 24,
    description: "Paisaje del valle a la hora dorada. Print-ready hasta 24x36 pulgadas.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar arte digital",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Servicios Creativos",
    image: "/tarija-valley-landscape.png",
  },
  {
    id: "art-geometria-sagrada",
    kind: "art",
    name: "Geometría Sagrada",
    price: 18,
    description: "Patrón abstracto generado para meditación, estudios o fondos minimalistas.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar arte digital",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Servicios Creativos",
    image: "/sacred-geometry-abstract.png",
  },
  {
    id: "art-vuelo-condor",
    kind: "art",
    name: "Vuelo del Cóndor",
    price: 28,
    description: "Pieza de pintura simbólica del cóndor andino sobre los picos nevados.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar arte digital",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Servicios Creativos",
    image: "/condor-flight-painting.png",
  },
  {
    id: "art-espiritu-montana",
    kind: "art",
    name: "Espíritu de Montaña",
    price: 22,
    description: "Estudio escultórico digital. Render limpio con luz natural.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar arte digital",
    featured: false,
    visual: "art",
    category: "art",
    artist: "Servicios Creativos",
    image: "/mountain-spirit-sculpture.png",
  },
]

export const serviceProducts: PaymentProduct[] = [
  {
    id: "stripe-test-payment",
    kind: "service",
    name: "Pago de prueba Stripe",
    price: 1,
    description: "Un pago de prueba para validar el flujo de Stripe Checkout.",
    deliveryNote: "Confirmación digital",
    cta: "Probar Stripe Checkout",
    featured: false,
    visual: "test",
    category: "payments",
    artist: "Servicios Creativos",
    image: "/sacred-geometry-abstract.png",
  },
  {
    id: "creative-project-deposit",
    kind: "service",
    name: "Depósito para proyecto creativo",
    price: 100,
    description: "Un depósito simple para iniciar un proyecto creativo o técnico con Servicios Creativos.",
    deliveryNote: "Pago de proyecto",
    cta: "Pagar con Stripe",
    featured: false,
    visual: "deposit",
    category: "payments",
    artist: "Servicios Creativos",
    image: "/images/artistheway-bg-sq.jpg",
  },
  {
    id: "custom-digital-work",
    kind: "service",
    name: "Trabajo digital personalizado",
    price: 250,
    description: "Para arte digital, landing pages, automatizaciones, soporte de diseño o tareas pequeñas de proyecto.",
    deliveryNote: "Entrega digital",
    cta: "Pagar con Stripe",
    featured: false,
    visual: "digital",
    category: "payments",
    artist: "Servicios Creativos",
    image: "/tarija-valley-landscape.png",
  },
  {
    id: "signature-project-payment",
    kind: "service",
    name: "Pago de proyecto signature",
    price: 500,
    description: "Para una entrega creativa o técnica más amplia, como landing page, automatización, dashboard o experiencia cliente.",
    deliveryNote: "Pago de proyecto",
    cta: "Pagar con Stripe",
    featured: false,
    visual: "signature",
    category: "payments",
    artist: "Servicios Creativos",
    image: "/images/artistheway-hero-bg.png",
  },
  {
    id: "premium-project-payment",
    kind: "service",
    name: "Pago de proyecto premium",
    price: 1000,
    description: "Para apps avanzadas, automatizaciones, sistemas de IA, experiencias digitales premium o hitos grandes de proyecto.",
    deliveryNote: "Pago de proyecto",
    cta: "Pagar con Stripe",
    featured: false,
    visual: "premium",
    category: "payments",
    artist: "Servicios Creativos",
    image: "/valley-flowers-painting.png",
  },
]

export const paymentProducts: PaymentProduct[] = [...artProducts, ...serviceProducts]
export const products = paymentProducts
export const featuredProducts = artProducts

export const productDetails: Record<string, ProductDetail> = Object.fromEntries(
  paymentProducts.map((product) => [
    product.id,
    {
      ...product,
      story: product.description,
      dimensions: "Entrega digital",
      materials:
        product.kind === "art"
          ? "Arte digital por Servicios Creativos"
          : "Servicios digitales por Servicios Creativos",
      availability: "digital",
      artistBio:
        "Servicios Creativos une diseño, código e IA para convertir ideas en productos, automatizaciones y experiencias digitales listas para usar.",
    },
  ])
) as Record<string, ProductDetail>

export const categories = [
  { value: "art", label: "Arte digital" },
  { value: "payments", label: "Pagos de proyecto" },
]

export const artists = [{ value: "Servicios Creativos", label: "Servicios Creativos" }]

export const priceRanges = [
  { value: "all", label: "Todos los precios" },
  { value: "0-25", label: "$0 - $25" },
  { value: "25-50", label: "$25 - $50" },
  { value: "50-100", label: "$50 - $100" },
]

export function getProductById(id: string): ProductDetail | undefined {
  return productDetails[id]
}

export type Product = PaymentProduct
