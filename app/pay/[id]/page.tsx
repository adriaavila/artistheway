import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { getProductById } from "@/lib/products"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Pago de proyecto · Servicios Creativos",
  robots: { index: false, follow: false },
}

export default async function PayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductById(id)
  if (!product) notFound()

  return (
    <div className="min-h-screen bg-[#f6f1e6] text-[#142815]">
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#66705e] hover:text-[#142815]"
        >
          <ArrowLeft className="size-3.5" /> Inicio
        </Link>

        <header className="mb-8 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-[#66705e]">Link de pago privado</p>
          <h1 className="font-serif text-4xl leading-tight text-[#123018] md:text-5xl">
            Pago de proyecto con <em className="italic">Servicios Creativos.</em>
          </h1>
          <p className="max-w-xl text-sm leading-6 text-[#3f463d]">
            Esta página fue compartida contigo directamente. Confirma los detalles abajo y completa el pago de
            forma segura con Stripe.
          </p>
        </header>

        <div className="max-w-md">
          <ProductCard product={product} />
        </div>

        <p className="mt-10 text-xs text-[#66705e]">
          ¿Dudas? Escríbenos antes de pagar y coordinamos los detalles del proyecto.
        </p>
      </main>
      <Footer />
    </div>
  )
}
