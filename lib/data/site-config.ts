export interface SocialLink {
  label: string
  href: string | null
  placeholderHandle: string
  isPlaceholder: boolean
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
  // Set an external registration form URL (e.g. Google Form) when available.
  // When null, "Become a Member" smoothly routes to the Contact & Membership section.
  membershipRegistrationUrl: null as string | null,
  contact: {
    emailPlaceholder: "eliteelectra.eee@rvscet-placeholder.edu.in",
    isEmailPlaceholder: true,
    officeLocation: "Department of EEE, RVS College of Engineering & Technology, Jamshedpur, Jharkhand, India",
  },
  socials: {
    instagram: {
      label: "Instagram",
      href: "https://www.instagram.com/eliteelectra.rvscet",
      placeholderHandle: "@eliteelectra.rvscet",
      isPlaceholder: false,
    } satisfies SocialLink,
    linkedin: {
      label: "LinkedIn",
      href: null,
      placeholderHandle: "Elite Electra — RVSCET (link pending)",
      isPlaceholder: true,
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
