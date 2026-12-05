import type { Metadata } from "next"
import { SITE_URL, siteConfig } from "@/lib/data/site-config"

interface PageMetadataInput {
  title: string
  description: string
  path: string
  keywords?: string[]
  noIndex?: boolean
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  const canonicalUrl = normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: siteConfig.clubName,
      title: `${title} | ${siteConfig.clubName}`,
      description,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "ELITE ELECTRA — Empowering Ideas, Energising Innovations.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.clubName}`,
      description,
      images: ["/og-image.png"],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  }
}

export function getOrganizationJsonLd() {
  const sameAs = [
    siteConfig.socials.instagram.href,
    siteConfig.socials.linkedin.href,
  ].filter((href): href is string => Boolean(href))

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: siteConfig.clubName,
        alternateName: "Elite Electra EEE Club RVSCET",
        url: SITE_URL,
        logo: `${SITE_URL}/brand/elite-electra-icon-dark.svg`,
        image: `${SITE_URL}/og-image.png`,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        email: siteConfig.contact.email,
        ...(sameAs.length > 0 ? { sameAs } : {}),
        parentOrganization: {
          "@type": "CollegeOrUniversity",
          name: siteConfig.institution,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Jamshedpur",
            addressRegion: "Jharkhand",
            addressCountry: "IN",
          },
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.contact.officeLocation,
          addressLocality: "Jamshedpur",
          addressRegion: "Jharkhand",
          addressCountry: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: siteConfig.clubName,
        description: siteConfig.description,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-IN",
      },
    ],
  }
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export function getBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const normalized = item.path.startsWith("/") ? item.path : `/${item.path}`
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`,
      }
    }),
  }
}

export function getItemListJsonLd(
  name: string,
  items: Array<{ name: string; description: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      description: entry.description,
    })),
  }
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
