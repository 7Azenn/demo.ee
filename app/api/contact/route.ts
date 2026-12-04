import { NextResponse } from "next/server"

interface ContactPayload {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let body: ContactPayload

  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    )
  }

  const name = (body.name ?? "").trim()
  const email = (body.email ?? "").trim()
  const subject = (body.subject ?? "").trim()
  const message = (body.message ?? "").trim()

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name (at least 2 characters)." },
      { status: 400 },
    )
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    )
  }
  if (subject.length < 3) {
    return NextResponse.json(
      { ok: false, error: "Please enter a subject (at least 3 characters)." },
      { status: 400 },
    )
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message of at least 10 characters." },
      { status: 400 },
    )
  }

  // Only report real delivery when a backend webhook / mail service is configured.
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          club: "ELITE ELECTRA",
          name,
          email,
          subject,
          message,
          submittedAt: new Date().toISOString(),
        }),
      })

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            error: "The configured contact delivery endpoint returned an error. Please try again later.",
          },
          { status: 502 },
        )
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: "Your message has been delivered to Elite Electra.",
      })
    } catch {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          error: "Unable to reach the configured contact delivery service.",
        },
        { status: 502 },
      )
    }
  }

  // Honest response when no email/webhook backend is configured yet
  return NextResponse.json(
    {
      ok: false,
      delivered: false,
      code: "NO_BACKEND_CONFIGURED",
      error:
        "Validation passed, but no live email or webhook backend (CONTACT_WEBHOOK_URL) is configured on this deployment yet. Use the email draft or copy buttons below to reach the club directly.",
    },
    { status: 501 },
  )
}
