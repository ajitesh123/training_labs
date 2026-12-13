// The six places sales training breaks, shared by the figure and the table.
export type Check = { name: string; q: string; fix: string }

export const CHECKS: Check[] = [
  {
    name: 'No target',
    q: 'Before it started, could you name one thing you would hear on a call if it worked?',
    fix: 'Pick one to three behaviors a stranger could hear on a recording, such as “asks what happens if nothing changes”. Cut everything else.',
  },
  {
    name: 'Wrong problem',
    q: 'Was skill the real gap? Could reps not do it even when they tried?',
    fix: 'If reps can do it in a role play but not on calls, look at the price, the leads, the script and the pay plan. More training will not change those.',
  },
  {
    name: 'Watched, never did',
    q: 'Did every rep say the new thing out loud at least five times that day?',
    fix: 'Run it again with a third of the slides. Show a good and a bad version, then let reps practice until it stops sounding like a line.',
  },
  {
    name: 'Managers left out',
    q: 'Can each manager do it themselves, and score it the same way as the others?',
    fix: 'Train managers first, for half a day. Have them score the same recording until they agree. They are the ones in the room next month.',
  },
  {
    name: 'One and done',
    q: 'Did reps practice it again in the following weeks?',
    fix: 'Put 15 minutes a week per rep in the calendar for eight weeks. Change the buyer each time, and keep the behavior the same.',
  },
  {
    name: 'Nobody listened',
    q: 'Has anyone counted it on real calls since?',
    fix: 'Listen to five calls per rep. Count how many contain the behavior. Share the count with the rep, with one clip.',
  },
]
