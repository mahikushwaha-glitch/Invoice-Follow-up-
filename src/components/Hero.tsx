import {ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, CreditCard, FileText, Truck} from 'lucide-react';
import {AUTOMATION_URL, PROJECT_DETAILS, sanitizeExternalUrl} from '../../config';

const HERO_STAGES = [
  {label: 'Invoice', icon: FileText, step: '01'},
  {label: 'Delivery check', icon: Truck, step: '02'},
  {label: 'Payment check', icon: CreditCard, step: '03'},
  {label: 'Follow-up', icon: CheckCircle2, step: '04'},
] as const;

export function Hero() {
  const automationHref = sanitizeExternalUrl(AUTOMATION_URL);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-navy-900 text-white"
    >
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-emerald-400/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium tracking-wide text-emerald-300 tabular-nums">
                <span className="text-emerald-200/80">Team ID</span>
                <span className="text-emerald-100">{PROJECT_DETAILS.teamId}</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-medium tracking-wide text-slate-200 tabular-nums">
                <span className="text-slate-400">Problem ID</span>
                <span className="text-white">{PROJECT_DETAILS.problemId}</span>
              </span>
            </div>

            <p className="mt-6 text-sm font-semibold tracking-wide text-emerald-400">
              {PROJECT_DETAILS.team}
            </p>

            <h1
              id="hero-title"
              className="mt-3 max-w-2xl font-display text-[clamp(2.15rem,4.4vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-white"
            >
              {PROJECT_DETAILS.problemStatement}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROJECT_DETAILS.description}
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#demo"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-navy-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-400"
              >
                Watch Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {automationHref ? (
                <a
                  href={automationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/40 hover:bg-white/10"
                >
                  Try the Automation
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href="#links"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/40 hover:bg-white/10"
                >
                  Try the Automation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="rounded-2xl border border-white/12 bg-navy-800/80 p-6 sm:p-8 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-sm font-semibold text-white">Workflow Overview</span>
                <span className="font-mono text-xs text-emerald-300">n8n outline</span>
              </div>

              <ol className="mt-6 flex flex-col gap-0" aria-label="Workflow stages summary">
                {HERO_STAGES.map((stage, index) => {
                  const Icon = stage.icon;
                  const isLast = index === HERO_STAGES.length - 1;
                  return (
                    <li key={stage.step} className="relative flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                            isLast
                              ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                              : 'border-white/12 bg-navy-900 text-slate-200'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        {!isLast && (
                          <div
                            aria-hidden="true"
                            className="flex h-7 items-center justify-center text-emerald-400/60"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </div>
                        )}
                      </div>

                      <div className="flex min-h-11 flex-1 items-center justify-between border-b border-white/5 pb-3 pt-0.5 last:border-b-0">
                        <span className="text-base font-semibold text-white">{stage.label}</span>
                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                          {stage.step}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-300">
                <span>Four connected stages</span>
                <a
                  href="#solution"
                  className="font-semibold text-emerald-400 transition-colors duration-150 hover:text-emerald-300"
                >
                  View outline
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
