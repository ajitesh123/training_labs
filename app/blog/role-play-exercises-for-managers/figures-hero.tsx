'use client'

import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one plain sentence, wrapped until nobody can find it
// ------------------------------------------------------------------------------
// Outermost first. Each layer sits inside the one before it.
const LAYERS = [
  { text: 'Quick one, nothing to worry about!', fill: 'bg-sky' },
  { text: 'You know how much I value you…', fill: 'bg-mint' },
  { text: 'I know it’s been a busy month…', fill: 'bg-sky-soft' },
  { text: 'It’s really just a small thing…', fill: 'bg-butter' },
]
const STRIP = 38
const SIDE = 11
// The message, each layer, the lid, two notes, then the stamp.
const LID = LAYERS.length + 2
const LAST = LID + 3

export function ParcelHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const step = useStepper(inView, LAST, 850, 'hero')
  const closed = step >= LID

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-4 pt-4 shadow-[7px_7px_0_var(--color-ink)] sm:px-6 sm:pb-6 sm:pt-5"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One message, carefully wrapped ]</p>

      <div className="relative mx-auto mt-4 h-[312px] max-w-[540px] overflow-hidden sm:h-[300px]">
        {LAYERS.map((l, i) => (
          <div
            key={l.text}
            className={`absolute border-2 border-ink ${l.fill} transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.3,1.4,0.5,1)] motion-reduce:transition-none ${
              step >= LAYERS.length - i + 1 ? 'scale-100 opacity-100' : 'scale-[1.12] opacity-0'
            }`}
            style={{ top: i * STRIP, left: i * SIDE, right: i * SIDE, bottom: i * SIDE }}
          >
            <p className="truncate px-2.5 pt-[7px] text-[14.5px] leading-tight text-ink sm:text-[16.5px]">{l.text}</p>
          </div>
        ))}
        <div
          className={`absolute flex items-center justify-center border-2 border-ink bg-sheet px-3 text-center transition-opacity duration-300 ${
            step >= 1 ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ top: LAYERS.length * STRIP, left: LAYERS.length * SIDE, right: LAYERS.length * SIDE, bottom: LAYERS.length * SIDE }}
        >
          <p className="font-mono text-[16.5px] font-bold uppercase leading-tight text-ink sm:text-[20px]">
            Two late reports. The next one is due on the 30th.
          </p>
        </div>
        <Lid closed={closed} />
        <span
          className="tl-stamp absolute bottom-6 right-3 z-20 bg-sheet text-[16px] text-stamp-red sm:bottom-7 sm:right-8 sm:text-[21px]"
          style={{ ...stampStyle(step >= LAST, 0, '-7deg'), mixBlendMode: 'normal' }}
        >
          Not delivered
        </span>
      </div>

      <div className="mx-auto mt-4 grid max-w-[540px] gap-2.5 sm:grid-cols-2">
        <Note label="What the manager meant" text="Two late reports. The next one is due on the 30th." on={step > LID} fill="bg-mint" />
        <Note label="What Sam wrote down" text="Doing fine. They value me." on={step > LID + 1} fill="bg-peach" />
      </div>
      <p className="mt-4 text-[11px] leading-snug text-ink-2">An invented conversation. The habit it shows was measured, and the numbers are below.</p>
    </div>
  )
}

/** The wrapped parcel: drops over the layers and hides the message. */
function Lid({ closed }: { closed: boolean }) {
  return (
    <div
      className={`absolute inset-0 z-10 border-2 border-ink bg-sky transition-transform duration-700 ease-[cubic-bezier(0.5,0,0.3,1)] motion-reduce:transition-none ${
        closed ? 'translate-y-0' : '-translate-y-[103%]'
      }`}
    >
      <div className="absolute inset-y-0 left-[22%] w-9 border-x-2 border-ink bg-butter sm:w-11" />
      <div className="absolute inset-x-0 top-[30%] h-9 border-y-2 border-ink bg-butter sm:h-11" />
      <div className="absolute left-[30%] right-3 top-[46%] -rotate-2 border-2 border-ink bg-sheet px-3 py-2.5 sm:right-10">
        <p className="tl-mono text-[10.5px] font-semibold text-ink-2">To: Sam</p>
        <p className="mt-0.5 text-[19px] font-semibold leading-tight text-ink sm:text-[24px]">Quick one, nothing to worry about!</p>
      </div>
    </div>
  )
}

function Note({ label, text, on, fill }: { label: string; text: string; on: boolean; fill: string }) {
  return (
    <div className={`min-h-[84px] border-2 border-ink px-3 py-2.5 ${on ? fill : 'bg-paper'} transition-colors duration-300`}>
      <p className="tl-mono text-[10.5px] font-semibold text-ink-2">{label}</p>
      <p className="mt-1 text-[16.5px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(on, 0.1)}>
        {text}
      </p>
    </div>
  )
}
