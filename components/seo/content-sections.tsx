import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

/*
 * Long-form, server-rendered page copy. Pages describe their sections as
 * data and this component lays them out: heading on the left, body on the
 * right. Each section heading is an <h2>.
 */

export type ContentBlock =
  /** A paragraph. */
  | { type: "p"; text: React.ReactNode }
  /** Bullets; a `term` is shown in bold before the text. */
  | { type: "list"; items: { term?: string; text: React.ReactNode }[] }
  /** Numbered steps. */
  | { type: "steps"; items: { term: string; text: React.ReactNode }[] }
  /** Figures shown as tiles, with an optional caption underneath. */
  | { type: "stats"; items: { value: string; label: string }[]; caption?: string }
  /** "Before → after" rows. */
  | {
      type: "compare"
      fromLabel: string
      toLabel: string
      rows: { label?: string; from: string; to: string }[]
    }
  /** A highlighted statement. */
  | { type: "callout"; text: React.ReactNode }

export type ContentSection = {
  /** Anchor id, so the section can be linked to. */
  id?: string
  heading: string
  blocks: ContentBlock[]
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "p":
      return <p className="text-[1.02rem] leading-[1.75] text-navy/70">{block.text}</p>

    case "list":
      return (
        <ul className="space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-[0.97rem] leading-relaxed text-navy/70">
              <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
              <span>
                {item.term && <strong className="font-semibold text-navy">{item.term}: </strong>}
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      )

    case "steps":
      return (
        <ol className="space-y-4">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-4">
              <span
                aria-hidden
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-mono text-xs font-medium text-navy"
              >
                {i + 1}
              </span>
              <div className="pt-1">
                <p className="font-semibold text-navy">{item.term}</p>
                <p className="mt-1 text-[0.97rem] leading-relaxed text-navy/70">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      )

    case "stats":
      return (
        <div>
          <dl className={cn("grid grid-cols-2 gap-3", block.items.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3")}>
            {block.items.map((item) => (
              <div key={item.label} className="flex flex-col-reverse rounded-sm border border-navy/10 bg-white p-4">
                <dt className="mt-2 text-xs leading-snug text-navy/60">{item.label}</dt>
                <dd className="font-display text-2xl font-bold leading-none text-gold">{item.value}</dd>
              </div>
            ))}
          </dl>
          {block.caption && <p className="mt-3 text-xs text-navy/45">{block.caption}</p>}
        </div>
      )

    case "compare":
      return (
        <div className="overflow-hidden rounded-sm border border-navy/10 bg-white">
          <div className="hidden grid-cols-[1fr_auto_1fr] gap-4 border-b border-navy/10 bg-navy/[0.03] px-4 py-2.5 sm:grid">
            <span className="text-xs font-semibold text-navy/50">{block.fromLabel}</span>
            <span aria-hidden className="w-4" />
            <span className="text-xs font-semibold text-gold">{block.toLabel}</span>
          </div>
          <ul className="divide-y divide-navy/5">
            {block.rows.map((row, i) => (
              <li key={i} className="px-4 py-3">
                {row.label && (
                  <p className="mb-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-navy/45">
                    {row.label}
                  </p>
                )}
                <div className="grid gap-1 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4">
                  <span className="text-sm text-navy/50">
                    <span className="sr-only">{block.fromLabel}: </span>
                    {row.from}
                  </span>
                  <ArrowRight aria-hidden className="hidden h-4 w-4 text-gold sm:block" />
                  <span className="text-sm font-semibold text-navy">
                    <span className="sr-only">{block.toLabel}: </span>
                    {row.to}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )

    case "callout":
      return (
        <p className="border-l-[3px] border-gold bg-gold/5 px-5 py-4 text-[0.97rem] font-medium leading-relaxed text-navy">
          {block.text}
        </p>
      )
  }
}

export default function ContentSections({
  label,
  intro,
  sections,
  className,
}: {
  /** Small mono label above the first section. */
  label?: string
  /** Lead text shown full width above the sections. */
  intro?: React.ReactNode
  sections: ContentSection[]
  className?: string
}) {
  return (
    <div
      className={cn(
        "bg-white [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:decoration-gold [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a]:transition-colors [&_a:hover]:text-gold",
        className
      )}
    >
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-12 sm:py-[80px]">
        {label && (
          <p className="mb-2 font-mono text-[0.75rem] uppercase tracking-[0.18em] text-gold">{label}</p>
        )}
        {intro && <div className="mb-6 max-w-[860px] text-[1.1rem] leading-[1.7] text-navy/75">{intro}</div>}
        {sections.map((section, i) => (
          <section
            key={section.heading}
            id={section.id}
            className="grid scroll-mt-28 gap-6 border-t border-navy/10 py-10 first-of-type:border-t-0 first-of-type:pt-4 last:pb-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
          >
            <div className="lg:sticky lg:top-[100px] lg:self-start">
              <span aria-hidden className="font-mono text-xs text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2
                className="mt-2 font-display font-bold text-navy"
                style={{ fontSize: "clamp(1.5rem, 2.6vw, 2rem)", lineHeight: 1.2 }}
              >
                {section.heading}
              </h2>
            </div>
            <div className="space-y-5">
              {section.blocks.map((block, j) => (
                <Block key={j} block={block} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
