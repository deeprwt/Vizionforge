import type { Metadata } from "next"
import { SITE_URL } from "@/lib/site"

export const SITE_NAME = "VizionForge"

type PageSeo = {
  /** Page title. " | VizionForge" is appended unless `absoluteTitle` is set. */
  title: string
  /** Use `title` exactly as written, without the brand suffix. */
  absoluteTitle?: boolean
  /** 140–160 characters reads best in search results. */
  description: string
  /** Path starting with "/", e.g. "/products/expense-genie". */
  path: string
}

/** Title, description, canonical URL and social cards for a marketing page. */
export function pageMetadata({ title, absoluteTitle = false, description, path }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`
  const url = `${SITE_URL}${path}`
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  }
}

export type Faq = { question: string; answer: string }

/** schema.org FAQPage. Answers must match the text shown on the page. */
export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }
}

/** schema.org BreadcrumbList, from the home page down to the current page. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: crumb.path === "/" ? SITE_URL : `${SITE_URL}${crumb.path}`,
    })),
  }
}
