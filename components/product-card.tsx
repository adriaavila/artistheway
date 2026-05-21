"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Loader2 } from "lucide-react"
import type { PaymentProduct } from "@/lib/products"

interface ProductCardProps {
  product: PaymentProduct
}

export function ProductCard({ product }: ProductCardProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleCheckout() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      })
      const raw = await res.text()
      let data: { url?: string; error?: string } = {}
      try {
        data = JSON.parse(raw)
      } catch {
        throw new Error(`Respuesta inválida del servidor (${res.status}). ${raw.slice(0, 120)}`)
      }
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? `No se pudo iniciar el pago (${res.status}).`)
      }
      window.location.href = data.url
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error inesperado.")
      setLoading(false)
    }
  }

  const isArt = product.kind === "art"

  return (
    <article className="payment-card group">
      {isArt ? (
        <div className="payment-card__art payment-card__art--image">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div className={`payment-card__art payment-card__art--${product.visual}`} aria-hidden="true">
          <span className="payment-card__sun" />
          <span className="payment-card__stone payment-card__stone--one" />
          <span className="payment-card__stone payment-card__stone--two" />
          <span className="payment-card__line" />
        </div>
      )}

      <div className="payment-card__body">
        <div className="space-y-3">
          <div className="space-y-2">
            <h3 className="font-serif text-[1.35rem] leading-tight text-[#142815]">{product.name}</h3>
            <p className="font-serif text-3xl leading-none text-[#294b2f]">${product.price}</p>
          </div>
          <p className="max-w-[34rem] text-sm leading-relaxed text-[#3f463d]">{product.description}</p>
        </div>

        <div className="flex flex-col gap-4 pt-3">
          <p className="text-xs uppercase tracking-[0.18em] text-[#66705e]">{product.deliveryNote}</p>
          <button
            type="button"
            onClick={handleCheckout}
            disabled={loading}
            className="studio-button studio-button--outline min-w-[13rem] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{loading ? "Redirigiendo…" : product.cta}</span>
            {loading ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="size-4" aria-hidden="true" />
            )}
          </button>
          {error && <p className="text-xs text-red-700">{error}</p>}
        </div>
      </div>
    </article>
  )
}
