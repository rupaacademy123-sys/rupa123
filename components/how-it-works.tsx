import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const steps = [
  {
    title: 'Send an enquiry',
    detail:
      'Use the enquiry form on any course page, or write to us by email.',
  },
  {
    title: 'Get a personal reply',
    detail:
      'Gopalakrishnan G. reads every enquiry and replies by email to understand the learner, the level and what you are looking for.',
  },
  {
    title: 'Start learning',
    detail:
      'Begin at the right stage for the learner and move forward step by step, with clear guidance on what to practise next.',
  },
]

export function HowItWorks({ tone = 'light' }: { tone?: 'light' | 'muted' }) {
  return (
    <section
      className={cn(
        'py-20 sm:py-24',
        tone === 'muted' && 'border-y border-border bg-card'
      )}
    >
      <div className="wrap">
        <SectionHeading
          eyebrow="How it works"
          title="Three simple steps to begin"
          align="center"
        />
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="font-serif text-5xl font-light leading-none text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 font-serif text-2xl leading-snug text-primary">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
