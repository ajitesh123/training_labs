// Six example scripts written for this post. The running example: a rep selling
// shift-scheduling software to operations managers at restaurant groups.
export type Exchange = { buyer: string; rep: string }

export type Script = {
  id: ObjectionId
  label: string
  objection: string
  meaning: string
  agree: string
  reason: string
  question: string
  open: Exchange
  again: Exchange
}

export type ObjectionId = 'not-interested' | 'email' | 'timing' | 'wrong-person' | 'budget' | 'incumbent'

export const SCRIPTS: Script[] = [
  {
    id: 'not-interested',
    label: 'Not interested',
    objection: 'I’m not interested.',
    meaning: 'A reflex. They have not heard a reason yet.',
    agree: 'That’s fair, you weren’t expecting me.',
    reason: 'I called because ops managers at restaurant groups tell us one Friday call-out means rebuilding the whole schedule by hand.',
    question: 'Is that happening at your locations, or am I off base?',
    open: {
      buyer: 'Honestly? Every weekend.',
      rep: 'Then it’s worth 15 minutes to see if we fix it. Does Tuesday at 10 or Thursday at 3 work better?',
    },
    again: {
      buyer: 'No, we’re fine.',
      rep: 'Understood, thanks for telling me straight. If that changes, I’m Priya, and my number is in your missed calls. Good luck with service tonight.',
    },
  },
  {
    id: 'email',
    label: 'Send an email',
    objection: 'Just send me an email.',
    meaning: 'A polite exit, or a real wish to read first.',
    agree: 'Happy to.',
    reason: 'So I send something useful and not a brochure,',
    question: 'what’s the bigger headache right now: covering call-outs or keeping overtime down?',
    open: {
      buyer: 'Overtime, by a mile.',
      rep: 'Then I’ll send the one-page overtime example and hold 15 minutes Thursday to walk through it. Cancel if it misses. Fair?',
    },
    again: {
      buyer: 'Just send it, please.',
      rep: 'Will do. It’ll come from Priya with “overtime” in the subject. Thanks for your time.',
    },
  },
  {
    id: 'timing',
    label: 'Bad time',
    objection: 'I’m slammed. Call me in six months.',
    meaning: 'Either true and busy, or no priority at all.',
    agree: 'Totally fair, it’s the dinner rush.',
    reason: 'Before I put a note in my calendar,',
    question: 'is scheduling something you plan to change this year, or is it working well enough?',
    open: {
      buyer: 'We’ll look at it after the new location opens in March.',
      rep: 'Makes sense. Can I hold 15 minutes in the first week of March, so it’s on both our calendars?',
    },
    again: {
      buyer: 'It’s working fine.',
      rep: 'Good to hear. I’ll leave it there. Thanks, and good luck with the rush.',
    },
  },
  {
    id: 'wrong-person',
    label: 'Wrong person',
    objection: 'That’s not my area.',
    meaning: 'Often true. Ask for the name, not the meeting.',
    agree: 'Thanks for telling me.',
    reason: 'I’d rather reach the right person than keep bothering you.',
    question: 'Who builds the weekly schedule for your locations?',
    open: {
      buyer: 'That’s Marcus, the GM downtown.',
      rep: 'Thank you. Is it all right if I tell Marcus you pointed me his way?',
    },
    again: {
      buyer: 'I can’t give out names.',
      rep: 'Understood. I’ll go through the main line. I appreciate your time.',
    },
  },
  {
    id: 'budget',
    label: 'No budget',
    objection: 'We don’t have budget for this.',
    meaning: 'No money yet, or no reason to find it yet.',
    agree: 'That’s fair, and I’m not asking you to buy anything today.',
    reason: 'I’m calling about a cost most budgets never show:',
    question: 'what does overtime from last-minute shift swaps cost you in a normal month?',
    open: {
      buyer: 'No idea. More than I’d like.',
      rep: 'Most groups don’t track it. Want 15 minutes to work it out together? If it’s small, you’ll know this isn’t worth budget.',
    },
    again: {
      buyer: 'Budget is frozen until next year.',
      rep: 'Understood, I’ll stop there. When planning opens, you have my number.',
    },
  },
  {
    id: 'incumbent',
    label: 'Use someone',
    objection: 'We already use another scheduling app.',
    meaning: 'They solved it once. Find what still hurts.',
    agree: 'Good, then you know what these tools can do.',
    reason: 'I’m not calling to knock it, just curious:',
    question: 'if you scored it out of ten, where is it, and what would make it a ten?',
    open: {
      buyer: 'A seven. Shift swaps still run through a group text.',
      rep: 'That’s the part we built around. Worth 15 minutes to compare, even if you stay where you are?',
    },
    again: {
      buyer: 'It’s a ten. We’re happy.',
      rep: 'Then don’t switch. Thanks for telling me. If that changes at renewal, call me.',
    },
  },
]

export const firstReply = (s: Script) => `${s.agree} ${s.reason} ${s.question}`

export const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length
