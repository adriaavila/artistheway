import { NextResponse } from "next/server"

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Digital project delivery is coordinated after payment by email, private link, workspace, or the agreed delivery channel.",
    },
    { status: 410 }
  )
}
