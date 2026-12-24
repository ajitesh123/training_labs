// Drills and run sheet shared by the server sections and the client figures.
// Every drill, timing and line here is an example written for this post.

export type DrillId =
  | 'hangup'
  | 'twoDown'
  | 'sayBack'
  | 'relay'
  | 'priceStop'
  | 'demo90'
  | 'nextStep'
  | 'rewind'
  | 'teachBack'
  | 'voicemail'

export type Drill = {
  id: DrillId
  n: number
  name: string
  trains: string
  setup: string
  run: string
  pass: string
  minutes: number
}

export const DRILLS: Drill[] = [
  {
    id: 'hangup',
    n: 1,
    name: 'The hang-up hand',
    trains: 'Cold call openers',
    setup: 'The buyer reads a one-line card: role, company and what they were doing when the phone rang.',
    run: 'The rep opens the call. The buyer raises a hand the second they would hang up, and the rep starts again. Three tries each.',
    pass: 'A reason for the call in the buyer’s terms and a question, before the hand goes up.',
    minutes: 12,
  },
  {
    id: 'voicemail',
    n: 2,
    name: 'Voicemail in one breath',
    trains: 'Voicemails and short openers',
    setup: 'Each rep writes the voicemail they left most recently, word for word.',
    run: 'Reps read it aloud to a timer, cut it in pairs, then say the new one without the page.',
    pass: 'Under 25 seconds, one reason to call back, the number said twice and slowly.',
    minutes: 10,
  },
  {
    id: 'twoDown',
    n: 3,
    name: 'Two levels down',
    trains: 'Discovery questions',
    setup: 'The buyer card holds a surface problem and a hidden one two questions deeper.',
    run: 'The rep may only ask questions. No product talk. The buyer answers honestly but never volunteers the hidden fact.',
    pass: 'Finds the hidden fact with at least two follow-ups built on the buyer’s own words.',
    minutes: 15,
  },
  {
    id: 'sayBack',
    n: 4,
    name: 'Say it back',
    trains: 'Listening and summarizing',
    setup: 'The buyer prepares 60 seconds on a real problem from a recent call.',
    run: 'The rep listens, then summarizes before saying anything else. The buyer answers only “yes, exactly” or “not quite.”',
    pass: '“Yes, exactly” on the first or second try, in the buyer’s words, not the product’s.',
    minutes: 10,
  },
  {
    id: 'relay',
    n: 5,
    name: 'Objection relay',
    trains: 'Objection handling',
    setup: 'One objection heard on calls this week, written on the board.',
    run: 'Three reps reply in turn, 30 seconds each. The team votes for the reply that asked before it answered, then everyone says it.',
    pass: 'The first sentence is a question that finds out what the objection means.',
    minutes: 10,
  },
  {
    id: 'priceStop',
    n: 6,
    name: 'Say the price and stop',
    trains: 'Price conversations',
    setup: 'The buyer card says whether the number is in budget. The rep does not know which.',
    run: 'The rep states the price. The observer counts seconds of silence until the buyer speaks.',
    pass: 'The number said once, plainly, with no discount and no filler, then quiet until the buyer speaks.',
    minutes: 12,
  },
  {
    id: 'demo90',
    n: 7,
    name: 'Ninety-second demo',
    trains: 'Demos',
    setup: 'The buyer states one problem. A timer is set for 90 seconds.',
    run: 'The rep shows one thing that solves it. Halfway through, the buyer asks how it differs from what they use now.',
    pass: 'Starts from the buyer’s problem, shows one thing, answers the interruption with one specific difference.',
    minutes: 15,
  },
  {
    id: 'nextStep',
    n: 8,
    name: 'Next step with a date',
    trains: 'Closing a call',
    setup: 'The buyer card says the call went well and the buyer is busy.',
    run: 'The rep has 60 seconds left on the call to set the next step.',
    pass: 'A day and time, who will attend, and what the buyer will decide in that meeting.',
    minutes: 10,
  },
  {
    id: 'rewind',
    n: 9,
    name: 'Call clip rewind',
    trains: 'Any moment from a real call',
    setup: 'A 60-second clip from this week, stopped at the moment it went wrong.',
    run: 'Three reps say the next line. The room picks one, then pairs replay the clip from the stop with that line.',
    pass: 'The new line moves toward the buyer’s problem, and the observer can quote it back.',
    minutes: 15,
  },
  {
    id: 'teachBack',
    n: 10,
    name: 'Teach-back line',
    trains: 'Spreading what works',
    setup: 'A rep who handled a moment well on a recent call brings the clip.',
    run: 'The rep plays it and explains the line in 90 seconds. Then every rep says the line once, in their own words.',
    pass: 'Every rep says it aloud, and each version keeps the part that made it work.',
    minutes: 10,
  },
]

export const drillById = (id: DrillId): Drill => DRILLS.find((d) => d.id === id) ?? DRILLS[0]

export type RunStep = { from: number; to: number; label: string; what: string; fill: string }

// The 30-minute run sheet the hero animates and the table lists.
export const RUN_SHEET: RunStep[] = [
  { from: 0, to: 3, label: 'Clip', what: 'Play 60 seconds of a real call, stopped at the moment', fill: 'bg-peach' },
  { from: 3, to: 8, label: 'Show', what: 'Show one line that works and say the pass mark', fill: 'bg-butter' },
  { from: 8, to: 23, label: 'Drill in threes', what: 'Seller, buyer, observer; rotate every 5 minutes', fill: 'bg-sky' },
  { from: 23, to: 28, label: 'Score', what: 'Each three picks its best run; one pair replays it', fill: 'bg-mint' },
  { from: 28, to: 30, label: 'Commit', what: 'Each rep names the call where they will use it', fill: 'bg-sheet' },
]
