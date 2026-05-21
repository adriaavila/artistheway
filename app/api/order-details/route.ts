import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json(
    {
      success: false,
      error:
        "Order lookup is not available because payments are completed through direct Stripe Payment Links.",
    },
    { status: 410 }
  )
}
