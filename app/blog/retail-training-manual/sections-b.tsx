import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { GiftCardScamScene } from './figures-scam'
import { TheftSorter } from './figures-theft'

// ------------------------------------------------------------------------------
// gift card scams, theft and safety, required training, the template, practice
// ------------------------------------------------------------------------------
export function GiftCardSection() {
  return (
    <Section id="gift-cards" title="The gift card scam page: protect the customer at the counter">
      <p>
        This page protects customers more than the store, and none of the free templates we read for this guide includes it. The{' '}
        <ExtLink href={SRC.ftcScams}>FTC’s gift card scam guidance</ExtLink> is plain: only scammers tell you to buy a gift card and hand
        over the numbers. It also describes how it looks from the till. Scammers tell people which card to buy and often which store to
        go to, sometimes tell them to buy at several stores so cashiers will not get suspicious, and may stay on the phone while the person
        pays.
      </p>
      <p>
        It is not a rare case. In the NRF’s <ExtLink href={SRC.nrfTheft}>Impact of Theft and Violence 2026</ExtLink> study (July 2026),
        69% of retailers reported an increase in phone scams in 2025 and 42% an increase in gift card theft or fraud, even as shoplifting
        incidents fell 12.4%.
      </p>
      <GiftCardScamScene />
      <p>
        Put the warning signs and the line on one page, and add two things the associate can do without anyone’s permission: hand over the
        FTC’s cashier card and call a manager. The FTC’s free <ExtLink href={SRC.ftcToolkit}>Stop Gift Card Scams toolkit</ExtLink>{' '}
        includes that counter card, rack signs and register stickers. Whether the store will refuse the sale is a policy question, so
        answer it on the page instead of leaving a 19-year-old to decide alone.
      </p>
    </Section>
  )
}

export function TheftSection() {
  return (
    <Section id="theft" title="Theft and safety: what associates do, and what they never do">
      <p>
        A small-business template from <ExtLink href={SRC.firsthr}>FirstHR</ExtLink> names the gap in most retail manuals well: they
        cover loss prevention but leave out what an employee is not expected to handle alone during a suspected theft. Without that page, a new hire has to decide
        in the moment, with their heart racing.
      </p>
      <p>
        OSHA’s <ExtLink href={SRC.osha}>recommendations for late-night retail</ExtLink> (advisory, not a standard) say training should
        limit workers from intervening in altercations unless enough staff or security are present, and should give specific instructions
        for a robbery, such as turning over money or goods without resistance, and for attempted shoplifting. The same document says
        effective training uses role-playing, simulations and drills, should be repeated at least once a year, and should be given to new,
        temporary and visiting workers too. NIOSH’s 2023 guide for{' '}
        <ExtLink href={SRC.niosh}>gas stations and convenience stores</ExtLink> tells employees to remove themselves from an unsafe situation
        if they can and call the police.
      </p>
      <TheftSorter />
      <p>
        The middle column is the one only your store can write. Some retailers have staff check receipts at the door, some never let
        associates approach a suspected shoplifter. Either is defensible. Leaving it unwritten is not.
      </p>
    </Section>
  )
}

