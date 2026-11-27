import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"
import JsonLd from "@/components/seo/json-ld"
import { faqJsonLd, type Faq } from "@/lib/seo"

/**
 * FAQ accordion plus the matching FAQPage structured data. Uses native
 * <details>, so it works before JavaScript loads and every answer is in the
 * HTML that search engines read.
 */
export default function FaqSection({
  faqs,
  title = "Frequently Asked Questions",
  intro,
}: {
  faqs: Faq[]
  title?: string
  intro?: string
}) {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-navy/10 bg-[hsl(var(--background))]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 sm:px-12 sm:py-[80px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-[100px] lg:self-start">
          <p className="mb-3 font-mono text-[0.75rem] uppercase tracking-[0.18em] text-gold">FAQ</p>
          <h2
            className="font-display font-bold text-navy"
            style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)", lineHeight: 1.15 }}
          >
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-[420px] leading-relaxed text-navy/60">{intro}</p>}
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-gold"
          >
            Ask us something else <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="divide-y divide-navy/10 border-y border-navy/10">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq-item group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.02rem] font-semibold leading-snug text-navy transition-colors group-hover:text-navy-mid">
                  {faq.question}
                </h3>
                <ChevronDown
                  aria-hidden
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="pb-6 pr-6 leading-relaxed text-navy/65 sm:pr-11">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqJsonLd(faqs)} />
    </section>
  )
}
