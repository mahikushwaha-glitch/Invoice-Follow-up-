import {Fragment, useState} from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  FileText,
  Pencil,
  RotateCcw,
  Truck,
} from 'lucide-react';
import {DEFAULT_WORKFLOW_OUTLINE, type WorkflowStage} from '../../config';
import {Reveal} from './Reveal';

const STAGE_ICONS = [FileText, Truck, CreditCard, CheckCircle2] as const;

export function SolutionSection() {
  const [stages, setStages] = useState<WorkflowStage[]>(() =>
    DEFAULT_WORKFLOW_OUTLINE.map((stage) => ({...stage})),
  );
  const [isEditing, setIsEditing] = useState(false);

  const hasChanges = stages.some(
    (stage, idx) =>
      stage.title !== DEFAULT_WORKFLOW_OUTLINE[idx].title ||
      stage.summary !== DEFAULT_WORKFLOW_OUTLINE[idx].summary,
  );

  const updateStage = (id: string, field: 'title' | 'summary', value: string) => {
    setStages((prev) =>
      prev.map((stage) => (stage.id === id ? {...stage, [field]: value} : stage)),
    );
  };

  const resetOutline = () => {
    setStages(DEFAULT_WORKFLOW_OUTLINE.map((stage) => ({...stage})));
  };

  return (
    <section
      id="solution"
      aria-labelledby="solution-heading"
      className="border-b border-slate-200/80 bg-canvas py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-emerald-700">Solution</p>
              <h2
                id="solution-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
              >
                Invoice-to-follow-up workflow
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                An editable outline of our n8n workflow connecting invoice intake, delivery verification, payment checking, and follow-up.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {hasChanges && (
                <button
                  type="button"
                  onClick={resetOutline}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:text-navy-900"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Reset outline
                </button>
              )}
              <button
                type="button"
                aria-pressed={isEditing}
                onClick={() => setIsEditing((prev) => !prev)}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isEditing
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border border-slate-300 bg-white text-navy-900 hover:border-emerald-600 hover:text-emerald-700'
                }`}
              >
                {isEditing ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Done editing
                  </>
                ) : (
                  <>
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    Edit outline
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delayClass="delay-75">
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
            <span>Editable outline of our n8n workflow</span>
            <span aria-hidden="true">·</span>
            <span>Default steps can also be edited in config.ts</span>
          </div>

          <ol
            aria-label="Editable n8n workflow outline"
            className="mt-8 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-2"
          >
            {stages.map((stage, index) => {
              const Icon = STAGE_ICONS[index] ?? CheckCircle2;
              const isLast = index === stages.length - 1;
              return (
                <Fragment key={stage.id}>
                  <li
                    className={`flex h-full flex-col rounded-2xl border bg-white p-6 transition-colors duration-200 ${
                      isEditing
                        ? 'border-emerald-500/70'
                        : isLast
                          ? 'border-emerald-500/40'
                          : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          isLast
                            ? 'bg-emerald-600 text-white'
                            : 'bg-navy-900 text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                        {stage.step}
                      </span>
                    </div>

                    <p className="mt-5 text-xs font-medium text-emerald-700">
                      {stage.nodeType}
                    </p>

                    {isEditing ? (
                      <div className="mt-2 flex flex-1 flex-col gap-3">
                        <div>
                          <label
                            htmlFor={`stage-title-${stage.id}`}
                            className="sr-only"
                          >
                            Stage {stage.step} title
                          </label>
                          <input
                            id={`stage-title-${stage.id}`}
                            type="text"
                            value={stage.title}
                            onChange={(event) =>
                              updateStage(stage.id, 'title', event.target.value)
                            }
                            className="w-full rounded-lg border border-slate-300 bg-canvas px-3 py-2 font-display text-base font-bold text-navy-900 transition-colors focus:border-emerald-600 focus:outline-none"
                          />
                        </div>
                        <div className="flex-1">
                          <label
                            htmlFor={`stage-summary-${stage.id}`}
                            className="sr-only"
                          >
                            Stage {stage.step} description
                          </label>
                          <textarea
                            id={`stage-summary-${stage.id}`}
                            rows={4}
                            value={stage.summary}
                            onChange={(event) =>
                              updateStage(stage.id, 'summary', event.target.value)
                            }
                            className="w-full resize-none rounded-lg border border-slate-300 bg-canvas px-3 py-2 text-sm leading-relaxed text-slate-700 transition-colors focus:border-emerald-600 focus:outline-none"
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-navy-900">
                          {stage.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                          {stage.summary}
                        </p>
                      </>
                    )}
                  </li>

                  {!isLast && (
                    <li
                      aria-hidden="true"
                      className="flex items-center justify-center py-0.5 text-emerald-600 lg:px-1"
                    >
                      <ArrowDown className="h-5 w-5 lg:hidden" />
                      <ArrowRight className="hidden h-5 w-5 lg:block" />
                    </li>
                  )}
                </Fragment>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
