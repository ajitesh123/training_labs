'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// call router: what the caller says, where the call goes, the words to use
// ------------------------------------------------------------------------------
type CallKey = 'chest' | 'face' | 'lips' | 'dizzy' | 'result' | 'refill'
type Route = '911 now' | 'Nurse now' | 'Clinician' | 'Front desk'
type Call = { label: string; says: string; route: Route; words: string; never: string }

const CALLS: Record<CallKey, Call> = {
  chest: {
    label: 'Chest pain',
    says: '“It’s a tight pain in my chest and it’s going into my arm.”',
    route: '911 now',
    words: '“From what you’ve told me, you need to call 911 now. Please hang up and dial 911.”',
    never: 'Put them on hold to find a slot.',
  },
  face: {
    label: 'Face drooping',
    says: '“Mum’s face looks lopsided and her words are slurred.”',
    route: '911 now',
    words: '“Please hang up and call 911 now, and note the time this started.”',
    never: 'Offer the first appointment tomorrow.',
  },
  lips: {
    label: 'Lips swelling',
    says: '“I started a new tablet and my lips are swelling up.”',
    route: '911 now',
    words: '“Hang up and call 911 now. If you can’t, stay on and my colleague will call for you.”',
    never: 'Suggest an antihistamine.',
  },
  dizzy: {
    label: 'Dizzy, new dose',
    says: '“I’ve felt dizzy since my tablet dose went up on Monday.”',
    route: 'Nurse now',
    words: '“I’m putting you through to our nurse now. Stay with me while I connect you.”',
    never: 'Tell them to stop or halve the tablet.',
  },
  result: {
    label: 'Is it normal?',
    says: '“My scan report says ‘incidental finding’. Is that bad?”',
    route: 'Clinician',
    words: '“Dr. Lee has the report. I’ll book you a call with her today, at 2 or at 4.”',
    never: 'Read the report out or guess what it means.',
  },
  refill: {
    label: 'Refill',
    says: '“I’m out of my blood pressure tablets on Friday.”',
    route: 'Front desk',
    words: '“I’ll send the refill request to Dr. Lee now. Which pharmacy should it go to?”',
    never: 'Promise the refill will be approved.',
  },
}

const ROUTE_TONE: Record<Route, string> = {
  '911 now': 'bg-peach',
  'Nurse now': 'bg-butter',
  Clinician: 'bg-sky',
  'Front desk': 'bg-mint',
}

export function CallRouter() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [key, setKey] = useState<CallKey>('chest')
  const live = useReplay(inView, key)
  const call = CALLS[key]

  return (
    <Figure
      title="Call router: what the caller says, where the call goes"
      caption="Example calls and routes. Your clinicians sign the real red-flag list; the front desk recognizes items on it and routes, it does not assess."
      source="CDC heart attack warning signs (May 2026); The Doctors Company, Telephone Triage and Advice (October 2024)."
    >
      <div ref={ref}>
        <Segmented<CallKey>
          label="Pick a call"
          value={key}
          onChange={setKey}
          options={(Object.keys(CALLS) as CallKey[]).map((k) => ({ value: k, label: CALLS[k].label }))}
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_150px]">
          <div className="space-y-2.5">
            <p className="border-2 border-ink bg-paper p-3 text-[14px] leading-snug text-ink">
              <span className="tl-mono mr-2 bg-peach px-1 text-[10px] font-bold">Caller</span>
              {call.says}
            </p>
            <p key={`w-${key}`} className="tl-line border-2 border-ink bg-sheet p-3 text-[14px] font-semibold leading-snug text-ink" style={printStyle(live, 0.25)}>
              <span className="tl-mono mr-2 bg-sky px-1 text-[10px] font-bold">Say</span>
              {call.words}
            </p>
            <p className="text-[13px] text-ink-2">
              <span className="tl-mono mr-2 font-semibold text-stamp-red">Never</span>
              {call.never}
            </p>
          </div>
          <div className={`flex flex-col items-start justify-center gap-2 border-2 border-ink p-3 ${ROUTE_TONE[call.route]}`}>
            <span className="tl-mono text-[10.5px] font-semibold text-ink-2">Route</span>
            <span
              key={`s-${key}`}
              className={`tl-stamp ${call.route === '911 now' ? 'text-stamp-red' : 'text-stamp-green'}`}
              style={stampStyle(live, 0.9, '-5deg')}
            >
              {call.route}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// voicemail builder: which pieces belong in a message left for a patient
// ------------------------------------------------------------------------------
type Piece = { id: string; label: string; text: string; ok: boolean }

const PIECES: Piece[] = [
  { id: 'practice', label: 'Practice name', text: 'This is Cedar Lane Clinic', ok: true },
  { id: 'name', label: 'Patient’s first name', text: 'for Maria', ok: true },
  { id: 'test', label: 'Name of the test', text: 'about your pregnancy test', ok: false },
  { id: 'result', label: 'The result', text: 'which came back positive', ok: false },
  { id: 'appt', label: 'Appointment time', text: 'to confirm Thursday at 10:30', ok: true },
  { id: 'reason', label: 'Reason for the visit', text: 'for your follow-up on the lump', ok: false },
  { id: 'call', label: 'Call-back number', text: 'Please call us back at 555-0142', ok: true },
]

const START = ['practice', 'name', 'test', 'result', 'call']

export function VoicemailBuilder() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [on, setOn] = useState<string[]>(START)
  const picked = PIECES.filter((p) => on.includes(p.id))
  const extra = picked.filter((p) => !p.ok).length
  const live = useReplay(inView, on.join('-'))
  const toggle = (id: string) => setOn((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]))

  return (
    <Figure
      title="Build the voicemail: tap pieces in or out"
      caption="Example message. HHS allows messages on answering machines but asks providers to limit what they disclose; pieces marked red go beyond what a message needs."
      source="HHS, HIPAA FAQ 198 on leaving messages for patients."
    >
      <div ref={ref}>
        <div className="flex flex-wrap gap-2">
          {PIECES.map((p) => {
            const sel = on.includes(p.id)
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={sel}
                onClick={() => toggle(p.id)}
                className={`cursor-pointer border-2 border-ink px-2.5 py-1 text-[12.5px] font-semibold transition-colors ${
                  sel ? (p.ok ? 'bg-mint text-ink' : 'bg-peach text-ink') : 'bg-sheet text-ink-2 hover:bg-butter'
                }`}
              >
                {sel ? '✓ ' : '+ '}
                {p.label}
              </button>
            )
          })}
        </div>
        <div className="mt-4 border-2 border-ink bg-paper p-3">
          <p className="tl-mono mb-1.5 text-[10.5px] font-semibold text-ink-2">Message as it will be heard</p>
          <p key={on.join('-')} className="tl-line text-[15px] leading-snug text-ink" style={printStyle(live, 0.1)}>
            {picked.length === 0 ? '(silence)' : '“'}
            {picked.map((p, i) => (
              <span key={p.id} className={p.ok ? '' : 'bg-peach'}>
                {p.text}
                {i < picked.length - 1 ? (picked[i + 1].id === 'call' ? '. ' : ' ') : '.”'}
              </span>
            ))}
          </p>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span
            key={`v-${on.join('-')}`}
            className={`tl-stamp ${extra === 0 ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(live, 0.9, '-4deg')}
          >
            {extra === 0 ? 'Limited' : `${extra} too many`}
          </span>
          <button type="button" onClick={() => setOn(['practice', 'name', 'call'])} className="tl-btn tl-btn-sm">
            Fix it
          </button>
        </div>
      </div>
    </Figure>
  )
}
