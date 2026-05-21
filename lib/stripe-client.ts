"use client"

import { loadStripe, type Stripe } from "@stripe/stripe-js"

let promise: Promise<Stripe | null> | null = null

export function getStripeClient(): Promise<Stripe | null> {
  if (!promise) {
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    if (!key) {
      console.error("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY no configurada.")
      return Promise.resolve(null)
    }
    promise = loadStripe(key)
  }
  return promise
}
