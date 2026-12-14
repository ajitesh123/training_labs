// Things people in the room ask a rep to do. `help` is the right answer, `say` is the line to practice.
export type Ask = { who: string; ask: string; help: boolean; say: string; why: string }

export const ASKS: Ask[] = [
  {
    who: 'Circulating nurse',
    ask: 'We’re short today. Can you open that implant box onto the field?',
    help: false,
    say: 'I can’t open it. It’s the blue box, second shelf, and I’ll read you the size as you take it.',
    why: 'AORN says reps should not take part in sterile field activities, including opening sterile supplies.',
  },
  {
    who: 'Scrub tech',
    ask: 'Which driver goes with this screw?',
    help: true,
    say: 'The short one, third from the left. I’ve got the laser on it.',
    why: 'This is the job. Give the name and point, and stay where you are.',
  },
  {
    who: 'Surgeon',
    ask: 'Just hold this retractor for a second.',
    help: false,
    say: 'I can’t touch anything in the field. Shall I call for another pair of hands?',
    why: 'The College of Surgeons says reps should not scrub in or have direct patient contact.',
  },
  {
    who: 'Surgeon',
    ask: 'Turn the generator down to the setting we agreed.',
    help: true,
    say: 'Going down to 30 now. Can you confirm 30?',
    why: 'Adjusting a device remotely, to the surgeon’s specification, is allowed, if the hospital has your training on file.',
  },
  {
    who: 'Sterile processing, on the phone',
    ask: 'How long do we run this tray? You must know by heart.',
    help: false,
    say: 'I don’t want to guess. I’m opening the instructions now and I’ll read you the line.',
    why: 'In one Pennsylvania report a rep said 10 minutes from memory. The manufacturer’s sheet said 15.',
  },
  {
    who: 'Surgeon, scrubbing',
    ask: 'What did they end up using in room four yesterday?',
    help: false,
    say: 'I can’t talk about another patient. I can tell you every size we have on the shelf today.',
    why: 'Privacy training is on every credentialing list, and this is the moment it is for.',
  },
]
