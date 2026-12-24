import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { FeeTotal, TwoQuestions } from './figures-rules'
import { ScriptBoard } from './figures-scripts'
import { HoldBars } from './figures-time'
import { ScenarioBlock } from './scenario-block'

// ------------------------------------------------------------------------------
// how to run a script, then arrival and money scripts
// ------------------------------------------------------------------------------
export function HowToRunSection() {
  return (
    <Section id="how-to-run" title="How to run a front desk role play in five minutes">
      <p>
        Each script has four parts, and each part belongs to a different person. Three agents rotate through the roles, so everyone plays
        the desk once in a fifteen-minute round.
      </p>
      <DataTable
        columns={['Role', 'Gets', 'Does']}
        rows={[
          ['Desk agent', 'The situation in one line', 'Handles the guest from instinct, then again aiming for the passing line'],
          ['Guest', 'The opening line and the hidden fact', 'Stays in character; reveals the hidden fact only if asked the right question'],
          ['Observer', 'The pass marks', 'Says yes or no to each mark and quotes the line that decided it'],
        ]}
      />
      <p>
        Run each scenario twice and score both tries. The first shows what the agent says under pressure; the second is where the passing
        line gets said out loud. The gap between them is your training plan.
      </p>
      <ScriptBoard />
      <p>
        Before you use the scripts, change the fees, room types and what an agent can offer without a manager to match your property.
        Stayntouch’s <ExtLink href={SRC.stayntouch}>front desk training guide (October 2026)</ExtLink> has an escalation authority matrix
        that is a good template for that last part, and a scenario library grouped by how upset the guest is. The scripts here add the
        words and the marks.
      </p>
    </Section>
  )
}

export function ArrivalSection() {
  return (
    <Section id="arrival" title="Arrival scripts: the missing booking, the wrong room, the service dog">
      <p>Arrival is where tired guests meet the system’s mistakes. Each script rewards checking the facts before answering.</p>
      <ScenarioBlock id="no-booking" />
      <ScenarioBlock id="room-type" />
      <ScenarioBlock id="service-animal" />
      <p>
        The service animal script leaves the least room to improvise, because federal rules decide what the agent may say. The Department
        of Justice’s <ExtLink href={SRC.adaFaq}>service animal FAQ</ExtLink> is short; here is how eight lines an agent might reach for
        fall under it.
      </p>
      <TwoQuestions />
      <p>
        The same FAQ allows a hotel to exclude a service animal that is out of control when the handler does not act, or that is not
        housebroken, and says emotional support animals are not service animals under the ADA. Practice those two with a manager present.
      </p>
    </Section>
  )
}

export function MoneySection() {
  return (
    <Section id="money" title="Money scripts: the fee, the hold and the travel-site booking">
      <p>Money questions become complaints when the agent sounds vague. Each passing line says what the charge is and what happens next.</p>
      <ScenarioBlock id="fee" />
      <p>
        The FTC’s <ExtLink href={SRC.ftcFaq}>Rule on Unfair or Deceptive Fees</ExtLink>, in effect since May 12, 2025, requires US hotels
        that advertise a price to show the total, including mandatory fees, upfront. Its staff FAQ adds that a business must describe what
        a fee is for and avoid vague phrases like “service fee.” The passing line names what the fee covers for the same reason.
      </p>
      <FeeTotal />
      <ScenarioBlock id="hold" />
      <p>
        Agents get this one wrong by promising a date the hotel does not control. Marriott’s{' '}
        <ExtLink href={SRC.marriottHold}>help center (October 2026)</ExtLink> says most banks release a hold in 3 to 7 business days and
        international cards can take up to 30 days; <ExtLink href={SRC.ihgHold}>IHG</ExtLink> says up to 30 business days;{' '}
        <ExtLink href={SRC.hiltonHold}>Hilton</ExtLink> says within 72 hours, sometimes longer. And as the{' '}
        <ExtLink href={SRC.nebraskaHold}>Nebraska Department of Banking and Finance</ExtLink> notes, a hold on a debit card ties up cash,
        while on a credit card it uses available credit.
      </p>
      <HoldBars />
      <ScenarioBlock id="ota" />
      <p>
        The passing line is accurate, not a brush-off: <ExtLink href={SRC.expedia}>Expedia’s terms</ExtLink> route changes through its Help
        Center, and <ExtLink href={SRC.booking}>Booking.com</ExtLink> handles date changes from the confirmation email or its site. The desk
        adds what the site cannot: availability on the new dates and a fast answer if the site asks the hotel to approve the change.
      </p>
    </Section>
  )
}
