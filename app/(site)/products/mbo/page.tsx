import Link from "next/link"
import { ArrowRight } from "lucide-react"
import SectionWrapper from "@/components/section-wrapper"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import ContentSections, { type ContentSection } from "@/components/seo/content-sections"
import FaqSection from "@/components/seo/faq-section"
import PageCta from "@/components/seo/page-cta"
import JsonLd from "@/components/seo/json-ld"
import { breadcrumbJsonLd, pageMetadata, type Faq } from "@/lib/seo"

const PATH = "/products/mbo"

export const metadata = pageMetadata({
  title: "MBO — OEM Agnostic Dealer Management Software for India",
  description:
    "MBO is dealer management software India dealers use to run inventory, sales, service and GST-compliant finance on one OEM agnostic dealer management system.",
  path: PATH,
})

const metrics = [
  { value: "360°", label: "Dealer View" },
  { value: "8+", label: "Core Modules" },
  { value: "SaaS", label: "Cloud-Native" },
]

const modules = [
  {
    title: "Inventory Management",
    description:
      "Real-time stock tracking across multiple locations, automated reorder points, variant management and full vehicle lifecycle visibility.",
  },
  {
    title: "Sales & CRM",
    description:
      "Lead pipeline, test drives, quotation management, booking-to-delivery workflow and customer relationship tracking.",
  },
  {
    title: "Service & Workshop",
    description:
      "Job cards, technician allocation, parts requisition, service history and warranty claim management in one view.",
  },
  {
    title: "Finance & Accounts",
    description:
      "Loan processing, insurance linkage, GST-compliant invoicing, receivables tracking and full general-ledger integration.",
  },
  {
    title: "OEM Reporting",
    description:
      "Automated manufacturer reporting, scheme and incentive tracking, compliance dashboards and audit-ready data exports.",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Sales velocity, service TAT, revenue per bay, inventory ageing and custom KPI dashboards for management review.",
  },
]

