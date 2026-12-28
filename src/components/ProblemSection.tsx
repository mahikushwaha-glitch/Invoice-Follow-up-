import {AlertCircle, Clock, Layers} from 'lucide-react';
import {PROJECT_DETAILS} from '../../config';
import {Reveal} from './Reveal';

const PROBLEM_CARDS = [
  {
    index: '01',
    title: 'Scattered records',
    body: 'Invoices, deliveries, and payments may be tracked across separate tools instead of one connected record.',
    icon: Layers,
  },
  {
    index: '02',
    title: 'Missed unpaid orders',
    body: 'When follow-ups are handled manually, unpaid orders can be overlooked between checks.',
    icon: Clock,
  },
  {
    index: '03',
    title: 'Overlooked disputes',
    body: 'Disputed orders can go missed when delivery and payment records are not reviewed together.',
    icon: AlertCircle,
  },
] as const;

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="border-b border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-emerald-700">Problem</p>
            <h2
              id="problem-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            >
              Why manual follow-ups break down
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {PROJECT_DETAILS.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROBLEM_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const delayClass = idx === 1 ? 'delay-75' : idx === 2 ? 'delay-150' : '';
            return (
              <Reveal key={card.index} delayClass={delayClass} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-canvas p-7 transition-colors duration-200 hover:border-emerald-500/50">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                      {card.index}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-emerald-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-7 font-display text-xl font-bold tracking-tight text-navy-900">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {card.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
