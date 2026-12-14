import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { RoomRequests } from './figures-asks'
import { OffLabelTalk } from './figures-label'

// ------------------------------------------------------------------------------
// programs and prices, the door, the operating room, the off-label question
// ------------------------------------------------------------------------------
export function CostSection() {
  return (
    <Section id="cost" title="How much does medical device sales training cost?">
      <p>
        Two different things share this name. Career courses are bought by people who want a first job in the field. Employer
        training is given to reps after they are hired, on that company’s products. Prices are published only for the first.
      </p>
      <DataTable
        columns={['Program', 'Price, December 2026', 'Length', 'Practice it describes']}
        rows={[
          [
            <ExtLink key="cc" href={SRC.courseCareers}>CourseCareers</ExtLink>,
            '$499, or four payments of $150',
            'Self-paced, 20 hours of video',
            '26 exercises and a proctored final exam',
          ],
          [
            <ExtLink key="msa" href={SRC.msa}>Medical Sales Academy</ExtLink>,
            '$997, or $1,997 for the full system',
            'Self-paced',
            'A practice simulator, in the higher tier only',
          ],
          [
            <ExtLink key="bio" href={SRC.msc}>Medical Sales College, TotalBio</ExtLink>,
            '$9,850',
            '8 weeks online, about 20 hours a week',
            'Interview simulations. Built for roles outside orthopedics and the OR',
          ],
          [
            <ExtLink key="to" href={SRC.msc}>Medical Sales College, TotalOrtho</ExtLink>,
            '$14,495',
            '9 weeks online, 1 week in person',
            'Virtual operating room observation, mock interviews',
          ],
          [
            <ExtLink key="top" href={SRC.msc}>Medical Sales College, TotalOrtho+</ExtLink>,
            '$19,495',
            '3 weeks online, 7 weeks on campus',
            'Hands-on practicums, live mock interviews',
          ],
          [<ExtLink key="hida" href={SRC.hida}>HIDA, AMS training</ExtLink>, 'Quote', 'Course catalog', 'For medical distributors and their reps'],
        ]}
        note="Read from each provider’s own page. Refund terms, travel and financing differ."
      />
      <p>
        Medical Sales College reports that 82% of its graduates are placed in jobs, after an average of 102 to 126 days
        depending on the program. It also says something few schools do: if you already have business-to-business sales or
        clinical experience, apply for jobs first. For context on what the job pays back, the{' '}
        <ExtLink href={SRC.bls}>Bureau of Labor Statistics</ExtLink> puts the median wage for reps selling technical and
        scientific products at $104,920 in May 2025. That covers far more than devices.
      </p>
      <p>
        If you train a team that is already hired, none of these is your program. You need your own product training plus
        practice in the conversations below. Our{' '}
        <Link href="/blog/healthcare-sales-training" className={LINK}>
          healthcare sales training guide
        </Link>{' '}
        compares the firms that sell to companies.
      </p>
    </Section>
  )
}

export function DoorSection() {
  return (
    <Section id="door" title="What do you need before you can enter an operating room?">
      <p>
        Paperwork, an invitation, and consent. Every hospital has its own version, and the{' '}
        <ExtLink href={SRC.acs}>American College of Surgeons</ExtLink> and{' '}
        <ExtLink href={SRC.aorn}>AORN</ExtLink>, the association of perioperative nurses, describe what it should contain.
        Budget for this in the first weeks of any training plan, because a rep without clearance cannot cover a case.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Training on record:</strong> patient privacy, aseptic technique, infectious disease and blood-borne
          pathogens, and fire, electrical and radiation safety.
        </li>
        <li>
          <strong>Checks by your employer:</strong> background, sanctions lists, employment and a drug screen.
        </li>
        <li>
          <strong>A yes from the surgeon</strong> before the day, and an introduction to the whole team when you arrive.
        </li>
        <li>
          <strong>A patient who knows.</strong> The patient should be told you will be there and why, with consent recorded
          the way the hospital requires.
        </li>
        <li>
          <strong>Visible identity:</strong> a photo badge at all times, so nobody mistakes you for staff.
        </li>
      </ul>
      <p>
        Prior experience does not shorten the list. AORN recommends the same restrictions for a rep who used to be a nurse or
        a surgical technologist as for one who sold copiers last year. That is worth saying early to clinical hires, because
        they are the ones whose hands move first.
      </p>
    </Section>
  )
}

export function OrRulesSection() {
  return (
    <Section id="or-rules" title="What can a medical device rep do in the operating room?">
      <p>
        You are there as an adviser on your product. You can answer questions, name the parts, point to them, teach the staff
        before the case, and in some hospitals adjust a device remotely to the surgeon’s specification. You should not touch
        the patient, scrub in, open sterile supplies, or make a clinical decision. Reps interviewed for a{' '}
        <ExtLink href={SRC.plos}>2016 study in PLOS ONE</ExtLink> described using a laser pointer to show the scrub tech what
        to hand over next, and speaking mostly when spoken to.
      </p>
      <p>
        Knowing the rule is easy. The trouble is that the request to break it comes from someone senior, in a hurry, who you
        would very much like to please. Try these six.
      </p>
      <RoomRequests />
      <p>
        The line does get crossed. That same study cites an anonymous survey of 43 industry reps in which 88% had given verbal
        instruction to a surgical team during an operation, and 21% had been in direct physical contact with a patient or the
        team. Sixteen of the 43 had been part of a case where they felt their own involvement was excessive. It is a small
        survey, but those are the reps saying it.
      </p>
      <p>
        The memory one deserves its own drill. Among incidents{' '}
        <ExtLink href={SRC.paReports}>reported in Pennsylvania</ExtLink>, a rep told a surgical team to flash sterilize a drill
        for 10 minutes. The manufacturer’s instructions said 15. Nobody was being careless. Someone asked an expert, and the
        expert answered. Train reps to open the document every time, even when they are sure.
      </p>
    </Section>
  )
}

export function OffLabelSection() {
  return (
    <Section id="off-label" title="What should you say when a surgeon asks about an off-label use?">
      <p>
        Surgeons may use a cleared device in ways it was not cleared for. That is their decision as clinicians. What you say
        about it is your company’s problem, and the question usually arrives casually, in a corridor, from someone who simply
        wants to know.
      </p>
      <OffLabelTalk />
      <p>
        FDA’s <ExtLink href={SRC.fda2011}>2011 draft guidance</ExtLink> recommends that sales and marketing staff have no input
        on the content of these answers. It also draws a useful line about who started it: if the rep brings the use up, or
        hints at it and invites a request, the question counts as solicited. The surgeon has to have raised it alone.
      </p>
      <p>
        The rules moved in January 2025, when FDA finalized{' '}
        <ExtLink href={SRC.fda2025}>guidance on sharing scientific information about unapproved uses</ExtLink>. Companies now
        have a clearer way to do it, with disclosures, separation from promotion, and specialized training for whoever does the
        sharing. Some companies will let trained field staff take part. Others will not. So the training question is not what FDA
        permits. It is whether every rep on the team can say your company’s version without stopping to think.
      </p>
    </Section>
  )
}
