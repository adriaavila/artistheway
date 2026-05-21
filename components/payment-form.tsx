"use client"

import { useMemo, useState } from "react"
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js"
import type { Appearance, StripeElementsOptions } from "@stripe/stripe-js"
import { Loader2 } from "lucide-react"
import { getStripeClient } from "@/lib/stripe-client"

interface PaymentFormProps {
  clientSecret: string
  amountLabel: string
  returnUrl: string
}

const appearance: Appearance = {
  theme: "stripe",
  variables: {
    colorPrimary: "#294b2f",
    colorBackground: "#fbf7ee",
    colorText: "#142815",
    colorDanger: "#9b1c1c",
    fontFamily: "ui-sans-serif, system-ui, sans-serif",
    borderRadius: "10px",
    spacingUnit: "4px",
  },
  rules: {
    ".Input": {
      border: "1px solid #d8d0bf",
      boxShadow: "none",
      padding: "12px",
    },
    ".Input:focus": {
      border: "1px solid #294b2f",
      boxShadow: "0 0 0 2px rgba(41,75,47,0.15)",
    },
    ".Label": {
      fontSize: "12px",
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      color: "#66705e",
    },
  },
}

export function PaymentForm({ clientSecret, amountLabel, returnUrl }: PaymentFormProps) {
  const stripePromise = useMemo(() => getStripeClient(), [])

  const options: StripeElementsOptions = useMemo(
    () => ({ clientSecret, appearance }),
    [clientSecret]
  )

  return (
    <Elements stripe={stripePromise} options={options}>
      <InnerForm amountLabel={amountLabel} returnUrl={returnUrl} />
    </Elements>
  )
}

function InnerForm({ amountLabel, returnUrl }: { amountLabel: string; returnUrl: string }) {
  const stripe = useStripe()
  const elements = useElements()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!stripe || !elements) {
      setError("Stripe aún no se carga. Recarga la página.")
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      const { error: submitError } = await elements.submit()
      if (submitError) {
        setError(submitError.message ?? "Completa los datos de la tarjeta.")
        setSubmitting(false)
        return
      }

      const finalReturnUrl =
        returnUrl.startsWith("http")
          ? returnUrl
          : `${window.location.origin}${returnUrl}`

      const { error: stripeError } = await stripe.confirmPayment({
        elements,
        confirmParams: { return_url: finalReturnUrl },
      })

      if (stripeError) {
        setError(stripeError.message ?? "No se pudo procesar el pago.")
        setSubmitting(false)
      }
    } catch (err) {
      console.error("[payment-form] confirm error:", err)
      setError(err instanceof Error ? err.message : "Error inesperado.")
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement options={{ layout: "tabs" }} />

      <button
        type="submit"
        disabled={!stripe || submitting}
        className="studio-button studio-button--solid w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>Procesando…</span>
          </>
        ) : (
          <span>Pagar {amountLabel}</span>
        )}
      </button>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <p className="text-[11px] uppercase tracking-[0.18em] text-[#66705e]">
        Pago seguro procesado por Stripe
      </p>
    </form>
  )
}
