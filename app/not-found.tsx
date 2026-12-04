import Link from "next/link"
import { ArrowLeft, Cpu } from "lucide-react"
import { Navbar } from "@/components/elite-electra/navbar"
import { Footer } from "@/components/elite-electra/footer"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080D18] text-[#F4F7FC]">
      <Navbar isSubPage />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pt-28 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-circuit-grid opacity-55"
        />

        <div className="relative z-10 max-w-lg rounded-3xl border border-[#00D4FF]/25 bg-[#101827]/90 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00D4FF]/35 bg-[#141F30] text-[#00D4FF]">
            <Cpu className="h-8 w-8" />
          </div>

          <p className="mt-6 font-mono text-xs font-semibold tracking-[0.25em] text-[#00D4FF] uppercase">
            Error 404 // Open Circuit
          </p>

          <h1 className="mt-3 font-heading text-3xl font-bold text-[#F4F7FC] sm:text-4xl">
            Signal Route Not Found
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[#9AA9BC] sm:text-base">
            The page you requested does not exist on the Elite Electra portal. Return to
            the main circuit to explore our domains, projects, and events.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#3678FF] px-6 py-3 text-sm font-semibold text-[#080D18] transition-all hover:brightness-110"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
