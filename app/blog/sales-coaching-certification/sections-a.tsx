import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ProgramGrid } from './figures-grid'
import { SpacedVsBlock } from './figures-weeks'

// ------------------------------------------------------------------------------
// what a certificate proves, the programs, the quote-only ones, spaced vs block
// ------------------------------------------------------------------------------
export function ProvesSection() {
  return (
    <Section id="what-it-proves" title="What a sales coaching certificate can prove">
      <p>
        Every program on this page will give you a certificate with “coach” on it. They differ in what you had to do to get it, and that is
        the only part a future employer, client or boss can rely on. We found four kinds:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>You finished it.</strong> Watch the lessons, do the exercises, get the certificate. This proves you were exposed to a model.
        </li>
        <li>
          <strong>You passed a quiz.</strong> Multiple-choice questions along the way or at the end. This proves you remember the model.
        </li>
        <li>
          <strong>You built something.</strong> A set of plans, templates or tools, each one checked. This proves you can produce the
          paperwork of a sales system.
        </li>
        <li>
          <strong>Someone watched you coach.</strong> A tutor or assessor observes a real or role-played coaching conversation and scores
          it, often alongside a log of real coaching hours. This is the only kind that proves you can do the thing.
        </li>
      </ul>
      <p>
        None of the first three is useless. A new manager who has never seen a coaching model benefits from a cheap course. But if the
        certificate is meant to tell someone that you coach well, only the fourth kind says so.
      </p>
    </Section>
  )
}

export function ComparedSection() {
  return (
    <Section id="compared" title="Sales coaching certifications compared">
      <p>
        These are the programs that publish enough to compare, plus the Brooks Group, which issues a certificate after its manager program but
        quotes on request. The ICF’s credential is included because it is the standard in coaching generally, though it is not about sales.
      </p>
      <ProgramGrid />
      <p>
        A few details matter more than the headline price. <ExtLink href={SRC.transformation}>Transformation Academy</ExtLink> ($197, 25
        hours) is aimed at coaches and entrepreneurs who sell their own services, not at sales managers.{' '}
        <ExtLink href={SRC.gli}>GLI’s Certified Sales Coach</ExtLink> ($399 self-paced, $599 live) assesses with an online exam of multiple
        choice, a case study and assignments, and its page says plainly that it is not accredited or endorsed by any outside body.{' '}
        <ExtLink href={SRC.sec}>Sales Enablement Collective’s course</ExtLink> takes about three hours and certifies you once you pass 35
        exam questions, with one retake.
      </p>
      <p>
        <ExtLink href={SRC.rain}>RAIN Sales Coaching</ExtLink> is $199 a month for seven modules that its page suggests finishing in under two
        months, with knowledge checks and a certificate of completion. It is aimed squarely at sales managers.{' '}
        <ExtLink href={SRC.sprints}>Strategy Sprints</ExtLink> is a different product: $9,000 for twelve weekly sessions or $7,500 for a
        two-day intensive, plus $1,995 a year to renew, and you are certified when twelve artifacts of a sales system exist and work. Its own
        page calls it a proprietary methodology credential, built for coaches and consultants who will sell that system to clients.
      </p>
      <p>
        The one sales-specific program we found that certifies by watching is the{' '}
        <ExtLink href={SRC.iscL1}>Institute of Sales Coaching</ExtLink>. Level 1 is £2,250 for ten live sessions of about 90 minutes over three
        to six months. You log real coaching alongside the sessions, and you certify by submitting a portfolio and passing a live, assessed
        coaching role play with your tutor. <ExtLink href={SRC.iscL2}>Level 2</ExtLink> is £2,750, for people with 15 or more years of sales
        leadership, a coaching practice of a year or more, or Level 1 behind them; the 25 coaching hours logged in Level 1 carry over.
      </p>
      <p>
        If you are comparing certifications for reps rather than for coaches, our{' '}
        <Link href="/blog/sales-certification-programs" className={LINK}>
          guide to sales certification programs
        </Link>{' '}
        covers MEDDIC, Sandler, Winning by Design and others.
      </p>
    </Section>
  )
}

export function QuoteOnlySection() {
  return (
    <Section id="quote-only" title="Sales coaching programs for teams that quote on request">
      <p>
        The big sales training firms all run coaching programs for managers, and none of them publishes a price. LAK Group, which compared
        six providers in <ExtLink href={SRC.lak}>October 2026</ExtLink>, found the same. What they do publish is the format:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <ExtLink href={SRC.richardson}>Richardson’s Sprint Coaching</ExtLink>: three four-hour virtual sessions or an in-person version, with
          digital learning before and after.
        </li>
        <li>
          <ExtLink href={SRC.sbi}>High-Impact Sales Coaching</ExtLink>, from Sales Readiness Group and SBI: one day on site or
          three two-hour virtual sessions, built around role plays and scenarios.
        </li>
        <li>
          <ExtLink href={SRC.brooks}>The Brooks Group’s Sales Leadership Accelerator</ExtLink>: six two-hour virtual sessions or two days in
          person, with a professional certification for every participant afterward.
        </li>
        <li>
          <ExtLink href={SRC.kornFerry}>Korn Ferry’s Professional Sales Coaching</ExtLink>: an onsite, instructor-led workshop.
        </li>
      </ul>
      <p>
        These programs are built for teaching ten or fifty managers one shared model, which has real value: reps hear the same language from
        every manager. None of the four pages we read describes a later check where someone watches each manager coach a real rep. If you
        buy one, ask whether that exists, or plan to do it yourself.
      </p>
    </Section>
  )
}

export function WeeksSection() {
  return (
    <Section id="weeks" title="Why weeks beat a weekend">
      <p>
        Look at the formats above and most of them come in two sizes: spread over weeks, or packed into a day or two. There is a small but
        direct study of exactly that choice. In 2007, psychologist Anthony Grant compared{' '}
        <ExtLink href={SRC.grant2007}>two versions of the same coaching skills course</ExtLink>: 23 people took it over 13 weeks, in weekly
        2.5-hour workshops with practice between them, and 20 took it as two days with a three-week gap.
      </p>
      <SpacedVsBlock />
      <p>
        Both groups got better at goal-focused coaching. The 13-week group improved more, and only that group showed a rise in emotional
        intelligence. Grant’s advice was that organizations wanting more than a surface effect should spread the training over weeks.
      </p>
      <p>
        A second study by Grant, of <ExtLink href={SRC.grant2010}>99 executives and managers</ExtLink> in 2010, explains why the time after
        the course matters too. Managers early in adopting coaching had lower confidence and weaker skills. The perceived costs of coaching
        fell as they went on, but it took about six months before the benefits outweighed them. A certificate in week two lands right in the
        hardest part of that stretch. Look for a program that keeps you coaching and reporting back for months, not one that ends with the
        last video.
      </p>
    </Section>
  )
}
