export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://demoee-git-main-7azenn.vercel.app"

export interface SocialLink {
  label: string
  href: string | null
  handle: string
}

export const siteConfig = {
  clubName: "ELITE ELECTRA",
  shortName: "EE",
  department: "Electrical and Electronics Engineering (EEE)",
  institution: "RVS College of Engineering and Technology",
  institutionShort: "RVSCET",
  location: "Jamshedpur, Jharkhand, India",
  tagline: "Empowering Ideas, Energising Innovations.",
  footerMotto: "Designed to Empower Ideas. Built to Energise Innovations.",
  description:
    "Official website of Elite Electra, the Electrical and Electronics Engineering (EEE) student club at RVS College of Engineering and Technology, Jamshedpur. Empowering Ideas, Energising Innovations.",
  // Optional external registration URL (e.g. Google Form). When null, routes to /contact.
  membershipRegistrationUrl: null as string | null,
  contact: {
    // Configure NEXT_PUBLIC_CLUB_EMAIL / NEXT_PUBLIC_CLUB_PHONE in deployment env when available
    email: process.env.NEXT_PUBLIC_CLUB_EMAIL || "contact@eliteelectra.rvscet.edu.in",
    phone: process.env.NEXT_PUBLIC_CLUB_PHONE || null,
    officeLocation:
      "Department of EEE, RVS College of Engineering & Technology, Jamshedpur, Jharkhand, India",
  },
  socials: {
    instagram: {
      label: "Instagram",
      href: "https://www.instagram.com/eliteelectra.rvscet",
      handle: "@eliteelectra.rvscet",
    } satisfies SocialLink,
    linkedin: {
      label: "LinkedIn",
      href: null,
      handle: "Elite Electra — RVSCET",
    } satisfies SocialLink,
  },
  navLinks: [
    { label: "Home", href: "/", id: "home" },
    { label: "About", href: "/about", id: "about" },
    { label: "Domains", href: "/domains", id: "domains" },
    { label: "Projects", href: "/projects", id: "projects" },
    { label: "Events", href: "/events", id: "events" },
    { label: "Team", href: "/team", id: "team" },
    { label: "Contact", href: "/contact", id: "contact" },
  ],
} as const
