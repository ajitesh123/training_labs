import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { BillReader } from './figures-bill'
import { HonestNumber } from './figures-number'
import { KitchenTable } from './figures-table'

// ------------------------------------------------------------------------------
// what changed in 2026, the bill, the number, the objections
// ------------------------------------------------------------------------------
export function WhatChangedSection() {
  return (
    <Section id="what-changed" title="What changed for solar sales reps in 2026?">
      <p>
        The biggest line in the old pitch is gone. The IRS allows the Residential Clean Energy Credit only for systems{' '}
        <ExtLink href={SRC.irsCredit}>placed in service by December 31, 2025</ExtLink>, and the date that counts is{' '}
        <ExtLink href={SRC.irsFaq}>when installation is finished</ExtLink>, not when the homeowner paid. On a median
        quote that was worth more than $9,000.
      </p>
      <p>Three things follow, and a course recorded before 2026 will not mention any of them:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>The price is the price.</strong> EnergySage’s median quote in the first half of 2026 was{' '}
          <ExtLink href={SRC.energySageReport}>$2.57 a watt, or $30,712 for 12 kW</ExtLink>, with an average payback of
          10.9 years. Reps now have to defend that number without a discount arriving from the IRS.
        </li>
        <li>
          <strong>More quotes are leases and PPAs.</strong> The share of EnergySage installers quoting third-party
          ownership went{' '}
          <ExtLink href={SRC.energySageNews}>from about 14% to about 41% in six months</ExtLink>. A company that owns the
          system may still claim a business credit under{' '}
          <ExtLink href={SRC.code48e}>Section 48E</ExtLink>, within deadlines. That credit is the company’s. “You keep the
          tax credit if you lease” is wrong; “the owner may claim one, and here is what you pay” is right.
        </li>
        <li>
          <strong>The sales conversation itself is regulated.</strong> Texas began registering solar salespeople in
          September 2026, and attorneys general are reading training scripts. More on that below.
        </li>
      </ul>
      <p>
        So check the date on whatever you buy or inherit. When we read course pages in December 2026, one popular
        program’s FAQ still told reps to explain a 30% federal credit. A rep who learns that line and says it at a
        kitchen table this month is making a false statement about somebody’s taxes.
      </p>
    </Section>
  )
}

export function BillSection() {
  return (
    <Section id="read-the-bill" title="How should a solar rep read an electric bill?">
      <p>
        Before any slide. The bill tells you whether solar makes sense for this home, and reading it well is the fastest
        way to show that you know your job. The FTC tells homeowners to{' '}
        <ExtLink href={SRC.ftcSolar}>add up a year of metered use and look at the fixed charges</ExtLink>, so a rep who
        does it with them is following the advice they will find later that night.
      </p>
      <BillReader />
      <p>
        The weak version of this conversation is “so you’re paying about two hundred bucks a month, right?” It skips the
        seasons, the rate and the part that stays. The stronger version takes four minutes and ends with a sentence the
        homeowner can check: “You used 10,070 units last year at about 15 cents, and $14.50 a month is fixed whatever we
        do.” If they are nodding at that point, the rest of the appointment is easier.
      </p>
      <p>
        Practice it on real bills from your own utility, with names removed. Give a new rep five of them and a timer.
        The pass mark: yearly use, price per kWh, fixed charge and rate plan, found and said out loud in under three
        minutes, no notes.
      </p>
    </Section>
  )
}

export function NumberSection() {
  return (
    <Section id="the-number" title="How do you explain solar savings without the tax credit?">
      <p>
        Put two columns side by side: what they pay now, and what they would pay with solar, including the part of the
        bill that stays. Then say which year the second column gets smaller, and what has to be true for that to happen.
        Move the sliders and read the sentence that comes out.
      </p>
      <HonestNumber />
      <p>
        On the starting inputs, solar costs about $10 a month more in year one and becomes cheaper in year four, if the
        rate rises 3% a year. Set the rise to zero and it never does. That is an uncomfortable thing to say in a sales
        appointment, and it is the sentence that survives a second opinion.
      </p>
      <p>
        Use the homeowner’s own rate history for the growth number, not a headline. The US average residential price was{' '}
        <ExtLink href={SRC.eiaPrice}>18.17 cents in September 2026, against 18.05 a year earlier</ExtLink>. In the same
        twelve months it rose from 27.88 to 31.29 cents in Maine and fell from 30.41 to 27.09 in Connecticut. “Rates
        always go up” is a claim two old bills can disprove.
      </p>
    </Section>
  )
}

export function ObjectionsSection() {
  return (
    <Section id="objections" title="Five solar sales objections and what to say">
      <p>
        Most objections at the table are questions about risk. Each stronger line below answers
        with a fact, then hands the decision back.
      </p>
      <div className="space-y-4">
        {OBJECTIONS.map((o, i) => (
          <div key={o.says} className="border-2 border-ink bg-sheet p-4">
            <p className="text-[15px] font-semibold text-ink">
              <span className="tl-mono mr-2 bg-butter px-1.5 py-0.5 text-[11px]">{i + 1}</span>
              {o.says}
            </p>
            <p className="mt-2 text-[15px] text-ink-2">
              <span className="tl-mono mr-1.5 text-[10.5px] font-semibold text-stamp-red">Weak</span>
              {o.weak}
            </p>
            <p className="mt-1.5 text-[15px] text-ink">
              <span className="tl-mono mr-1.5 text-[10.5px] font-semibold text-stamp-green">Stronger</span>
              {o.strong}
            </p>
          </div>
        ))}
      </div>
      <p>
        Single lines are the easy part. What new reps lose is the order: they answer the first question well and then
        rush the third one. Watch what that does over a whole conversation.
      </p>
      <KitchenTable />
      <p>
        The untrained rep’s trust gauge goes up for two answers before it falls, which is why these lines spread through
        a team: they feel like they work. The cost shows up two days later, in the cancellation window. For the wider
        pattern, clarify first and reply second, see our guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>
        . For the whole pitch word for word, from the door to the cancellation talk, see our{' '}
        <Link href="/blog/solar-sales-pitch-script" className={LINK}>
          solar sales pitch script
        </Link>
        .
      </p>
    </Section>
  )
}

const OBJECTIONS = [
  {
    says: '“I heard the tax credit is gone, so it’s not worth it anymore.”',
    weak: '“Don’t worry, there are still plenty of incentives.”',
    strong: '“You heard right. So let’s see if it works without it. If it doesn’t pay back on your bill, I’ll tell you.”',
  },
  {
    says: '“What if we move in five years?”',
    weak: '“Solar adds fifteen grand to your home, guaranteed.”',
    strong: '“Then how you pay matters more than the panels. With a lease, the buyer has to take it over or you buy it out. Let’s read that clause now.”',
  },
  {
    says: '“We’ve had three solar people knock this month.”',
    weak: '“Those guys are scammers. We’re different.”',
    strong: '“Then you have quotes to compare. Put mine next to theirs: price per watt, yearly output, and what happens if it makes less.”',
  },
  {
    says: '“My roof is getting old.”',
    weak: '“It’ll be fine, the panels protect it.”',
    strong: '“How old? If it needs replacing in the next few years, do that first. Taking panels off and putting them back costs you twice.”',
  },
  {
    says: '“It’s a lot of money.”',
    weak: '“It’s less than your cable bill.”',
    strong: '“It is. The full price is here, and over the whole loan you’d pay this much. What would it need to save you to be worth it?”',
  },
]
