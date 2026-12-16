// The ten exercises. The manager and the employee each see one card; the slip is the pass mark.
export type Exercise = { name: string; manager: string; hidden: string; slip: string }

export const EXERCISES: Exercise[] = [
  {
    name: 'The late report',
    manager: 'Sam’s report has been late twice this month. The next one is due on the 30th.',
    hidden: 'You are covering for someone who left. Say “sorry, busy month.” Explain only if asked what changed.',
    slip: 'Two late reports. The next one is due on the 30th.',
  },
  {
    name: 'The star who interrupts',
    manager: 'Jo beats every target and talks over junior colleagues. Two of them have told you.',
    hidden: 'If the manager starts with praise, hear only the praise. Ask once: “So it’s basically fine?”',
    slip: 'I have to let people finish. My results do not cancel it.',
  },
  {
    name: 'No to a raise',
    manager: 'The budget is closed until April. The answer today is no.',
    hidden: 'Ask “So it’s a maybe?” twice. Stop if you get a clear no and a date.',
    slip: 'No raise before April, and what would make my case stronger.',
  },
  {
    name: 'The missed promotion',
    manager: 'The job went to Priya. Tell Dev before the announcement at four o’clock.',
    hidden: 'You already told your family. Say nothing for ten seconds and see what the manager does.',
    slip: 'I did not get it, and the one reason why.',
  },
  {
    name: 'The canceled project',
    manager: 'Leadership has ended Claire’s project. You did not decide it. It stops on Friday.',
    hidden: 'Ask “Do you agree with this?” If the manager blames leadership, complain together.',
    slip: 'It ends on Friday. This is what I work on next.',
  },
  {
    name: 'The former teammate',
    manager: 'You were promoted last month. Nadia, your old desk neighbor, skips the weekly update.',
    hidden: 'You applied for the job too. Joke “Yes, boss.” Soften if the manager says it is strange for both of you.',
    slip: 'The update is due on Thursday, for me like everyone else.',
  },
  {
    name: 'Two people, one argument',
    manager: 'Ali says Kim keeps changing the rota without telling anyone.',
    hidden: 'Try hard to get the manager to say Kim is in the wrong.',
    slip: 'The three of us meet on Tuesday. My manager did not take a side.',
  },
  {
    name: 'The handover',
    manager: 'From this month, Léa runs the client call that you have always run.',
    hidden: 'You have never run one. Say “Sure, no problem.” Admit it only if asked how you would start.',
    slip: 'What I decide alone, what I check first, and when we talk.',
  },
  {
    name: 'The resignation',
    manager: 'Mia has asked for five minutes. You do not know why.',
    hidden: 'You are leaving. Say it is the salary. The real reason is the weekend calls, and it takes two questions to get there.',
    slip: 'The manager writes this one: why Mia is leaving. Mia checks it.',
  },
  {
    name: 'The quiet sentence',
    manager: 'An ordinary weekly one-to-one. Omar has been coming in late.',
    hidden: 'Halfway through, say “My treatment makes mornings hard right now.” Then change the subject.',
    slip: 'My manager heard it, did not ask what I have, and told me who will call me and when.',
  },
]
