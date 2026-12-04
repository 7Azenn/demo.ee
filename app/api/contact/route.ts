import { NextResponse } from "next/server"

interface ContactPayload {
  name?: unknown
  email?: unknown
  subject?: unknown
  message?: unknown
}

const ALLOWED_KEYS = new Set(["name", "email", "subject", "message"])
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_BODY_BYTES = 16 * 1024

// Sliding-window rate limiter (best-effort in-memory per instance: 5 req / 60s per IP)
const RATE_WINDOW_MS = 60_000
const RATE_MAX_REQUESTS = 5
const rateMap = new Map<string, number[]>()

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0].trim().slice(0, 64)
  }
  return request.headers.get("x-real-ip")?.trim().slice(0, 64) || "unknown"
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now()
  const recent = (rateMap.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS)
  if (recent.length >= RATE_MAX_REQUESTS) {
    const oldest = recent[0]
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000))
    rateMap.set(ip, recent)
    return { allowed: false, retryAfterSec }
  }
  recent.push(now)
  rateMap.set(ip, recent)

  // Bound map size to prevent memory growth
  if (rateMap.size > 1000) {
    const firstKey = rateMap.keys().next().value
    if (firstKey) rateMap.delete(firstKey)
  }
  return { allowed: true, retryAfterSec: 0 }
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return ""
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen)
}

function neutralizeFormulaPrefix(text: string): string {
  return /^[=+\-@]/.test(text) ? `'${text}` : text
}

export async function POST(request: Request) {
  const ip = getClientIp(request)
  const rate = checkRateLimit(ip)
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a minute before trying again." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    )
  }

  const contentType = request.headers.get("content-type") ?? ""
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Unsupported content type. Expected application/json." },
      { status: 415 },
    )
  }

  let rawText: string
  try {
    rawText = await request.text()
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to read request payload." },
      { status: 400 },
    )
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Request payload is too large." },
      { status: 413 },
    )
  }

  let body: ContactPayload
  try {
    const parsed = JSON.parse(rawText)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, error: "Invalid request structure." },
        { status: 400 },
      )
    }
    for (const key of Object.keys(parsed)) {
      if (!ALLOWED_KEYS.has(key)) {
        return NextResponse.json(
          { ok: false, error: "Unexpected field in contact request." },
          { status: 400 },
        )
      }
    }
    body = parsed as ContactPayload
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    )
  }

  const name = sanitizeText(body.name, 100)
  const email = sanitizeText(body.email, 160).toLowerCase()
  const subject = sanitizeText(body.subject, 150)
  const message = sanitizeText(body.message, 2000)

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

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim()
  if (webhookUrl) {
    let parsedWebhook: URL
    try {
      parsedWebhook = new URL(webhookUrl)
      if (parsedWebhook.protocol !== "https:") {
        throw new Error("HTTPS required")
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          error: "Contact delivery service is misconfigured. Please contact the club via email.",
        },
        { status: 500 },
      )
    }

    try {
      const upstream = await fetch(parsedWebhook.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          club: "ELITE ELECTRA",
          name: neutralizeFormulaPrefix(name),
          email,
          subject: neutralizeFormulaPrefix(subject),
          message: neutralizeFormulaPrefix(message),
          submittedAt: new Date().toISOString(),
        }),
      })

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            error: "Unable to deliver your message right now. Please try again later.",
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
          error: "Unable to reach the contact delivery service.",
        },
        { status: 502 },
      )
    }
  }

  return NextResponse.json(
    {
      ok: false,
      delivered: false,
      code: "NO_BACKEND_CONFIGURED",
      error:
        "Validation passed, but no email or webhook backend is configured on this deployment yet. Use Open Email Draft or Copy Message below to reach the club directly.",
    },
    { status: 501 },
  )
}
