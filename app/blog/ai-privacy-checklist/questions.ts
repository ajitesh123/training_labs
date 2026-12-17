// The checklist itself. The table, the answer sheet and the sign-off rule all read from here.
export type Question = { short: string; ask: string; good: string; must?: boolean }
export type Stop = { name: string; about: string; fill: string; questions: Question[] }

export const STOPS: Stop[] = [
  {
    name: 'Before the call',
    about: 'What goes in',
    fill: 'bg-sky',
    questions: [
      {
        short: 'Invented customers',
        ask: 'Can we build every scenario from invented people?',
        good: 'Yes, and our setup guide tells your team not to paste in real records.',
      },
      {
        short: 'Data per rep',
        ask: 'What does a rep have to hand over to practice?',
        good: 'A name and a work email. The camera and the calendar stay off unless you turn them on.',
      },
      {
        short: 'Recording off',
        ask: 'Can we turn recording off, or keep the transcript without the audio?',
        good: 'Yes, for each team. I’ll show you the switch now.',
      },
    ],
  },
  {
    name: 'During the call',
    about: 'Who hears it',
    fill: 'bg-butter',
    questions: [
      {
        short: 'List of suppliers',
        ask: 'Which other companies get the audio or the transcript?',
        good: 'Here’s the list, with what each one does and where. We write to you before it changes.',
      },
      {
        short: 'No model training',
        ask: 'Does anyone on that list train models on it?',
        good: 'No. Here’s the setting or the contract line for each one.',
        must: true,
      },
      {
        short: 'Voiceprint, emotion',
        ask: 'Does anything make a voiceprint, or guess emotion from the voice?',
        good: 'No. We score the words. If that changes, it arrives switched off.',
      },
    ],
  },
  {
    name: 'After the call',
    about: 'How long it stays',
    fill: 'bg-mint',
    questions: [
      {
        short: 'Days kept',
        ask: 'How many days do you keep the audio, the transcript and the score?',
        good: 'Three numbers. “As long as necessary” is not a number.',
        must: true,
      },
      {
        short: 'After delete',
        ask: 'If I press delete today, what is still there tomorrow, and until when?',
        good: 'Backups for a fixed number of days, and nothing at our suppliers.',
      },
      {
        short: 'When we leave',
        ask: 'What happens to all of it when we stop paying?',
        good: 'You get an export, then we delete it by a date we both sign.',
      },
    ],
  },
  {
    name: 'The score',
    about: 'Who sees it',
    fill: 'bg-peach',
    questions: [
      {
        short: 'Who can open it',
        ask: 'Who can open a recording and a score?',
        good: 'The roles you choose. You can set it to the rep and one coach.',
        must: true,
      },
      {
        short: 'Access log',
        ask: 'Can you tell me who opened a recording last week?',
        good: 'Yes, there is a log, and you can export it.',
      },
      {
        short: 'Signed agreement',
        ask: 'Will you sign our data agreement?',
        good: 'Yes. A DPA for Europe, and a BAA if real patient information could ever get in.',
      },
    ],
  },
]

export const ALL = STOPS.flatMap((s) => s.questions)
/** Question numbers (from 1) we would not sign without. */
export const MUST = ALL.flatMap((q, i) => (q.must ? [i + 1] : []))
