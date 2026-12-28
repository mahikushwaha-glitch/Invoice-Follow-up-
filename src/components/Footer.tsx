import {PROJECT_DETAILS} from '../../config';

const FOOTER_LINKS = [
  {label: 'Problem', href: '#problem'},
  {label: 'Solution', href: '#solution'},
  {label: 'Demo', href: '#demo'},
  {label: 'Links', href: '#links'},
] as const;

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {PROJECT_DETAILS.team}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400 tabular-nums">
              <span>Team ID: {PROJECT_DETAILS.teamId}</span>
              <span aria-hidden="true">·</span>
              <span>Problem Statement ID: {PROJECT_DETAILS.problemId}</span>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
