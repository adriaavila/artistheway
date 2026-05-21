import { NextResponse } from "next/server"
import Stripe from "stripe"
import { getProductById } from "@/lib/products"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  try {
    const secret = process.env.STRIPE_SECRET_KEY
    if (!secret) {
      return NextResponse.json(
        { error: "STRIPE_SECRET_KEY no configurada en el servidor." },
        { status: 500 }
      )
    }

    const { productId } = (await request.json()) as { productId?: string }
    if (!productId) {
      return NextResponse.json({ error: "productId requerido." }, { status: 400 })
    }

    const product = getProductById(productId)
    if (!product) {
      return NextResponse.json({ error: "Producto no encontrado." }, { status: 404 })
    }

    const origin =
      request.headers.get("origin") ??
      process.env.NEXT_PUBLIC_SITE_URL ??
      "http://localhost:3000"

    const stripe = new Stripe(secret)

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(product.price * 100),
            product_data: {
              name: product.name,
              description: product.description,
              images: product.image ? [new URL(product.image, origin).toString()] : undefined,
            },
          },
        },
      ],
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?canceled=1`,
      metadata: { productId: product.id },
    })

    if (!session.url) {
      return NextResponse.json({ error: "Stripe no devolvió URL." }, { status: 502 })
    }

    return NextResponse.json({ url: session.url })
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error desconocido."
    console.error("[checkout] error:", err)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
