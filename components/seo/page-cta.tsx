import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export type RelatedLink = { href: string; title: string; description: string }

/** Closing call to action, with links to related pages. */
export default function PageCta({
  title,
  text,
  primary,
  secondary,
  related = [],
}: {
  title: string
  text: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
  related?: RelatedLink[]
}) {
  return (
    <section className="relative overflow-hidden border-t-[3px] border-gold bg-navy text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-12 sm:py-[80px]">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)", lineHeight: 1.15 }}
            >
              {title}
            </h2>
            <p className="mt-4 max-w-[560px] leading-relaxed text-ice/70">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button asChild size="lg">
              <Link href={primary.href}>
                {primary.label} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            {secondary && (
              <Button asChild variant="outline" size="lg">
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <nav aria-label="Related pages" className="mt-12 border-t border-white/10 pt-8">
            <p className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-gold">Explore related</p>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex h-full flex-col rounded-sm border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-gold/40 hover:bg-white/[0.06]"
                  >
                    <span className="flex items-center justify-between gap-3 font-semibold text-white">
                      {link.title}
                      <ArrowRight className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="mt-1.5 text-sm leading-relaxed text-ice/55">{link.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  )
}
