// ------------------------------------------------------------------------------
// the example manual: shared cards, role cards, law rows and the template
// ------------------------------------------------------------------------------
export type Role = 'desk' | 'hk' | 'fb' | 'mt' | 'na'

export const ROLE_LABEL: Record<Role, string> = {
  desk: 'Front desk',
  hk: 'Housekeeping',
  fb: 'Food and drink',
  mt: 'Maintenance',
  na: 'Night audit',
}

// Every role reads these. Starred cards carry a legal or safety rule.
export const SHARED: { code: string; title: string; rule?: boolean }[] = [
  { code: 'ALL-01', title: 'Start here: the property in one page' },
  { code: 'ALL-02', title: 'Fire alarm and evacuation', rule: true },
  { code: 'ALL-03', title: 'Chemicals, labels and safety data sheets', rule: true },
  { code: 'ALL-04', title: 'Reporting an injury or a hazard', rule: true },
  { code: 'ALL-05', title: 'Guest privacy: room numbers and keys' },
  { code: 'ALL-06', title: 'Signs of trafficking, and who to tell', rule: true },
  { code: 'ALL-07', title: 'When to call the manager on duty' },
]

export const ROLE_CARDS: Record<Role, { code: string; title: string; rule?: boolean }[]> = {
  desk: [
    { code: 'FD-01', title: 'Check-in with a reservation' },
    { code: 'FD-02', title: 'Walk-in and rate quote' },
    { code: 'FD-03', title: 'Checkout and the folio' },
    { code: 'FD-04', title: 'Explaining the incidental hold' },
    { code: 'FD-05', title: 'A question about a fee', rule: true },
    { code: 'FD-06', title: 'Key request without ID' },
    { code: 'FD-07', title: 'Guest with a service animal', rule: true },
    { code: 'FD-08', title: 'Room move' },
    { code: 'FD-09', title: 'Shift handover' },
  ],
  hk: [
    { code: 'HK-01', title: 'Departure room clean' },
    { code: 'HK-02', title: 'Stayover room service' },
    { code: 'HK-03', title: 'Knock and announce' },
    { code: 'HK-04', title: 'Guest in the room' },
    { code: 'HK-05', title: 'Lifting, carts and mattresses', rule: true },
    { code: 'HK-06', title: 'Lost and found' },
    { code: 'HK-07', title: 'Sharps, blood or a damaged room' },
    { code: 'HK-08', title: 'Your panic device', rule: true },
    { code: 'HK-09', title: 'Room ready for inspection' },
    { code: 'HK-10', title: 'Linen and cart end of shift' },
  ],
  fb: [
    { code: 'FB-01', title: 'Opening and closing the outlet' },
    { code: 'FB-02', title: 'A guest asks about allergens' },
    { code: 'FB-03', title: 'Checking ID before serving alcohol', rule: true },
    { code: 'FB-04', title: 'Room service delivery' },
    { code: 'FB-05', title: 'Cash and card handling' },
    { code: 'FB-06', title: 'Breakfast setup and refill' },
    { code: 'FB-07', title: 'A complaint about the food' },
    { code: 'FB-08', title: 'Shift handover' },
  ],
  mt: [
    { code: 'MT-01', title: 'Taking a work order' },
    { code: 'MT-02', title: 'Shutting off equipment before repair', rule: true },
    { code: 'MT-03', title: 'Repair in an occupied room' },
    { code: 'MT-04', title: 'Pool and spa checks', rule: true },
    { code: 'MT-05', title: 'Out-of-order room' },
    { code: 'MT-06', title: 'Water leak, first ten minutes' },
    { code: 'MT-07', title: 'Contractor on site' },
    { code: 'MT-08', title: 'Shift handover' },
  ],
  na: [
    { code: 'NA-01', title: 'Day close and reports' },
    { code: 'NA-02', title: 'Late arrival, no card on file' },
    { code: 'NA-03', title: 'No-shows and charges' },
    { code: 'NA-04', title: 'Cash drop and float' },
    { code: 'NA-05', title: 'Security walk' },
    { code: 'NA-06', title: 'Noise complaint after midnight' },
    { code: 'NA-07', title: 'Guest locked out at 3 a.m.' },
    { code: 'NA-08', title: 'Morning handover' },
  ],
}

// ------------------------------------------------------------------------------
// training rules by place, read 24 Dec 2026; months after the start date
// ------------------------------------------------------------------------------
export type Place = 'us' | 'ca' | 'la' | 'nj' | 'wa'

export type LawRow = {
  place: Exclude<Place, 'la'> | 'la'
  title: string
  who: string
  when: string
  due: number[]
  source: string
}

export const LAW_ROWS: LawRow[] = [
  { place: 'us', title: 'Hazard communication', who: 'Anyone who works with hazardous chemicals', when: 'At first assignment, and when a new chemical hazard arrives', due: [0], source: 'OSHA 1910.1200(h)' },
  { place: 'us', title: 'Emergency action plan review', who: 'Each employee the plan covers, where OSHA requires a plan', when: 'At first assignment, when duties change, when the plan changes', due: [0], source: 'OSHA 1910.38(f)' },
  { place: 'ca', title: 'Human trafficking awareness, 20 minutes or more', who: 'Reception, housekeeping, bell staff, drivers', when: 'Within six months of starting, then every two years', due: [6, 24], source: 'Cal. Gov. Code 12950.3' },
  { place: 'ca', title: 'Housekeeping injury prevention', who: 'Housekeepers and their supervisors', when: 'On hire, on a new assignment, then at least yearly', due: [0, 12], source: 'Cal/OSHA Title 8, 3345' },
  { place: 'la', title: 'Public housekeeping training, 5.5 hours', who: 'Room attendants, through a certified provider', when: 'Required since December 1, 2025; the hotel pays for the time', due: [], source: 'Los Angeles Hotel Worker Training Ordinance' },
  { place: 'nj', title: 'Panic device for staff who work alone in rooms', who: 'Housekeeping, room service, anyone alone in a guest room', when: 'Before working alone; the device is free to the employee', due: [0], source: 'New Jersey Panic Device Law' },
  { place: 'wa', title: 'Isolated employee training', who: 'Staff who work alone, and their managers', when: 'Before working alone, then at least yearly', due: [0, 12], source: 'WAC 296-137-030' },
]

// Which rows apply in each view: Los Angeles stacks on California, which stacks on federal.
export const PLACE_ROWS: Record<Place, LawRow['place'][]> = {
  us: ['us'],
  ca: ['us', 'ca'],
  la: ['us', 'ca', 'la'],
  nj: ['us', 'nj'],
  wa: ['us', 'wa'],
}

// ------------------------------------------------------------------------------
// the one-page task card template, copied as plain text
// ------------------------------------------------------------------------------
export const TEMPLATE = `TASK CARD
Code and title: ____  (e.g. HK-04 Guest in the room)
Role: ____          Checked by: ____
Why it matters (one line): ____
When: ____          You need: ____

STEPS (one action per line)
1. ____
2. ____
3. ____
4. ____

THE WORDS (what you say to the guest)
"____"

NEVER SAY OR DO
____

COMMON MISTAKE
____

PASS MARK (what the supervisor watches for)
____

SIGN-OFF   Read __  Watched __  Did with help __  Did alone __  Signed off __
Supervisor: ____   Date: ____
Page owner: ____   Review by: ____`
