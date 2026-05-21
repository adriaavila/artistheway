import Link from "next/link"
import { ArrowLeft, ShieldCheck } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { serviceProducts } from "@/lib/products"

export const metadata = {
  title: "Pagos freelance · Creativv",
  description: "Opciones de pago para proyectos freelance con Creativv via Stripe.",
  robots: { index: false, follow: false },
}

export default function FreelancePage() {
  return (
    <div className="min-h-screen bg-[#f6f1e6] text-[#142815]">
      <Header />
      <main className="mx-auto max-w-[1500px] px-5 py-14 md:px-8 md:py-20">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#66705e] hover:text-[#142815]"
        >
          <ArrowLeft className="size-3.5" /> Galería
        </Link>

        <header className="mb-12 max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.22em] text-[#66705e]">Pagos freelance · Creativv</p>
          <h1 className="font-serif text-4xl leading-tight text-[#123018] md:text-6xl">
            Pagos de proyecto para <em className="italic">clientes Creativv.</em>
          </h1>
          <p className="text-base leading-7 text-[#3f463d] md:text-lg">
            Esta sección es para clientes con proyectos freelance activos: depósitos, hitos y entregas. Cada
            opción abre Stripe Checkout directo, con confirmación inmediata por email.
          </p>
          <p className="inline-flex items-center gap-2 text-xs text-[#66705e]">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Pagos seguros procesados por Stripe.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-14 max-w-2xl rounded-2xl border border-[#c9c0ad] bg-[#f1eadc] p-6 md:p-8">
          <h2 className="font-serif text-2xl text-[#142815]">¿Necesitas un monto personalizado?</h2>
          <p className="mt-3 text-sm leading-6 text-[#3f463d]">
            Para hitos específicos, retainers mensuales o paquetes a medida puedo generar un link privado de
            Stripe Checkout con el importe exacto.
          </p>
          <a
            href="mailto:hola@creativv.studio?subject=Link%20Stripe%20personalizado"
            className="studio-button studio-button--solid mt-5"
          >
            Solicitar link personalizado
          </a>
        </div>
      </main>
      <Footer />
    </div>
  )
}