const overview: ContentSection[] = [
  {
    heading: "Why Indian and Middle-Eastern Dealers Choose MBO",
    blocks: [
      {
        type: "p",
        text: "As dealer management software India and GCC dealer groups increasingly standardize on, MBO was designed around the realities of automotive retail in these markets — multi-brand showrooms, GST and VAT-compliant invoicing, manufacturer scheme and incentive tracking, and service operations that need to run across multiple bays and locations without losing a single job card. Because MBO is an OEM agnostic dealer management system, dealers aren't locked into a manufacturer-specific platform that only works for one franchise; the same system scales across every brand a dealer group represents.",
      },
    ],
  },
  {
    heading: "Inventory Management",
    blocks: [
      {
        type: "p",
        text: "MBO gives dealers real-time stock visibility across every location from a single screen. Automated reorder points prevent both stockouts and overstocking, variant-level tracking handles trim, color, and configuration differences, and full vehicle lifecycle visibility follows every unit from inbound logistics to final delivery. For multi-location dealer groups, this is often the single biggest reason to move off spreadsheets and disconnected branch systems onto one dealer management software India teams can rely on across every showroom.",
      },
    ],
  },
  {
    heading: "Sales & CRM",
    blocks: [
      {
        type: "p",
        text: "The sales module manages the full customer journey — lead capture, pipeline tracking, test drive scheduling, quotation management, and the booking-to-delivery workflow — with every interaction logged against the customer record. Sales managers get pipeline visibility without chasing individual salespeople for updates, and because the platform is an OEM agnostic dealer management system, the same CRM workflow applies whether the lead is for a passenger vehicle, a commercial vehicle, or a competing brand carried by the same dealer group.",
      },
    ],
  },
  {
    heading: "Service & Workshop",
    blocks: [
      {
        type: "p",
        text: "Job cards, technician allocation, parts requisition, service history, and warranty claim management all live in one view, so a service advisor can see a vehicle's full history — including work done at a different branch — before writing a job card. Real-time technician allocation keeps bays running at capacity, and integrated parts requisition avoids the delays that come from switching between separate inventory and workshop systems.",
      },
    ],
  },
  {
    heading: "Finance & Accounts",
    blocks: [
      {
        type: "p",
        text: "MBO handles loan processing and insurance linkage at the point of sale, GST-compliant invoicing across every transaction type, receivables tracking, and full general-ledger integration — so finance teams aren't reconciling data between the DMS and a separate accounting system. This is a core part of what makes MBO dealer management software India finance controllers trust for statutory compliance and month-end closing.",
      },
    ],
  },
  {
    heading: "OEM Reporting",
    blocks: [
      {
        type: "p",
        text: "Because MBO is built as an OEM agnostic dealer management system, it can generate manufacturer-specific reports for multiple OEMs from the same underlying data — automated reporting, scheme and incentive tracking, compliance dashboards, and audit-ready data exports. Dealers no longer need a separate reporting process per manufacturer; MBO maps the same operational data to whichever OEM's format is required.",
      },
    ],
  },
  {
    heading: "Analytics Dashboard",
    blocks: [
      {
        type: "p",
        text: "Management gets sales velocity, service turnaround time, revenue per bay, inventory ageing, and custom KPI dashboards in real time, without waiting for a monthly report to be compiled manually. Because every module feeds the same analytics layer, a dealer principal can see sales, service, and finance performance side by side for any location or brand.",
      },
    ],
  },
  {
    heading: "Built for Multi-Brand, Multi-Location Dealer Groups",
    blocks: [
      {
        type: "p",
        text: "Many dealer groups in India and the Middle East represent more than one manufacturer, often across multiple cities. An OEM agnostic dealer management system is what makes it possible to run all of those locations and brands on one platform instead of maintaining a separate DMS per franchise agreement. MBO's module structure — inventory, sales, service, finance, OEM reporting, and analytics — stays consistent across brands, so staff moving between showrooms or the head office reporting team don't need to learn a different system for each manufacturer.",
      },
    ],
  },
  {
    heading: "Before vs After: Running a Dealership on MBO",
    blocks: [
      {
        type: "compare",
        fromLabel: "Before",
        toLabel: "With MBO",
        rows: [
          {
            label: "Inventory visibility",
            from: "Siloed per-location spreadsheets",
            to: "Real-time stock view across every location",
          },
          {
            label: "Sales pipeline",
            from: "Tracked in personal notebooks or disconnected CRMs",
            to: "Centralized lead-to-delivery pipeline",
          },
          {
            label: "Service history",
            from: "Paper job cards, branch-specific records",
            to: "Full vehicle history visible at any location",
          },
          {
            label: "OEM reporting",
            from: "Manual, per-manufacturer report building",
            to: "Automated exports mapped to each OEM's format",
          },
          {
            label: "Finance reconciliation",
            from: "DMS and accounting system kept separately",
            to: "GST-compliant invoicing tied to general ledger",
          },
          {
            label: "Multi-brand operations",
            from: "Separate systems per franchise",
            to: "One OEM agnostic dealer management system for every brand",
          },
        ],
      },
    ],
  },
  {
    heading: "Deployment: From Single Showroom to Multi-Location Group",
    blocks: [
      {
        type: "p",
        text: "MBO is cloud-native SaaS, so dealers don't need to provision on-premise servers per location. A typical rollout starts with configuring inventory, sales, and finance for the first showroom, migrating existing stock and customer data, and training the sales and service teams on the modules they use daily. Additional locations and brands are added incrementally on the same platform, which is where the OEM agnostic dealer management system model pays off — there's no separate implementation project for each new franchise or branch.",
      },
    ],
  },
]

const faqs: Faq[] = [
  {
    question: "Is MBO an OEM agnostic dealer management system?",
    answer:
      "Yes. MBO is built to run multiple manufacturer brands on the same platform, with OEM-specific reporting generated from shared underlying data rather than requiring a separate system per franchise.",
  },
  {
    question: "Is MBO built specifically for the Indian market?",
    answer:
      "MBO is dealer management software India dealers use for GST-compliant invoicing, manufacturer scheme tracking, and multi-location operations, and it's equally suited to Middle-Eastern automotive retail with VAT-compliant invoicing.",
  },
  {
    question: "Can MBO handle multiple dealership locations on one account?",
    answer:
      "Yes. Inventory, sales, service, and finance data are managed centrally, so a dealer group can view and manage every location from a single platform rather than running separate systems per branch.",
  },
  {
    question: "Does MBO cover both sales and after-sales service?",
    answer:
      "Yes. MBO includes dedicated modules for Sales & CRM and Service & Workshop, alongside Inventory, Finance & Accounts, OEM Reporting, and Analytics — covering the full dealership lifecycle in one system.",
  },
]

