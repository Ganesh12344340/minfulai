import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { PageHeader } from '@/components/shared/section-heading'
import { QuoteBuilder } from '@/components/product/quote-builder'

export const metadata: Metadata = {
  title: 'Quotation Builder',
  description: 'Build an indicative quotation for your web, mobile, AI, or internal tool project.',
}

export default function QuotePage() {
  return (
    <>
      <PageHeader
        eyebrow="Product Development"
        title="Quotation builder"
        description="Describe your project in four short steps. You will see an indicative estimate as you go, and our team will follow up with a detailed proposal."
        breadcrumb={
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <li>
                <Link href="/product-development" className="hover:text-foreground hover:underline hover:underline-offset-4">
                  Product Development
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-foreground">
                Quotation
              </li>
            </ol>
          </nav>
        }
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <QuoteBuilder />
      </div>
    </>
  )
}
