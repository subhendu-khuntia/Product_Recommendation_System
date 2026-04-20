const CAT_STYLES = {
  Electronics: { bg: 'bg-blue-50',   text: 'text-blue-700',   bar: 'bg-blue-500',   border: 'border-blue-200',   icon: '⚡', tag: 'bg-blue-100 text-blue-700' },
  Books:       { bg: 'bg-amber-50',  text: 'text-amber-700',  bar: 'bg-amber-500',  border: 'border-amber-200',  icon: '📖', tag: 'bg-amber-100 text-amber-700' },
  Sports:      { bg: 'bg-emerald-50',text: 'text-emerald-700',bar: 'bg-emerald-500',border: 'border-emerald-200',icon: '🏃', tag: 'bg-emerald-100 text-emerald-700' },
  Clothing:    { bg: 'bg-purple-50', text: 'text-purple-700', bar: 'bg-purple-500', border: 'border-purple-200', icon: '👕', tag: 'bg-purple-100 text-purple-700' },
  Home:        { bg: 'bg-orange-50', text: 'text-orange-700', bar: 'bg-orange-500', border: 'border-orange-200', icon: '🏠', tag: 'bg-orange-100 text-orange-700' },
  Beauty:      { bg: 'bg-pink-50',   text: 'text-pink-700',   bar: 'bg-pink-500',   border: 'border-pink-200',   icon: '✨', tag: 'bg-pink-100 text-pink-700' },
  Food:        { bg: 'bg-lime-50',   text: 'text-lime-700',   bar: 'bg-lime-500',   border: 'border-lime-200',   icon: '🌿', tag: 'bg-lime-100 text-lime-700' },
  Toys:        { bg: 'bg-yellow-50', text: 'text-yellow-700', bar: 'bg-yellow-500', border: 'border-yellow-200', icon: '🎲', tag: 'bg-yellow-100 text-yellow-700' },
  Grocery:     { bg: 'bg-teal-50',   text: 'text-teal-700',   bar: 'bg-teal-500',   border: 'border-teal-200',   icon: '🛒', tag: 'bg-teal-100 text-teal-700' },
}
const DEFAULT_STYLE = { bg: 'bg-stone-50', text: 'text-stone-700', bar: 'bg-stone-500', border: 'border-stone-200', icon: '🛍️', tag: 'bg-stone-100 text-stone-700' }

export default function RecommendationResults({ data }) {
  const { user, recommendations, total_purchases } = data
  const sorted = [...recommendations].sort((a, b) => b.score - a.score)
  const totalProducts = sorted.reduce((s, r) => s + r.recommended_products.length, 0)
  const initials = (user || 'U').slice(0, 2).toUpperCase()

  return (
    <div className="space-y-4 animate-fade-up">

      {/* Results header card */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-stone-400 bg-stone-100 px-2 py-1 rounded-lg">02</span>
            <div>
              <h2 className="font-display font-bold text-stone-900 text-lg leading-tight">
                Recommendations <span className="text-stone-400 font-normal">for {user}</span>
              </h2>
              <p className="text-stone-400 text-xs mt-0.5 font-mono">
                {sorted.length} categor{sorted.length === 1 ? 'y' : 'ies'} · {totalProducts} products
              </p>
            </div>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-orange-100 flex items-center justify-center">
            <span className="font-display font-bold text-orange-600 text-sm">{initials}</span>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Purchases', value: total_purchases || '—' },
            { label: 'Categories', value: sorted.length },
            { label: 'Suggested', value: totalProducts },
          ].map(s => (
            <div key={s.label} className="bg-stone-50 rounded-2xl p-3 text-center">
              <p className="font-display font-bold text-stone-900 text-xl">{s.value}</p>
              <p className="font-mono text-stone-400 text-[10px] uppercase tracking-wider mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Distribution bar */}
        <div className="mt-4 flex rounded-full overflow-hidden h-2 gap-0.5">
          {sorted.map((rec, i) => {
            const s = CAT_STYLES[rec.category] || DEFAULT_STYLE
            return (
              <div key={rec.category} className={`${s.bar} transition-all`}
                style={{ width: `${rec.score * 100}%`, opacity: 1 - i * 0.1 }}
                title={`${rec.category}: ${Math.round(rec.score * 100)}%`}
              />
            )
          })}
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {sorted.map(rec => {
            const s = CAT_STYLES[rec.category] || DEFAULT_STYLE
            return (
              <span key={rec.category} className={`flex items-center gap-1 text-[10px] font-mono ${s.text}`}>
                <span className={`inline-block w-2 h-2 rounded-full ${s.bar}`} />
                {rec.category} {Math.round(rec.score * 100)}%
              </span>
            )
          })}
        </div>
      </div>

      {/* Category cards */}
      {sorted.map((rec, idx) => {
        const s = CAT_STYLES[rec.category] || DEFAULT_STYLE
        const pct = Math.round(rec.score * 100)
        return (
          <div key={rec.category}
            className="bg-white rounded-3xl border border-stone-200 shadow-sm p-5 animate-fade-up"
            style={{ animationDelay: `${idx * 0.07}s` }}>

            {/* Category header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-2xl ${s.bg} flex items-center justify-center text-lg`}>
                  {s.icon}
                </div>
                <div>
                  <div className="font-display font-semibold text-stone-900 text-sm">{rec.category}</div>
                  <div className="font-mono text-[10px] text-stone-400">#{idx + 1} preference · {rec.purchase_count} purchase{rec.purchase_count !== 1 ? 's' : ''}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`font-display font-bold text-lg ${s.text}`}>{pct}%</div>
                <div className="font-mono text-[10px] text-stone-400">affinity</div>
              </div>
            </div>

            {/* Score bar */}
            <div className="h-1.5 bg-stone-100 rounded-full mb-4 overflow-hidden">
              <div className={`h-full ${s.bar} rounded-full transition-all duration-700`}
                style={{ width: `${pct}%` }} />
            </div>

            {/* Product chips */}
            <div className="flex flex-wrap gap-2">
              {rec.recommended_products.map((product, pi) => {
                const name = typeof product === 'string' ? product : product.name || product.product
                return (
                  <span key={pi}
                    className={`${s.tag} border ${s.border} rounded-xl px-3 py-1.5 text-xs font-medium transition-transform hover:scale-105`}>
                    {name}
                  </span>
                )
              })}
            </div>

          </div>
        )
      })}
    </div>
  )
}
