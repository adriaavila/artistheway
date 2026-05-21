import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PaymentForm } from "@/components/payment-form"
import { getProductById } from "@/lib/products"
import { getStripe } from "@/lib/stripe"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export const metadata = {
  title: "Pago de proyecto · Creativv",
  robots: { index: false, follow: false },
}

export default async function PayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductById(id)
  if (!product) notFound()

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

  let clientSecret: string | null = null
  let initError: string | null = null

  try {
    const stripe = getStripe()
    const intent = await stripe.paymentIntents.create({
      amount: Math.round(product.price * 100),
      currency: "usd",
      automatic_payment_methods: { enabled: true },
      description: product.name,
      metadata: { productId: product.id },
    })
    clientSecret = intent.client_secret
  } catch (err) {
    initError = err instanceof Error ? err.message : "No se pudo iniciar el pago."
    console.error("[pay] init error:", err)
  }

  const amountLabel = `$${product.price.toLocaleString("en-US")}`
  const returnUrl = `${siteUrl}/checkout/success`

  return (
    <div className="min-h-screen bg-[#f6f1e6] text-[#142815]">
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-16 md:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#66705e] hover:text-[#142815]"
        >
          <ArrowLeft className="size-3.5" /> Inicio
        </Link>

        <header className="mb-10 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-[#66705e]">Link de pago privado</p>
          <h1 className="font-serif text-4xl leading-tight text-[#123018] md:text-5xl">
            Pago de proyecto con <em className="italic">Creativv.</em>
          </h1>
          <p className="max-w-xl text-sm leading-6 text-[#3f463d]">
            Confirma los detalles abajo y completa el pago de forma segura, sin salir de esta página.
          </p>
        </header>

        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr]">
          <aside className="space-y-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#d8d0bf] bg-[#fbf7ee]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl leading-tight text-[#142815]">{product.name}</h2>
              <p className="font-serif text-3xl text-[#294b2f]">{amountLabel}</p>
              <p className="text-sm leading-6 text-[#3f463d]">{product.description}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-[#66705e]">
                {product.deliveryNote}
              </p>
            </div>
          </aside>

          <section className="rounded-2xl border border-[#d8d0bf] bg-[#fbf7ee] p-6 md:p-8">
            {clientSecret ? (
              <PaymentForm
                clientSecret={clientSecret}
                amountLabel={amountLabel}
                returnUrl={returnUrl}
              />
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-red-700">
                  No se pudo iniciar el pago. {initError}
                </p>
                <p className="text-xs text-[#66705e]">
                  Verifica que <code>STRIPE_SECRET_KEY</code> esté configurada en el servidor.
                </p>
              </div>
            )}
          </section>
        </div>

        <p className="mt-10 text-xs text-[#66705e]">
          ¿Dudas? Escríbenos antes de pagar y coordinamos los detalles del proyecto.
        </p>
      </main>
      <Footer />
    </div>
  )
}
