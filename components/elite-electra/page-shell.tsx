import type React from "react"
import { ScrollChrome } from "./scroll-chrome"
import { Navbar } from "./navbar"
import { Footer } from "./footer"

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#080D18] text-[#F4F7FC]">
      <ScrollChrome />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
