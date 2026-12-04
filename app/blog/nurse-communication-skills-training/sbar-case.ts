// Example case for the SBAR call builder. Written for this post, not clinical guidance.
export type Slot = 'S' | 'B' | 'A' | 'R'
export type Fact = { id: string; slot: Slot | null; text: string }

export const SLOT_NAMES: Record<Slot, string> = {
  S: 'Situation',
  B: 'Background',
  A: 'Assessment',
  R: 'Request',
}

export const SLOT_FILL: Record<Slot, string> = {
  S: 'bg-butter',
  B: 'bg-sky',
  A: 'bg-peach',
  R: 'bg-mint',
}

export const FACTS: Fact[] = [
  { id: 'lunch', slot: null, text: 'He didn’t want lunch, and he’s been asking about going home.' },
  { id: 'now', slot: 'S', text: 'This is Dana on 4 West. Mr. Ortiz in room 12 has a blood pressure of 88 over 52.' },
  { id: 'history', slot: 'B', text: 'He’s one day out from a hip replacement. This morning he was 124 over 76.' },
  { id: 'daughter', slot: null, text: 'His daughter is here and has some questions about the rehab place.' },
  { id: 'think', slot: 'A', text: 'His heart rate is 118 and he looks pale. I’m worried he’s bleeding.' },
  { id: 'ask', slot: 'R', text: 'I’d like you to see him now. Do you want labs while you’re on your way?' },
]

export const SLOTS: Slot[] = ['S', 'B', 'A', 'R']

// What the physician says back, by the first part that is missing.
const MISSING: Record<Slot, string> = {
  S: '“Sorry, who is this, and which patient?”',
  B: '“What was his pressure this morning?”',
  A: '“So what do you think is going on?”',
  R: '“Okay. Keep an eye on him.”',
}

const WORDS_PER_SECOND = 2.5

export const callSeconds = (picked: string[]): number => {
  const words = FACTS.filter((f) => picked.includes(f.id)).flatMap((f) => f.text.split(/\s+/)).length
  return Math.round(words / WORDS_PER_SECOND)
}

export const hasSlot = (picked: string[], slot: Slot): boolean =>
  FACTS.some((f) => f.slot === slot && picked.includes(f.id))

export const physicianReply = (picked: string[]): string => {
  const gap = SLOTS.find((s) => !hasSlot(picked, s))
  return gap ? MISSING[gap] : '“I’m on my way. Send a blood count and a type and screen.”'
}
