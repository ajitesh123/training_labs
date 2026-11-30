import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'voice-ai-latency',
  title: 'Voice AI Latency: Why AI Roleplay Feels Real or Robotic, and How to Test It',
  seoTitle: 'Voice AI Latency: What Makes AI Roleplay Feel Real',
  description:
    'Voice AI latency decides if AI roleplay feels real. People reply in about 200 ms; voice agents take 1.3 s or more. Pauses, interruptions and a 10-minute test.',
  datePublished: '2026-11-30',
  faqs: [
    {
      q: 'What is voice AI latency?',
      a: 'It is the gap between the moment you stop talking and the moment you hear the AI start its reply. It is also called time to first audio or voice-to-voice latency. The number that matters is the one measured where the listener hears it, which includes the time the system waits to decide you have finished, speech recognition, the language model, speech synthesis and the network.',
    },
    {
      q: 'What is a good latency for voice AI?',
      a: 'People in conversation usually reply within 0 to 200 milliseconds of each other (Stivers and colleagues, PNAS 2009). Research summarized by Evalgent in October 2026 finds listener judgments drop between about 600 and 900 milliseconds, and callers start saying “hello?” at around two seconds of silence. For roleplay practice, aim for a typical gap near one second and treat anything past two seconds as broken.',
    },
    {
      q: 'Why does AI roleplay interrupt me when I pause?',
      a: 'Because the system decides you have finished speaking after a fixed stretch of silence. If that wait is short, a pause to think looks like the end of your turn and the AI jumps in. If it is long, every reply starts late. Better systems also use what you said, such as a sentence ending in “and…”, to decide whether you are done.',
    },
    {
      q: 'Is speech-to-speech AI better than a cascaded pipeline for roleplay?',
      a: 'It is faster, but not better on every count. In a 2026 study of a manager coaching tool, a speech-to-speech model replied in 1.4 seconds at the median against 4.2 seconds for a speech recognition, language model and speech synthesis pipeline, and handled interruptions natively. The cascaded pipeline stayed in character much more reliably, and the team shipped it. Pick based on which failure would hurt your scenario more.',
    },
    {
      q: 'How do I test whether an AI roleplay tool sounds real?',
      a: 'Run a 10-minute test in a free trial: pause mid-sentence for a second, say “mm-hm” while the AI talks, interrupt it with a new point, read out a long number, ask an off-script question, push back three times, and listen for how long each reply takes. Record the session and listen back, because gaps feel shorter while you are talking than they are.',
    },
    {
      q: 'Does latency affect how well people learn from AI roleplay?',
      a: 'No published study yet links response delay to training outcomes directly. What builders report is behavioral: when a simulator cuts trainees off during pauses, they adapt by speaking without natural pauses, which makes the practice less like a real conversation (RSE Labs, April 2026). Long gaps also cause people to talk over the reply, which breaks the flow of the scenario.',
    },
  ],
}

export const meta = {
  category: 'Buyer’s Guide',
  date: 'November 30, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'human-baseline', label: 'How fast people reply' },
  { id: 'measured', label: 'Claimed vs measured' },
  { id: 'architecture', label: 'Speech-to-speech vs cascaded' },
  { id: 'pauses', label: 'When you pause to think' },
  { id: 'interruptions', label: 'Interruptions and “mm-hm”' },
  { id: 'why-training', label: 'Why practice is stricter' },
  { id: 'test', label: 'A 10-minute realism test' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

export const SRC = {
  stivers: 'https://www.pnas.org/doi/10.1073/pnas.0903616106',
  evalgentCost: 'https://www.evalgent.com/blog/cost-of-latency-voice-agents',
  evalgentBarge: 'https://www.evalgent.com/blog/interruption-detection-evaluation-voice-agents',
  telnyx: 'https://telnyx.com/resources/voice-ai-agents-compared-latency',
  rse: 'https://rse-labs.com/research/voice-ai-for-roleplay-training',
  coach: 'https://aclanthology.org/2026.emnlp-industry.77.pdf',
  twilio: 'https://www.twilio.com/en-us/blog/insights/ai-voice-agent-interruption-handling',
  microsoft: 'https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-best-practice',
  dasha: 'https://dasha.ai/blog/voice-ai-latency',
  ttai: 'https://www.toughtongueai.com/pricing/',
}