export default function MboPage() {
  return (
    <>
      {/* Product Hero */}
      <section className="bg-navy text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[45%]" style={{ clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0% 100%)", background: "linear-gradient(135deg, rgba(212,168,67,0.12) 0%, rgba(30,32,68,0) 70%)" }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <span className="font-mono text-[0.65rem] tracking-[0.16em] uppercase text-gold/70 mb-3 block">
                Product — MBO
              </span>
              <h1 className="font-display font-black text-white">
                <span className="block" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", lineHeight: 1.1 }}>
                  <em className="text-gold italic">Dealer Management</em> Software
                </span>
                <span className="sr-only"> — </span>
                <span
                  className="mt-3 block font-bold text-ice"
                  style={{ fontSize: "clamp(1.15rem, 2vw, 1.5rem)", lineHeight: 1.3 }}
                >
                  MBO: the OEM Agnostic Dealer Management System for India &amp; the Middle East
                </span>
              </h1>
              <p className="mt-5 max-w-[540px] text-lg leading-relaxed text-ice/80">
                MBO is dealer management software India automotive retailers use to run inventory, sales, service and
                finance from one unified, cloud-native platform. It&apos;s built as an OEM agnostic dealer management
                system, so a dealership representing multiple manufacturers — or switching franchises over time — never
                has to rebuild its processes or re-train staff around a new tool.
              </p>
              <div className="mt-8">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Request a Demo <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Metric Boxes */}
            <div className="flex flex-col gap-4">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="border border-white/10 rounded-sm p-6 flex items-center gap-5 hover:border-gold/30 transition-colors"
                >
                  <span className="font-display text-[2.4rem] font-bold text-gold leading-none">
                    {m.value}
                  </span>
                  <span className="text-ice/70 text-sm font-medium">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gold" />
      </section>

      {/* Key Modules */}
      <SectionWrapper
        label="Key Modules"
        title={
          <>
            Everything a Dealership Needs.{" "}
            <em className="text-gold italic">Nothing It Doesn&apos;t.</em>
          </>
        }
      >
        <div className="grid md:grid-cols-3 gap-5">
          {modules.map((mod, i) => (
            <Card key={mod.title} className="p-6">
              <CardHeader className="p-0 pb-3">
                <span className="font-mono text-[0.65rem] tracking-[0.16em] uppercase text-gold/70">
                  Module {String(i + 1).padStart(2, "0")}
                </span>
                <CardTitle>{mod.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <CardDescription>{mod.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* Overview */}
      <ContentSections
        label="Overview"
        intro={
          <p>
            From a single showroom to a multi-location dealer group, MBO gives management a 360° view of the dealership
            across 8+ core modules, with full GST-compliant finance and audit-ready OEM reporting built in from day one.
          </p>
        }
        sections={overview}
      />

      <FaqSection faqs={faqs} />

      <PageCta
        title="Run Every Showroom and Brand on One Platform"
        text="Book a demo to see inventory, sales, service, finance and OEM reporting running on MBO."
        primary={{ label: "Request a Demo", href: "/contact" }}
        related={[
          {
            href: "/products",
            title: "All Products",
            description: "Enterprise products for finance, safety, risk and dealer operations.",
          },
          {
            href: "/case-studies",
            title: "Case Studies",
            description: "Delivery outcomes across OutSystems, ServiceNow and Power Platform.",
          },
          {
            href: "/engagement",
            title: "Engagement Model",
            description: "How we scope, deliver and support every rollout.",
          },
        ]}
      />

      <JsonLd data={breadcrumbJsonLd([{ name: "Products", path: "/products" }, { name: "MBO Dealer Management", path: PATH }])} />
    </>
  )
}
