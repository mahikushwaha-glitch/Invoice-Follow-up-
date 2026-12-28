import {ArrowUpRight, FolderGit2, Workflow} from 'lucide-react';
import {AUTOMATION_URL, GITHUB_URL, sanitizeExternalUrl} from '../../config';
import {Reveal} from './Reveal';

interface ProjectLinkCard {
  id: string;
  title: string;
  description: string;
  url: string | null;
  actionLabel: string;
  icon: typeof FolderGit2;
}

export function LinksSection() {
  const cards: ProjectLinkCard[] = [
    {
      id: 'github',
      title: 'GitHub Repository',
      description: 'Browse the project source code, configuration file, and workflow outline.',
      url: sanitizeExternalUrl(GITHUB_URL),
      actionLabel: 'Open repository',
      icon: FolderGit2,
    },
    {
      id: 'automation',
      title: 'Live Automation',
      description: 'Open the deployed n8n invoice-to-follow-up workflow in a new tab.',
      url: sanitizeExternalUrl(AUTOMATION_URL),
      actionLabel: 'Open automation',
      icon: Workflow,
    },
  ];

  return (
    <section
      id="links"
      aria-labelledby="links-heading"
      className="bg-canvas py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700">Links</p>
            <h2
              id="links-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            >
              Project links
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Open the project repository or launch the connected n8n workflow in a new tab.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.id} delayClass={idx === 1 ? 'delay-75' : ''} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 transition-colors duration-200 hover:border-emerald-500/50">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-emerald-400">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-navy-900">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    {card.url ? (
                      <a
                        href={card.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-600"
                      >
                        {card.actionLabel}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-lg border border-slate-200 bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-500 whitespace-nowrap shrink-0"
                      >
                        Coming soon
                      </button>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
