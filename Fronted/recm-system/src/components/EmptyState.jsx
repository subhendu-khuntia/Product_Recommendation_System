export default function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-20 px-8 text-center animate-fade-up">

      {/* Illustration */}
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 rounded-full bg-orange-100 animate-pulse-slow" />
        <div className="absolute inset-3 rounded-full bg-orange-50 border border-orange-200" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 28 28" fill="none" className="text-orange-400">
            <path d="M4 7h20M4 14h14M4 21h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="21" cy="20" r="5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M24 23l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

      <h3 className="font-display font-bold text-stone-900 text-xl mb-2">No recommendations yet</h3>
      <p className="text-stone-400 text-sm leading-relaxed max-w-xs mb-10">
        Fill in a customer profile with purchase history, then hit{' '}
        <em className="text-orange-500 not-italic font-medium">Get Recommendations</em>{' '}
        to see AI-powered product suggestions.
      </p>

      {/* Flow steps */}
      <div className="flex items-center gap-3 flex-wrap justify-center">
        {[
          { n: '1', label: 'Enter name' },
          { n: '2', label: 'Add purchases' },
          { n: '3', label: 'Get results' },
        ].map((step, i) => (
          <div key={step.n} className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-stone-100 rounded-2xl px-3 py-2">
              <span className="w-5 h-5 rounded-full bg-orange-500 text-white font-display font-bold text-[11px] flex items-center justify-center shrink-0">
                {step.n}
              </span>
              <span className="text-stone-600 text-xs font-medium whitespace-nowrap">{step.label}</span>
            </div>
            {i < 2 && <span className="text-stone-300 text-sm">→</span>}
          </div>
        ))}
      </div>
    </div>
  )
}
