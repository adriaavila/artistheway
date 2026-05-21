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
    id: "art-iglesia-roja",
    kind: "art",
    name: "Iglesia Roja",
    price: 24,
    description: "Iglesia y plaza sobre el valle, paleta cálida y geometría cubista. Edición digital lista para imprimir.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar pieza",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Creativv",
    image: "/art/iglesia-roja.svg",
  },
  {
    id: "art-vinedo-amanecer",
    kind: "art",
    name: "Viñedo al Amanecer",
    price: 22,
    description: "Hileras de viñedo perspectiva, sol naciente y montañas violetas. Composición vibrante para pared.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar pieza",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Creativv",
    image: "/art/vinedo-amanecer.svg",
  },
  {
    id: "art-rio-plata",
    kind: "art",
    name: "Río de Plata",
    price: 26,
    description: "Río atravesando dos colinas, pueblo blanco y techos rojos. Estudio sereno en gris azulado.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar pieza",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Creativv",
    image: "/art/rio-plata.svg",
  },
  {
    id: "art-cordillera-violeta",
    kind: "art",
    name: "Cordillera Violeta",
    price: 24,
    description: "Picos en capas con nieve, cielo coral y viñedos al pie. Versión digital de la cordillera.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar pieza",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Creativv",
    image: "/art/cordillera-violeta.svg",
  },
  {
    id: "art-pueblo-blanco",
    kind: "art",
    name: "Pueblo Blanco",
    price: 22,
    description: "Casas blancas con techos terracota agrupadas, vista frontal con campo de viñedo abajo.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar pieza",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Creativv",
    image: "/art/pueblo-blanco.svg",
  },
  {
    id: "art-atardecer-valle",
    kind: "art",
    name: "Atardecer en el Valle",
    price: 28,
    description: "Sol de fuego sobre la cordillera, río reflejando el cielo. Pieza signature de la galería.",
    deliveryNote: "Descarga digital · JPG 300 DPI",
    cta: "Comprar pieza",
    featured: true,
    visual: "art",
    category: "art",
    artist: "Creativv",
    image: "/art/atardecer-valle.svg",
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
    artist: "Creativv",
    image: "/sacred-geometry-abstract.png",
  },
  {
    id: "creative-project-deposit",
    kind: "service",
    name: "Depósito para proyecto creativo",
    price: 100,
    description: "Un depósito simple para iniciar un proyecto creativo o técnico con Creativv.",
    deliveryNote: "Pago de proyecto",
    cta: "Pagar con Stripe",
    featured: false,
    visual: "deposit",
    category: "payments",
    artist: "Creativv",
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
    artist: "Creativv",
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
    artist: "Creativv",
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
    artist: "Creativv",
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
          ? "Arte digital por Creativv"
          : "Servicios digitales por Creativv",
      availability: "digital",
      artistBio:
        "Creativv une diseño, código e IA para convertir ideas en productos, automatizaciones y experiencias digitales listas para usar.",
    },
  ])
) as Record<string, ProductDetail>

export const categories = [
  { value: "art", label: "Arte digital" },
  { value: "payments", label: "Pagos de proyecto" },
]

export const artists = [{ value: "Creativv", label: "Creativv" }]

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
