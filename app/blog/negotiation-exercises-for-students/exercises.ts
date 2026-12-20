// The six exercises, shared by the picker figure and the sections.
export type Level = 0 | 1 | 2 | 3

export const LEVELS = ['Middle school', 'High school', 'College', 'Law or MBA'] as const

export type Exercise = {
  n: number
  name: string
  minLevel: Level
  players: number
  minutes: number
  teaches: string
}

export const EXERCISES: Exercise[] = [
  { n: 1, name: 'The bike sale', minLevel: 0, players: 2, minutes: 25, teaches: 'Walk-away prices, first offers, the deal zone' },
  { n: 2, name: 'The summer job offer', minLevel: 1, players: 2, minutes: 45, teaches: 'Trading across issues, spotting shared interests' },
  { n: 3, name: 'The group project reset', minLevel: 1, players: 3, minutes: 30, teaches: 'Interests behind positions, written agreements' },
  { n: 4, name: 'The club budget', minLevel: 2, players: 4, minutes: 45, teaches: 'Coalitions and fair criteria' },
  { n: 5, name: 'The lease renewal', minLevel: 2, players: 2, minutes: 40, teaches: 'If-then deals when the sides predict differently' },
  { n: 6, name: 'The late fee call', minLevel: 0, players: 2, minutes: 15, teaches: 'Asking with a reason, taking an alternative' },
]
