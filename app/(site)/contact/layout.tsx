// The page is a client component, which cannot export metadata.
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Contact VizionForge | Schedule a Discovery Call",
  absoluteTitle: true,
  description:
    "Get in touch with VizionForge for OutSystems, Microsoft 365 or ServiceNow projects. We respond within 4 business hours and assign a solution architect.",
  path: "/contact",
})

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
