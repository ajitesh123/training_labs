'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { PRODUCTS, type ProductId } from './data'
import { hlStyle, printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// one pitch shape, four products: the must-say line changes with the product
// ------------------------------------------------------------------------------
const STEP_MS = 420

export function ProductPitch() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [id, setId] = useState<ProductId>('term')
  const product = PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0]
  const step = useStepper(inView, product.lines.length + 1, STEP_MS, id)

  return (
    <Figure
      title="Same six lines, four products: watch which line changes"
      caption="Example scripts written for this guide. Names, companies, premiums, fees and rates are illustrative, not offers. The loan EMI and APR are computed for ₹5 lakh at 11% over 36 months with ₹10,000 of fees."
      source="IRDAI Protection of Policyholders’ Interests Regulations, 2024 (regulation 20); IRDAI health FAQ; RBI Key Facts Statement circular (April 2024); RBI credit card directions and FAQ. All read December 2026."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<ProductId>
            label="Product"
            value={id}
            onChange={setId}
            options={PRODUCTS.map((p) => ({ value: p.id, label: p.name }))}
          />
        </div>

        <ol className="space-y-2">
          {product.lines.map((l, i) => {
            const on = step >= i + 1
            return (
              <li
                key={`${id}-${l.step}`}
                className={`grid gap-x-3 border-2 border-ink p-2.5 sm:grid-cols-[92px_1fr] sm:p-3 ${
                  l.must ? 'bg-butter shadow-[5px_5px_0_var(--color-ink)]' : 'bg-paper'
                }`}
              >
                <p className="tl-mono mb-1 text-[10.5px] font-bold text-ink-2 sm:mb-0 sm:pt-0.5">
                  {String(i + 1).padStart(2, '0')} {l.step}
                </p>
                <div className="min-w-0">
                  <p className="tl-line text-[14px] font-semibold leading-snug text-ink" style={printStyle(on, 0)}>
                    {l.must ? (
                      <span className="tl-mark" style={hlStyle(on, 0.8)}>
                        {l.line}
                      </span>
                    ) : (
                      l.line
                    )}
                  </p>
                  <p className={`mt-1 text-[12px] leading-snug text-ink-2 transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}>
                    {l.meaning}
                  </p>
                  {l.must && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-3">
                      <span className="tl-stamp text-stamp-green" style={stampStyle(on, 1.2, '-4deg')}>
                        Say it every call
                      </span>
                      <p className="text-[11.5px] leading-snug text-ink">{product.rule}</p>
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}
