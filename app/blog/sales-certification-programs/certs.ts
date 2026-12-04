// Eight sales certifications, read on the providers' own pages on December 4, 2026.
export type Proof = 'online' | 'proctored' | 'live'

export type Cert = {
  id: string
  short: string
  name: string
  price: number
  proof: Proof
}

export const PROOF: Record<Proof, { rank: number; label: string; short: string; fill: string }> = {
  live: { rank: 3, label: 'Sell to a person', short: 'Sell to a person', fill: 'bg-mint' },
  proctored: { rank: 2, label: 'Supervised exam', short: 'Supervised exam', fill: 'bg-butter' },
  online: { rank: 1, label: 'Online quiz or exam', short: 'Online quiz or exam', fill: 'bg-sky' },
}

export const CERTS: Cert[] = [
  { id: 'hubspot', short: 'HubSpot', name: 'HubSpot Inbound Sales', price: 0, proof: 'online' },
  { id: 'salesforce', short: 'Salesforce', name: 'Salesforce Sales Foundations', price: 75, proof: 'proctored' },
  { id: 'meddic', short: 'MEDDPICC', name: 'MEDDIC Academy MEDDPICC', price: 297, proof: 'online' },
  { id: 'nasp', short: 'NASP CPSP', name: 'NASP CPSP', price: 795, proof: 'online' },
  { id: 'factor8', short: 'Factor 8', name: 'Factor 8 Prospecting', price: 799, proof: 'online' },
  { id: 'smei', short: 'SMEI SCPS', name: 'SMEI SCPS', price: 1139, proof: 'proctored' },
  { id: 'wbd', short: 'Winning by Design', name: 'Winning by Design', price: 1500, proof: 'online' },
  { id: 'cpsc', short: 'IPA CPSC', name: 'IPA CPSC', price: 2495, proof: 'live' },
]

export const usd = (n: number): string => (n === 0 ? 'Free' : `$${n.toLocaleString('en-US')}`)

// BLS median for wholesale and manufacturing sales reps, May 2025.
export const REP_HOURLY = 36.76
