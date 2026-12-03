// Rubric for mock interviews, written for this post. Shared by the figure and the table.
export type Criterion = { name: string; anchors: [string, string, string, string] }

export const CRITERIA: Criterion[] = [
  {
    name: 'Answer structure',
    anchors: [
      'No clear story; the answer drifts',
      'A story, but the result is missing',
      'Situation, action and result, in order',
      'Tight STAR in under two minutes, with a point at the end',
    ],
  },
  {
    name: 'Evidence and specifics',
    anchors: [
      'General claims only',
      'One example, little on their own part',
      'A specific example with their own actions',
      'Specific actions plus an outcome or number, and a lesson',
    ],
  },
  {
    name: 'Fit and research',
    anchors: [
      'Could be about any company',
      'Names the company, not the role',
      'Links their experience to the role',
      'Links experience to a specific team, product or problem',
    ],
  },
  {
    name: 'Delivery',
    anchors: [
      'Hard to follow, or reads from notes',
      'Clear, but rushed or too long',
      'Clear and steady; answers the question asked',
      'Clear, concise, and ends with a sharp question of their own',
    ],
  },
]

