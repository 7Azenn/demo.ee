"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react"
import { siteConfig } from "@/lib/data/site-config"
import { EASE_GENTLE } from "./motion-primitives"

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

type SubmissionStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; text: string }
  | { type: "not-configured"; text: string }
  | { type: "error"; text: string }

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion()
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmissionStatus>({ type: "idle" })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const syncFromSearch = () => {
      const params = new URLSearchParams(window.location.search)
      const subjectParam = params.get("subject")
      if (subjectParam) {
        setForm((prev) => ({ ...prev, subject: subjectParam }))
      }
    }

    syncFromSearch()

    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<{ subject?: string }>
      const prefillSubject = customEvent.detail?.subject
      if (prefillSubject) {
        setForm((prev) => ({ ...prev, subject: prefillSubject }))
        setErrors((prev) => ({ ...prev, subject: undefined }))
      }
    }

    window.addEventListener("elite-electra:contact-prefill", handlePrefill)
    window.addEventListener("popstate", syncFromSearch)
    return () => {
      window.removeEventListener("elite-electra:contact-prefill", handlePrefill)
      window.removeEventListener("popstate", syncFromSearch)
    }
  }, [])

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters)."
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address."
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject (at least 3 characters)."
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters."
    }
    return nextErrors
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: "error",
        text: "Please fix the highlighted fields before submitting.",
      })
      return
    }

    setStatus({ type: "submitting" })

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (response.ok && data.delivered) {
        setStatus({
          type: "success",
          text: data.message || "Message sent successfully.",
        })
        setForm({ name: "", email: "", subject: "", message: "" })
        return
      }

      if (data.code === "NO_BACKEND_CONFIGURED") {
        setStatus({
          type: "not-configured",
          text: data.error,
        })
        return
      }

      setStatus({
        type: "error",
        text: data.error || "Unable to submit message. Please check your details.",
      })
    } catch {
      setStatus({
        type: "error",
        text: "Network error while validating your message. Please try again.",
      })
    }
  }

  const copyFormattedMessage = async () => {
    const text = `To: ${siteConfig.clubName} (${siteConfig.contact.email})\nFrom: ${form.name} <${form.email}>\nSubject: ${form.subject}\n\n${form.message}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    form.subject || "Elite Electra Inquiry",
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
  )}`

  return (
    <section
      id="contact"
      className="relative border-t border-white/5 bg-[#101827] py-12 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12">
          {/* Left: Official Club Contact Info */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/25 bg-[#141F30] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#00D4FF] uppercase">
              Contact Us
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#F4F7FC] sm:mt-4 sm:text-4xl">
              LET&apos;S CONNECT{" "}
              <span className="text-[#00D4FF]">AND CREATE.</span>
            </h2>
            <p className="mt-3 hidden text-base leading-relaxed text-[#9AA9BC] sm:mt-4 sm:block">
              Reach out to collaborate on technical builds, join Elite Electra, propose a
              workshop, or connect with the Department of Electrical and Electronics
              Engineering.
            </p>

            <div className="mt-5 space-y-3 sm:mt-8 sm:space-y-4">
              <div className="rounded-2xl border border-[#00D4FF]/15 bg-[#141F30] p-3.5 sm:p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#080D18] text-[#00D4FF]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-[#F4F7FC]">
                      {siteConfig.clubName}
                    </p>
                    <p className="mt-0.5 text-sm text-[#9AA9BC]">
                      {siteConfig.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9AA9BC]/85">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#00D4FF]/15 bg-[#141F30] p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#080D18] text-[#00D4FF]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-[#9AA9BC] uppercase">
                      Official Club Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-1 block break-all text-sm font-medium text-[#F4F7FC] transition-colors hover:text-[#00D4FF]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {siteConfig.contact.phone && (
                <div className="rounded-2xl border border-[#00D4FF]/15 bg-[#141F30] p-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#080D18] text-[#00D4FF]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-wider text-[#9AA9BC] uppercase">
                        Phone
                      </p>
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                        className="mt-1 block text-sm font-medium text-[#F4F7FC] transition-colors hover:text-[#00D4FF]"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Social Links */}
              <div className="grid gap-3 sm:grid-cols-2">
                {siteConfig.socials.instagram.href && (
                  <a
                    href={siteConfig.socials.instagram.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#00D4FF]/20 bg-[#141F30] px-4 py-3 text-sm font-medium text-[#F4F7FC] transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
                  >
                    <span className="inline-flex items-center gap-2.5 truncate">
                      <Instagram className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                      <span className="truncate">{siteConfig.socials.instagram.handle}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                )}

                {siteConfig.socials.linkedin.href && (
                  <a
                    href={siteConfig.socials.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#00D4FF]/20 bg-[#141F30] px-4 py-3 text-sm font-medium text-[#F4F7FC] transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-[#00D4FF]" />
                      <span>{siteConfig.socials.linkedin.handle}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#00D4FF]/20 bg-[#141F30] p-4 shadow-xl sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wider text-[#F4F7FC] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#080D18] px-4 py-3 text-sm text-[#F4F7FC] placeholder:text-[#9AA9BC]/50 focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-wider text-[#F4F7FC] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#080D18] px-4 py-3 text-sm text-[#F4F7FC] placeholder:text-[#9AA9BC]/50 focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold tracking-wider text-[#F4F7FC] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="e.g., Club Membership Inquiry, Workshop Proposal, Project Collaboration"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }))
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#080D18] px-4 py-3 text-sm text-[#F4F7FC] placeholder:text-[#9AA9BC]/50 focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold tracking-wider text-[#F4F7FC] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your branch, year, or what you would like to build or ask..."
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#080D18] px-4 py-3 text-sm text-[#F4F7FC] placeholder:text-[#9AA9BC]/50 focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Feedback Banner */}
              <AnimatePresence mode="wait">
                {status.type === "success" && (
                  <motion.div
                    key="status-success"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE_GENTLE }}
                    role="status"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{status.text}</span>
                  </motion.div>
                )}

                {status.type === "error" && (
                  <motion.div
                    key="status-error"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE_GENTLE }}
                    role="alert"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{status.text}</span>
                  </motion.div>
                )}

                {status.type === "not-configured" && (
                  <motion.div
                    key="status-not-configured"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE_GENTLE }}
                    role="status"
                    className="mt-5 rounded-xl border border-[#00D4FF]/35 bg-[#080D18] p-4 text-xs leading-relaxed text-[#9AA9BC]"
                  >
                    <div className="flex items-start gap-2.5 text-[#F4F7FC]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                      <p>{status.text}</p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2.5 pl-6">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#00D4FF]/40 bg-[#141F30] px-3 py-1.5 font-semibold text-[#00D4FF] hover:bg-[#00D4FF]/10"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open Email Draft
                      </a>
                      <button
                        type="button"
                        onClick={copyFormattedMessage}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#141F30] px-3 py-1.5 font-semibold text-[#F4F7FC] hover:border-[#00D4FF]/40"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copied ? "Copied!" : "Copy Message"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#3678FF] px-6 py-3.5 text-sm font-semibold text-[#080D18] shadow-[0_0_24px_rgba(0,212,255,0.28)] transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status.type === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
