import Link from 'next/link'
import type { ReactNode } from 'react'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { EXERCISES, type Exercise, type Level } from './exercises'
import { ScriptVsCards } from './figures-cards'
import { ProficiencyGap } from './figures-gap'

// ------------------------------------------------------------------------------
// why practice, role cards, and the twelve exercises by level
// ------------------------------------------------------------------------------
export function WhySection() {
  return (
    <Section id="why" title="Why give students role play exercises at all?">
      <p>
        Because communication is the skill students and employers agree matters most, and the one they disagree about most. In{' '}
        <ExtLink href={SRC.nace}>NACE’s January 2025 analysis</ExtLink>, 96.3% of college students and 96.1% of employers called
        communication very or extremely important. But 78.1% of students rated new graduates very or extremely proficient at it, and only
        53.5% of employers did.
      </p>
      <ProficiencyGap />
      <p>
        The phone is the sharpest case. In a <ExtLink href={SRC.yougov}>YouGov survey published in March 2026</ExtLink>, 65% of Gen Z said
        calling a stranger makes them uncomfortable. Nottingham College now runs phone confidence sessions where students role play interview
        questions and then make small real calls, the <ExtLink href={SRC.bbc}>BBC reported in January 2025</ExtLink>, and Murdoch
        University’s journalism school aims for each student to try{' '}
        <ExtLink href={SRC.murdoch}>at least ten phone calls in class</ExtLink>, classmates first, then strangers.
      </p>
      <p>
        Does it work? The strongest evidence comes from medical schools. A{' '}
        <ExtLink href={SRC.gelis}>2020 systematic review in Simulation in Healthcare</ExtLink> of 22 studies found that peer role-play,
        where students take turns playing both sides, improved communication skills about as well as other simulation methods, and two studies
        found it cheaper than hiring actors. None measured behavior in real life afterward, so treat it as practice that helps, not a
        guarantee. For the wider research on role play as a teaching method, see our guide to{' '}
        <Link href="/blog/role-play-in-teaching" className={LINK}>
          role play in teaching
        </Link>
        .
      </p>
    </Section>
  )
}

export function RoleCardsSection() {
  return (
    <Section id="role-cards" title="Write role cards, not scripts">
      <p>
        Most free role play exercises for students come in one of two forms. Some are full scripts, like the{' '}
        <ExtLink href={SRC.cde}>Colorado Department of Education’s scripted examples</ExtLink> for refusal skills and conflict resolution.
        Others give only the situation: “at the restaurant,” “ask a professor a question,” as in{' '}
        <ExtLink href={SRC.ecu}>East Carolina University’s college communication scenarios</ExtLink>. A script is useful once, to model what
        good sounds like for younger students. After that it becomes reading aloud. A bare situation leaves students inventing the whole
        conversation in front of their friends, which is where the giggling starts.
      </p>
      <p>
        The stronger form sits between them. Each student gets a card with who they are, what they want, and one thing the other person does
        not know. <ExtLink href={SRC.nokidding}>English, no kidding</ExtLink> puts the rule well for language classes: a role play works when
        each student knows something the other does not. Then add a pass mark, three or four things an observer can tick by ear.
      </p>
      <ScriptVsCards />
      <p>To write your own, keep every card to four lines:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Situation:</strong> one sentence, in the student’s world.
        </li>
        <li>
          <strong>Your goal:</strong> what you want by the end of the conversation.
        </li>
        <li>
          <strong>Only you know:</strong> one fact or pressure that makes the other side harder to deal with.
        </li>
        <li>
          <strong>Pass if:</strong> three or four things a classmate can hear, not judge. “Asks for a specific date” works; “is confident”
          does not.
        </li>
      </ol>
      <p>
        The twelve exercises below follow that format. Card B is written so it can be played by a classmate, the teacher, or an AI partner.
      </p>
    </Section>
  )
}

type LevelSectionProps = { id: string; level: Level; title: string; intro: ReactNode }

function LevelSection({ id, level, title, intro }: LevelSectionProps) {
  return (
    <Section id={id} title={title}>
      <p>{intro}</p>
      <div className="mt-5 grid gap-4">
        {EXERCISES.filter((e) => e.level === level).map((e) => (
          <ExerciseCard key={e.n} ex={e} />
        ))}
      </div>
    </Section>
  )
}

function ExerciseCard({ ex }: { ex: Exercise }) {
  return (
    <div className="border-2 border-ink bg-sheet p-4">
      <p className="tl-mono text-[10.5px] font-semibold text-ink-2">
        Exercise {ex.n} · {ex.skill}
      </p>
      <h3 className="mt-1 text-lg font-semibold text-ink">{ex.title}</h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <p className="border-2 border-ink bg-butter p-2.5 text-[14px] leading-snug text-ink">
          <span className="tl-mono mb-1 block text-[10px] font-semibold">Card A</span>
          {ex.a}
        </p>
        <p className="border-2 border-ink bg-sky-soft p-2.5 text-[14px] leading-snug text-ink">
          <span className="tl-mono mb-1 block text-[10px] font-semibold">Card B</span>
          {ex.b}
        </p>
      </div>
      <p className="tl-mono mt-3 text-[10px] font-semibold text-ink-2">Pass if</p>
      <ul className="mt-1 space-y-1 text-[14px] text-ink">
        {ex.pass.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="font-mono text-stamp-green">✓</span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function MiddleSchoolSection() {
  return (
    <LevelSection
      id="middle-school"
      level="middle"
      title="Role play exercises for middle school students"
      intro="At eleven to fourteen, the hard conversations are with friends and teachers: getting something back, saying no, asking for help, and saying sorry properly."
    />
  )
}

export function HighSchoolSection() {
  return (
    <LevelSection
      id="high-school"
      level="high"
      title="Role play exercises for high school students"
      intro="High school adds requests with a plan behind them, the first phone calls to strangers, and bad news for parents. Exercise 6 is the one students avoid; run it back to back so nobody can read faces."
    />
  )
}

export function CollegeSection() {
  return (
    <LevelSection
      id="college"
      level="college"
      title="Role play exercises for college students"
      intro={
        <>
          College conversations decide grades, references and first jobs, and nobody schedules practice for them. Exercise 12 pairs well
          with a full{' '}
          <Link href="/blog/mock-interviews-for-college-students" className={LINK}>
            mock interview day run by the placement cell
          </Link>
          .
        </>
      }
    />
  )
}
