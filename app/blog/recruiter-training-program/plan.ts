// The six-week plan, shared by the table and the figure.
export type WeekHours = { learn: number; listen: number; practice: number; live: number }
export type Week = { call: string; drill: string; gate: string; hours: WeekHours }

export const WEEKS: Week[] = [
  {
    call: 'The rules',
    drill: 'The eight questions above, plus your own list. Search practice on a closed job.',
    gate: 'Eight out of eight on the question quiz, and a list of 20 names a manager would call',
    hours: { learn: 14, listen: 10, practice: 3, live: 3 },
  },
  {
    call: 'First call',
    drill: 'Ten short role plays with someone who is busy and not looking.',
    gate: 'In three calls out of four, the candidate says why they might move',
    hours: { learn: 9, listen: 8, practice: 4, live: 9 },
  },
  {
    call: 'Phone screen',
    drill: 'Six screens with the same questions in the same order, scored 1 to 4.',
    gate: 'Two people score the same recorded screen within one point of each other',
    hours: { learn: 6, listen: 6, practice: 4, live: 14 },
  },
  {
    call: 'Intake meeting',
    drill: 'Four intakes with a manager who answers in vague words and is short of time.',
    gate: 'A real intake with a senior recruiter in the room, and three must-haves with proof',
    hours: { learn: 4, listen: 4, practice: 4, live: 18 },
  },
  {
    call: 'Offer',
    drill: 'Four offers: one clean, one low, one with a rival offer, one with a partner to consult.',
    gate: 'No surprise in the offer call: pay, start date and worries were all raised before it',
    hours: { learn: 3, listen: 3, practice: 3, live: 21 },
  },
  {
    call: 'Counteroffer',
    drill: 'Three counteroffers, then one full job from intake to start date, back to back.',
    gate: 'Owns one job alone, with a weekly 20-minute review of one recorded call',
    hours: { learn: 2, listen: 2, practice: 3, live: 23 },
  },
]
