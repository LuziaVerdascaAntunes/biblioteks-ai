import React, { useState, useId } from 'react'

const CRITERIA = [
  {
    criterion: 'Workflow integration',
    tests: 'Does the tool connect to ILS environments Nordic libraries run?',
    why: 'A standalone tool with no integration path has no adoption path.',
  },
  {
    criterion: 'Ethics score',
    tests: 'Is training data documented? Is human oversight built in?',
    why: 'AI-generated metadata errors propagate silently without a review step.',
  },
  {
    criterion: 'Maturity',
    tests: 'Is the tool in production use at comparable institutions?',
    why: 'Maturity is the best proxy for whether workflow questions have already been solved.',
  },
  {
    criterion: 'Nordic / language fit',
    tests: 'Does the tool handle Swedish, Norwegian, Finnish, Danish adequately?',
    why: 'Language coverage gaps surface in production, not in demos.',
  },
  {
    criterion: 'Openness',
    tests: 'Open-weight or black-box? Is documentation available?',
    why: 'Explainability is a prerequisite for professional trust.',
  },
  {
    criterion: 'Cost model',
    tests: 'What does institutional access cost?',
    why: 'Relevant for smaller libraries without enterprise procurement budgets.',
  },
]

export default function ResearchRationalePanel() {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div className="mb-6">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex items-center gap-1.5 text-sm text-nordic-muted hover:text-nordic-dark transition-colors"
      >
        <span
          aria-hidden="true"
          className={`inline-block transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
        >
          ›
        </span>
        {open ? 'Hide' : 'Why these six criteria?'}
      </button>

      <div
        id={panelId}
        role="region"
        aria-label="About the evaluation rubric"
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          open ? 'max-h-[800px] opacity-100 mt-3' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-nordic-sand border border-nordic-teal/30 rounded-lg p-5">
          <h2 className="text-sm font-semibold text-nordic-dark mb-2 font-serif">
            About the evaluation rubric
          </h2>
          <p className="text-xs text-nordic-dark/80 leading-relaxed mb-4 max-w-2xl">
            AI tools deliver the most value in cataloguing when they are designed to work{' '}
            <em>within</em> professional workflows — handling high-volume, well-defined sub-tasks
            while routing ambiguous decisions back to a professional. The six criteria below reflect
            that: they test whether a tool fits into how Nordic cataloguers actually work, not just
            whether it is technically capable in isolation.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-nordic-teal/20">
                  <th className="text-left py-2 pr-4 font-semibold text-nordic-dark w-36">
                    Criterion
                  </th>
                  <th className="text-left py-2 pr-4 font-semibold text-nordic-dark">
                    What it tests
                  </th>
                  <th className="text-left py-2 font-semibold text-nordic-dark">
                    Why it matters for Nordic cataloguing
                  </th>
                </tr>
              </thead>
              <tbody>
                {CRITERIA.map((row, i) => (
                  <tr
                    key={row.criterion}
                    className={`border-b border-nordic-teal/10 align-top ${
                      i % 2 === 0 ? '' : 'bg-white/40'
                    }`}
                  >
                    <td className="py-2 pr-4 font-medium text-nordic-dark whitespace-nowrap">
                      {row.criterion}
                    </td>
                    <td className="py-2 pr-4 text-nordic-dark/75">{row.tests}</td>
                    <td className="py-2 text-nordic-dark/75">{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-nordic-muted">
            Based on a review of peer-reviewed literature on AI in library cataloguing and a survey
            of Nordic memory institution AI programmes (August 2026).
          </p>
        </div>
      </div>
    </div>
  )
}
