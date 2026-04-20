export default function Header() {
  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shadow-sm">
            <span className="font-display font-bold text-white text-base">R</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-stone-900 text-base tracking-tight">RecoAI</span>
            <span className="font-mono text-stone-400 text-[10px]">Purchase Intelligence</span>
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-stone-900 text-stone-100 rounded-full px-3 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
            <span className="font-mono text-[11px]">POST /recommend</span>
          </div>
          <span className="font-mono text-[11px] text-stone-400 bg-stone-100 rounded-full px-3 py-1.5">v1.0</span>
        </div>

      </div>
    </header>
  )
}
