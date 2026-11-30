// The page is a client component, which cannot export metadata.
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Microsoft 365 & Power Platform Services | VizionForge",
  absoluteTitle: true,
  description:
    "Citizen developer enablement, RPA/process automation, Azure AI document processing and Copilot/AI agents for the Microsoft ecosystem.",
  path: "/services/microsoft-365",
})

export default function Microsoft365Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
