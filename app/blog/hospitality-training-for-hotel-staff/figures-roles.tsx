'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// role play cards by role: the guest’s opening line and what a pass looks like
// ------------------------------------------------------------------------------
type Role = 'desk' | 'phone' | 'night' | 'house'
type Card = { title: string; guest: string; pass: string }

// Example cards written for this post.
const CARDS: Record<Role, Card[]> = {
  desk: [
    { title: 'Room not ready at 3 PM', guest: '“We’ve been traveling since six this morning.”', pass: 'Gives a time, a place to wait and a way to reach them' },
    { title: 'Upgrade at check-in', guest: '“Is the king room the best you have?”', pass: 'Names one real difference, states the price once, accepts a no' },
    { title: 'Charge dispute at checkout', guest: '“I never touched the minibar.”', pass: 'Opens the folio with the guest; removes a clear error on the spot' },
  ],
  phone: [
    { title: 'Rate shopper', guest: '“Can you beat the price I found online?”', pass: 'Explains what booking direct includes; no reflex discount' },
    { title: 'Late cancellation', guest: '“I need to cancel tomorrow’s stay.”', pass: 'States the policy plainly, then offers to move the dates' },
    { title: 'Accessibility question', guest: '“Is there a roll-in shower?”', pass: 'Confirms the exact feature, not just “accessible room”' },
  ],
  night: [
    { title: 'Card declined on arrival', guest: '“Try it again. It always works.”', pass: 'Keeps it private and calm; offers another way to pay' },
    { title: 'Noise after midnight', guest: '“The party next door won’t stop.”', pass: 'Acts now, gives a time to call back, offers a move' },
    { title: 'Guest who has had too much', guest: '“Just give me a key. I lost mine.”', pass: 'Verifies identity per policy; no argument; calls the manager' },
  ],
  house: [
    { title: 'Guest still in the room', guest: '“Just towels, please. No service.”', pass: 'Confirms, notes it for the shift, does not knock again' },
    { title: 'Item reported missing', guest: '“My charger was on this desk.”', pass: 'No promise, no blame; takes details and reports it' },
    { title: 'Do Not Disturb, day three', guest: '“I said I don’t want anyone in here.”', pass: 'Explains the welfare check politely, keeps it brief' },
  ],
}

const ROLE_LABEL: Record<Role, string> = {
  desk: 'Front desk',
  phone: 'Reservations',
  night: 'Night audit',
  house: 'Housekeeping',
}

export function RolePlayCards() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [role, setRole] = useState<Role>('desk')
  const live = useReplay(inView, role)

  return (
    <Figure
      title="Three role play cards for each role: the guest’s line and the pass mark"
      caption="Example cards written for this post. Use them as starting points and replace the details with your property’s policies, rates and escalation limits before anyone practices them."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Role>
            label="Pick a role"
            value={role}
            onChange={setRole}
            options={(Object.keys(ROLE_LABEL) as Role[]).map((r) => ({ value: r, label: ROLE_LABEL[r] }))}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {CARDS[role].map((c, i) => {
            const at = 0.15 + i * 0.5
            return (
              <div
                key={`${role}-${c.title}`}
                className={`flex flex-col border-2 border-ink bg-paper ${live ? 'blog-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${at}s` }}
              >
                <p className="tl-mono border-b-2 border-ink bg-butter px-3 py-1.5 text-[10.5px] font-semibold text-ink">
                  Card {i + 1} · {c.title}
                </p>
                <div className="flex flex-1 flex-col gap-3 px-3 py-3">
                  <div>
                    <p className="tl-mono mb-1 text-[9.5px] text-ink-2">Guest opens with</p>
                    <p className="text-[14px] leading-snug text-ink" style={printStyle(live, at + 0.25)}>
                      {c.guest}
                    </p>
                  </div>
                  <div className="mt-auto border-t-2 border-dashed border-ink pt-2.5">
                    <span className="tl-stamp mb-1.5 px-1.5 py-0.5 text-[9px] text-stamp-green" style={stampStyle(live, at + 0.9, i % 2 ? '4deg' : '-4deg')}>
                      Pass if
                    </span>
                    <p className="text-[13px] leading-snug text-ink-2">{c.pass}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Figure>
  )
}
