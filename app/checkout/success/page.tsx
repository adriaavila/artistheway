import Link from "next/link"
import { CheckCircle2, XCircle, Clock } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { getStripe } from "@/lib/stripe"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

type Status = "succeeded" | "processing" | "failed" | "unknown"

interface SearchParams {
  payment_intent?: string
  redirect_status?: string
  session_id?: string
}

async function resolveStatus(params: SearchParams): Promise<{
  status: Status
  amount?: number
  currency?: string
  email?: string
  id?: string
}> {
  const pi = params.payment_intent
  if (!pi) {
    if (params.redirect_status === "succeeded") return { status: "succeeded" }
    return { status: "unknown" }
  }

  try {
    const intent = await getStripe().paymentIntents.retrieve(pi, {
      expand: ["latest_charge"],
    })
    const charge =
      typeof intent.latest_charge === "string" ? null : intent.latest_charge
    const status: Status =
      intent.status === "succeeded"
        ? "succeeded"
        : intent.status === "processing"
          ? "processing"
          : "failed"
    return {
      status,
      amount: intent.amount,
      currency: intent.currency,
      email: charge?.billing_details?.email ?? undefined,
      id: intent.id,
    }
  } catch (err) {
    console.error("[success] retrieve error:", err)
    return { status: "unknown" }
  }
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const result = await resolveStatus(params)

  const amountLabel =
    result.amount != null && result.currency
      ? `${(result.amount / 100).toLocaleString("en-US", {
          style: "currency",
          currency: result.currency.toUpperCase(),
        })}`
      : null

  const { icon, title, message } = (() => {
    switch (result.status) {
      case "succeeded":
        return {
          icon: <CheckCircle2 className="size-12 text-[#294b2f]" aria-hidden="true" />,
          title: "Pago confirmado",
          message: "Gracias. Te escribiremos pronto para coordinar los detalles del proyecto.",
        }
      case "processing":
        return {
          icon: <Clock className="size-12 text-[#a07a2c]" aria-hidden="true" />,
          title: "Pago en proceso",
          message: "Tu pago se está procesando. Recibirás confirmación por correo.",
        }
      case "failed":
        return {
          icon: <XCircle className="size-12 text-red-700" aria-hidden="true" />,
          title: "El pago no se completó",
          message: "Puedes intentarlo nuevamente desde el link original.",
        }
      default:
        return {
          icon: <CheckCircle2 className="size-12 text-[#294b2f]" aria-hidden="true" />,
          title: "Gracias",
          message: "Si el pago se completó, recibirás confirmación por correo.",
        }
    }
  })()

  return (
    <div className="min-h-screen bg-[#f6f1e6] text-[#142815]">
      <Header />
      <main className="mx-auto max-w-2xl px-5 py-20 md:px-8">
        <div className="space-y-6 rounded-2xl border border-[#d8d0bf] bg-[#fbf7ee] p-8 md:p-12">
          {icon}
          <div className="space-y-3">
            <h1 className="font-serif text-3xl leading-tight text-[#123018] md:text-4xl">
              {title}
            </h1>
            <p className="text-sm leading-6 text-[#3f463d]">{message}</p>
          </div>

          {(amountLabel || result.email || result.id) && (
            <dl className="space-y-2 border-t border-[#d8d0bf] pt-5 text-sm text-[#3f463d]">
              {amountLabel && (
                <div className="flex justify-between gap-4">
                  <dt className="text-xs uppercase tracking-[0.18em] text-[#66705e]">Monto</dt>
                  <dd>{amountLabel}</dd>
                </div>
              )}
              {result.email && (
                <div className="flex justify-between gap-4">
                  <dt className="text-xs uppercase tracking-[0.18em] text-[#66705e]">Correo</dt>
                  <dd>{result.email}</dd>
                </div>
              )}
              {result.id && (
                <div className="flex justify-between gap-4">
                  <dt className="text-xs uppercase tracking-[0.18em] text-[#66705e]">Referencia</dt>
                  <dd className="font-mono text-xs">{result.id}</dd>
                </div>
              )}
            </dl>
          )}

          <Link
            href="/"
            className="studio-button studio-button--outline inline-flex"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
