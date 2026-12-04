'use client'

import { useInView } from '@/components/blog/figures'
import { type Cert, CERTS, PROOF, type Proof, usd } from './certs'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: eight certificates dropped into three trays by how you pass
// ------------------------------------------------------------------------------
const TRAYS: Proof[] = ['online', 'proctored', 'live']
const ORDER = TRAYS.flatMap((p) => CERTS.filter((c) => c.proof === p))
const DROP_MS = 260

export function CertificateTraysHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, ORDER.length + 1, DROP_MS, 'hero')

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 px-1 sm:px-0">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Three ways to pass ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">8 certificates · Dec 2026</p>
      </div>

      <div className="grid grid-cols-3 items-end gap-2 sm:gap-5">
        {TRAYS.map((p) => {
          const certs = CERTS.filter((c) => c.proof === p)
          return (
            <div key={p} className="flex flex-col">
              {p === 'live' && (
                <div className="mb-4 flex justify-center">
                  <span className="tl-stamp whitespace-normal! text-center text-[9.5px] text-stamp-green sm:text-[11px]" style={stampStyle(step > ORDER.length, 0.1, '-6deg')}>
                    Only one
                  </span>
                </div>
              )}
              <div className="flex flex-col-reverse gap-1.5">
                {certs.map((c) => (
                  <Certificate key={c.id} cert={c} on={step > ORDER.indexOf(c)} />
                ))}
              </div>
              <div className={`mt-1.5 flex min-h-[72px] flex-col items-center justify-center border-2 border-t-[6px] border-ink px-1 py-2 text-center sm:min-h-0 ${PROOF[p].fill}`}>
                <p className="font-mono text-xl font-bold leading-none text-ink sm:text-2xl">{certs.length}</p>
                <p className="tl-mono mt-1 text-[8.5px] font-semibold leading-tight text-ink sm:text-[10.5px]">{PROOF[p].label}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Certificate({ cert, on }: { cert: Cert; on: boolean }) {
  return (
    <div
      className={`relative border-2 border-ink bg-sheet px-1.5 py-1.5 transition-all duration-300 ease-in motion-reduce:transition-none sm:px-3 sm:py-2 ${
        on ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}
    >
      <div className="sm:flex sm:items-center sm:justify-between sm:gap-2">
        <p className="text-[10.5px] font-semibold leading-tight text-ink sm:text-[13px]">{cert.short}</p>
        <p className="font-mono text-[10.5px] text-ink-2 sm:text-[12px]">{usd(cert.price)}</p>
      </div>
      <span className={`absolute inset-x-0 bottom-0 h-1 ${PROOF[cert.proof].fill}`} aria-hidden />
    </div>
  )
}
