// The six role plays, shared by the card deck and the plan table.
export type RolePlay = { tab: string; skill: string; you: string; partner: string; pass: string }

export const ROLE_PLAYS: RolePlay[] = [
  {
    tab: 'The late ask',
    skill: 'Asking for help',
    you: 'Your report is due Friday. You need last month’s numbers from Priya, who runs another team and looks busy. Get them.',
    partner: 'You have the numbers. You will say “sure, when I get a minute” unless you are told what, by when and why it matters.',
    pass: 'What, by when and why, all inside the first two sentences.',
  },
  {
    tab: 'The slip',
    skill: 'Raising a problem early',
    you: 'The launch will be a week late. Nobody has asked you yet. Tell your manager today.',
    partner: 'You are walking to a meeting. Ask once, hopefully: “But it’s basically under control, right?”',
    pass: 'The delay is in the first sentence, it survives the hopeful question, and one option comes with it.',
  },
  {
    tab: 'The new schedule',
    skill: 'Listening',
    you: 'Omar says the new schedule does not work. Find out what is really wrong.',
    partner: 'Say “Wednesdays are hard now.” The reason is your father’s hospital visits. Mention it only if you get a second question.',
    pass: 'Two questions before any suggestion, and the real problem said back in one line.',
  },
  {
    tab: 'The handover note',
    skill: 'Giving feedback',
    you: 'Sam’s handover notes left out the customer’s phone number, for the third time. Talk to Sam.',
    partner: 'You did not know anyone needed it. If you are called careless, argue. If you are told about the note, listen.',
    pass: 'It is about the note and not about Sam, it says what to do next time, and it asks for Sam’s side.',
  },
  {
    tab: 'Your emails',
    skill: 'Taking feedback',
    you: 'A colleague has something to say about your emails. You think your emails are fine.',
    partner: 'Open with “Your emails are… a lot.” Give a real example only if you are asked for one.',
    pass: 'Asks for an example before explaining anything, then names one thing to change.',
  },
  {
    tab: 'The shortcut',
    skill: 'Disagreeing',
    you: 'Your manager wants to skip testing to hit the date. You think that is a mistake.',
    partner: 'Push back twice: “We always say that.” Then decide. You may decide either way.',
    pass: 'States the risk once and plainly, offers another way, and backs the decision whichever way it goes.',
  },
]