export function LawSection() {
  return (
    <Section id="law" title="Training the law requires">
      <p>
        A manual is not a compliance program, but it should have one page that lists the training the law requires and when each person
        last completed it. A few common rules for US stores:
      </p>
      <DataTable
        columns={['Requirement', 'Applies to', 'What and how often', 'Source']}
        rows={[
          ['Tobacco age check', 'Any store selling tobacco or e-cigarettes', 'Sell only to 21 and over; check photo ID of anyone under 30', <ExtLink key="a" href={SRC.fda}>FDA</ExtLink>],
          [
            'Harassment prevention, California',
            'Employers with 5 or more employees',
            '1 hour for non-supervisors, 2 for supervisors, every 2 years; new hires within 6 months; seasonal staff hired for under 6 months within 30 days or 100 hours',
            <ExtLink key="b" href={SRC.caCrd}>CRD</ExtLink>,
          ],
          ['Workplace violence prevention, California', 'Employers covered by Labor Code 6401.9', 'Training when the plan is set up, then every year', <ExtLink key="c" href={SRC.caWpv}>Labor Code 6401.9</ExtLink>],
          ['Harassment prevention, New York', 'Every employer, including part-time and seasonal staff', 'Interactive training at least once a year', <ExtLink key="d" href={SRC.ny}>NY.gov</ExtLink>],
          ['Harassment prevention, Illinois', 'Employers with 1 or more employees', 'Every calendar year, by December 31', <ExtLink key="e" href={SRC.il}>IDHR</ExtLink>],
        ]}
        note="Summary for training purposes, read December 27, 2026; not legal advice. Cities and other states add their own rules, and alcohol sales training varies by state."
      />
      <p>
        Two details matter in retail. California’s 30-day rule catches holiday hires, who may be gone before a six-month deadline would
        arrive. And California and New York both require the harassment training to be interactive, so a page in the manual can point to
        it but cannot replace it.
      </p>
    </Section>
  )
}

const OUTLINE = [
  'Start here: map, people, breaks, who to call',
  'Opening and the float',
  'The floor: greeting, product cards, fitting rooms, holds',
  'The till: sales, refunds and overrides, ID check, gift card check',
  'Peak: queues, price disputes, suspected theft',
  'Closing and cash-up',
  'Safety and emergencies',
  'Required training log and sign-off sheet',
]

const PAGE_FIELDS = [
  'Title, page number, owner, review date',
  'When it applies',
  'Who does it, and who can override',
  'Steps, one action each',
  'The words to say, and the words never to say',
  'The mistake to watch for',
  'Pass mark, checked by watching',
]

export function TemplateSection() {
  return (
    <Section id="template" title="Retail training manual template">
      <p>Copy the outline, then give every page the same seven fields, in the same order, so people know where to look.</p>
      <div className="my-6 grid gap-4 md:grid-cols-2">
        {[
          { title: 'Manual outline', items: OUTLINE },
          { title: 'Every page', items: PAGE_FIELDS },
        ].map((block, bi) => (
          <div key={block.title} className={`border-2 border-ink bg-sheet ${bi === 1 ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''}`}>
            <p className="tl-mono border-b-2 border-ink bg-sky-soft px-4 py-2 text-[11px] font-bold text-ink">{block.title}</p>
            <ol className="divide-y divide-ink/15">
              {block.items.map((item, i) => (
                <li key={item} className="grid grid-cols-[2rem_1fr] gap-2 px-4 py-2 text-[13.5px] leading-snug text-ink">
                  <span className="tl-mono pt-0.5 text-[11px] font-bold text-ink-2">{String(i).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <p>
        Free templates such as <ExtLink href={SRC.disprz}>Disprz’s retail training template</ExtLink> (October 2026), seven modules
        adding up to 140 minutes, are a fine start for the schedule. Use them for when training happens, and this outline for what each
        page says.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="Practice the hard pages out loud">
      <p>
        Reading a page does not make the words come out at the counter. The pages that fail under pressure are the ones with an upset,
        embarrassed or frightened customer: the no-receipt return, the ID refusal, the gift card scam. OSHA’s own guidance points to
        role-play and drills for exactly this kind of moment. Ten minutes per page, with a supervisor playing the customer and pushing
        back once, before the associate’s first solo shift, is enough to find out whether the counter version works.
      </p>
      <Disclosure />
      <p>
        If supervisors do not have the time, an AI customer can play the part.{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, which publishes this site, lets you turn a manual page into a voice role play
        where the customer pushes back the same way every time; it has 25 free minutes, and team plans start at $299 a month for 15 seats
        (December 2026). For the selling side of the floor (the greeting, discovery and add-ons), our{' '}
        <Link href="/blog/retail-sales-training" className={LINK}>
          retail sales training guide
        </Link>{' '}
        has the lines and a four-week practice plan.
      </p>
    </Section>
  )
}
