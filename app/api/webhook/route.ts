import { NextResponse } from "next/server"

export async function POST() {
  return NextResponse.json(
    {
      received: false,
      message:
        "Webhook processing is not used by this Payment Link storefront. Configure Stripe webhooks only when replacing direct links with server-created sessions.",
    },
    { status: 410 }
  )
}
