'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// who picked up? what you can say to each, and what you hold back
// ------------------------------------------------------------------------------
type Who = 'patient' | 'family' | 'voicemail' | 'stranger'
type Script = { say: string; notSay: string; then: string; stamp: string; good: boolean }

const SCRIPTS: Record<Who, Script> = {
  patient: {
    say: '“Am I speaking with Maria? Can you confirm your date of birth?” Then: “Is this a good time, and are you somewhere private?”',
    notSay: '“Hi Maria, it’s about your biopsy, I’m afraid it’s cancer.”',
    then: 'If they are driving, at work or in a shop, agree a time to call back within the hour.',
    stamp: 'Check the setting',
    good: true,
  },
  family: {
    say: '“This is Dr. Rao’s office calling for Maria. Is she there?” If she has asked you to speak to this person, check the chart says so.',
    notSay: '“It’s about her biopsy result.”',
    then: 'Share only what the patient agreed to, and only what that person needs for her care.',
    stamp: 'Patient decides',
    good: true,
  },
  voicemail: {
    say: '“This is Dr. Rao’s office calling for Maria. Please call me back on 555 0142. I’m here until 5 today.”',
    notSay: '“Your biopsy results are back, please call.”',
    then: 'Call again later the same day. A result that waits over a weekend becomes its own bad news.',
    stamp: 'Name and number only',
    good: true,
  },
  stranger: {
    say: '“I’m trying to reach Maria. Is this her number?” Then your name and a callback number, nothing else.',
    notSay: '“I’m calling from the oncology clinic.”',
    then: 'A department name can be the news. Use the practice name, or your own.',
    stamp: 'Stop and verify',
    good: false,
  },
}

export function WhoPickedUp() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [who, setWho] = useState<Who>('patient')
  const s = SCRIPTS[who]
  const step = useStepper(inView, 4, 750, who)

  return (
    <Figure
      title="Who picked up? What you can say to each, and the line that gives the news away"
      caption="Example lines written for this post, in line with the HHS guidance on messages and family members cited below. Your organization’s privacy policy and state law can be stricter."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<Who>
            label="Who answered"
            value={who}
            onChange={setWho}
            options={[
              { value: 'patient', label: 'The patient' },
              { value: 'family', label: 'A relative' },
              { value: 'voicemail', label: 'Voicemail' },
              { value: 'stranger', label: 'Someone else' },
            ]}
          />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="border-2 border-ink bg-mint p-3">
            <p className="tl-mono text-[10px] font-bold text-ink">Say</p>
            <p key={`say-${who}`} className="mt-1.5 text-[14px] leading-snug text-ink" style={printStyle(step > 0, 0)}>
              {s.say}
            </p>
          </div>
          <div className="border-2 border-ink bg-peach p-3">
            <p className="tl-mono text-[10px] font-bold text-ink">Not this</p>
            <p
              key={`not-${who}`}
              className="mt-1.5 text-[14px] leading-snug text-ink line-through decoration-stamp-red decoration-2"
              style={printStyle(step > 1, 0)}
            >
              {s.notSay}
            </p>
          </div>
        </div>
        <div className="mt-3 flex min-h-[4.5rem] flex-wrap items-center justify-between gap-3 border-2 border-ink bg-paper p-3">
          <p key={`then-${who}`} className="max-w-md flex-1 basis-64 text-[13.5px] leading-snug text-ink" style={printStyle(step > 2, 0)}>
            <span className="tl-mono mr-1.5 text-[10px] font-bold">Then</span>
            {s.then}
          </p>
          <span
            key={`stamp-${who}`}
            className={`tl-stamp ${s.good ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(step > 3, 0, '-4deg')}
          >
            {s.stamp}
          </span>
        </div>
      </div>
    </Figure>
  )
}
