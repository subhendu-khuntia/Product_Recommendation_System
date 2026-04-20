import { useState, useCallback, useRef, useEffect } from 'react'

const CATEGORIES = ['Electronics', 'Books', 'Sports', 'Clothing', 'Home', 'Beauty', 'Food', 'Toys', 'Grocery']

const SUGGESTIONS = {
  Electronics: ['Wireless Headphones', 'Smart Watch', 'Laptop Stand', 'USB Hub', 'Webcam', 'Mechanical Keyboard', '4K Monitor'],
  Books:       ['Python Cookbook', 'Atomic Habits', 'Clean Code', 'Deep Work', 'The Pragmatic Programmer'],
  Sports:      ['Running Shoes', 'Yoga Mat', 'Resistance Bands', 'Foam Roller', 'Water Bottle', 'Trail Runners'],
  Clothing:    ['Linen Shirt', 'Denim Jacket', 'Running Shorts', 'Wool Sweater', 'Canvas Sneakers'],
  Home:        ['Coffee Maker', 'Air Purifier', 'Desk Lamp', 'Plant Pot', 'Cable Organizer'],
  Beauty:      ['Face Serum', 'Sunscreen SPF50', 'Hair Oil', 'Moisturiser'],
  Food:        ['Protein Powder', 'Matcha Powder', 'Olive Oil', 'Dark Chocolate', 'Granola'],
  Toys:        ['LEGO Set', 'Board Game', 'Puzzle 1000pc', 'RC Car'],
  Grocery:     ['Organic Rice', 'Olive Oil', 'Almond Butter', 'Dark Chocolate'],
}

const SAMPLE = {
  name: "Priya Sharma",
  age: 26,
  purchaseHistory: [
    { product: "Running Shoes",       category: "Sports"      },
    { product: "Yoga Mat",            category: "Sports"      },
    { product: "Python Cookbook",     category: "Books"       },
    { product: "Wireless Headphones", category: "Electronics" },
    { product: "Design Patterns",     category: "Books"       },
    { product: "Smart Watch",         category: "Electronics" },
  ]
}

export default function UserForm({ onSubmit, loading }) {
  const [name, setName]         = useState('')
  const [age, setAge]           = useState('')
  const [purchases, setPurchases] = useState([{ product: '', category: 'Electronics' }])
  const [showJson, setShowJson] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const addRow    = useCallback(() => setPurchases(p => [...p, { product: '', category: 'Electronics' }]), [])
  const removeRow = useCallback(i  => setPurchases(p => p.filter((_, idx) => idx !== i)), [])
  const updateRow = useCallback((i, field, val) =>
    setPurchases(p => p.map((r, idx) => idx === i ? { ...r, [field]: val } : r)), [])

  const loadSample = () => {
    setName(SAMPLE.name)
    setAge(SAMPLE.age)
    setPurchases(SAMPLE.purchaseHistory)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const valid = purchases.filter(p => p.product.trim())
    if (!name.trim() || valid.length === 0) return
    onSubmit({ name: name.trim(), age: age ? parseInt(age) : undefined, purchaseHistory: valid })
  }

  const payload = { name: name || 'User', age: age || undefined, purchaseHistory: purchases.filter(p => p.product) }
  const validCount = purchases.filter(p => p.product.trim()).length

  return (
    <>
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">

        {/* Card header */}
        <div className="px-6 pt-6 pb-4 border-b border-stone-100 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-stone-400 bg-stone-100 px-2 py-1 rounded-lg">01</span>
            <div>
              <h2 className="font-display font-bold text-stone-900 text-lg leading-tight">User Profile</h2>
              <p className="text-stone-400 text-xs mt-0.5">Build purchase history to get recommendations</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={() => setShowModal(true)} type="button"
              className="flex items-center gap-1.5 text-xs font-mono text-stone-500 bg-stone-100 hover:bg-stone-200 rounded-xl px-3 py-2 transition-colors">
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="3" width="9" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M4 3V2.5A1.5 1.5 0 015.5 1h3A1.5 1.5 0 0110 2.5V3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              Paste JSON
            </button>
            <button onClick={loadSample} type="button"
              className="text-xs font-mono text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-xl px-3 py-2 transition-colors">
              Load sample
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {/* Name + Age */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-stone-400 uppercase tracking-wider mb-1.5">Customer Name *</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                placeholder="e.g. Aryan" required
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-stone-400 uppercase tracking-wider mb-1.5">Age</label>
              <input type="number" value={age} onChange={e => setAge(e.target.value)}
                placeholder="22" min="1" max="120"
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" />
            </div>
          </div>

          {/* Purchase history */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[11px] font-mono text-stone-400 uppercase tracking-wider">Purchase History *</label>
              <span className="font-mono text-[11px] text-orange-500">{validCount} item{validCount !== 1 ? 's' : ''}</span>
            </div>

            <div className="space-y-2">
              {purchases.map((row, i) => (
                <div key={i} className="flex gap-2 items-center animate-fade-up">
                  <input
                    list={`sug-${i}`}
                    value={row.product}
                    onChange={e => updateRow(i, 'product', e.target.value)}
                    placeholder="Product name"
                    className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-900 placeholder-stone-300 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"
                  />
                  <datalist id={`sug-${i}`}>
                    {(SUGGESTIONS[row.category] || []).map(s => <option key={s} value={s} />)}
                  </datalist>
                  <select
                    value={row.category}
                    onChange={e => updateRow(i, 'category', e.target.value)}
                    className="bg-stone-50 border border-stone-200 rounded-xl px-2 py-2 text-sm text-stone-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all cursor-pointer"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {purchases.length > 1 && (
                    <button type="button" onClick={() => removeRow(i)}
                      className="w-8 h-8 shrink-0 flex items-center justify-center rounded-xl border border-stone-200 text-stone-400 hover:border-red-300 hover:text-red-500 transition-colors text-lg leading-none">
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button type="button" onClick={addRow}
              className="mt-2 w-full border border-dashed border-stone-300 rounded-xl py-2 text-sm text-stone-400 hover:border-orange-400 hover:text-orange-500 transition-colors font-mono">
              + Add purchase
            </button>
          </div>

          {/* JSON preview */}
          <div>
            <button type="button" onClick={() => setShowJson(s => !s)}
              className="flex items-center gap-1.5 text-xs font-mono text-stone-400 hover:text-stone-600 transition-colors">
              <span>{showJson ? '▼' : '▶'}</span> Preview payload
            </button>
            {showJson && (
              <pre className="mt-2 bg-stone-900 text-emerald-400 rounded-2xl p-4 text-[11px] font-mono leading-relaxed overflow-auto max-h-44">
                {JSON.stringify(payload, null, 2)}
              </pre>
            )}
          </div>

          {/* Submit */}
          <button type="submit"
            disabled={loading || !name.trim() || validCount === 0}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-display font-semibold rounded-xl py-3 text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md">
            {loading ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                Processing...
              </>
            ) : 'Get Recommendations →'}
          </button>
        </form>
      </div>

      {showModal && <PasteModal onApply={(p) => { if(p.name) setName(p.name); if(p.age) setAge(p.age); if(p.purchaseHistory) setPurchases(p.purchaseHistory); setShowModal(false) }} onClose={() => setShowModal(false)} />}
    </>
  )
}

function PasteModal({ onApply, onClose }) {
  const [text, setText]     = useState('')
  const [error, setError]   = useState('')
  const [parsed, setParsed] = useState(null)
  const ref = useRef(null)

  useEffect(() => { ref.current?.focus() }, [])
  useEffect(() => {
    const fn = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose])

  const validate = (raw) => {
    if (!raw.trim()) { setError(''); setParsed(null); return }
    try {
      const obj = JSON.parse(raw)
      if (!obj.purchaseHistory && !obj.name) { setError('JSON must have "name" or "purchaseHistory"'); setParsed(null); return }
      setError(''); setParsed(obj)
    } catch (e) {
      setError('Invalid JSON — ' + e.message.split('\n')[0]); setParsed(null)
    }
  }

  const handleChange = e => { setText(e.target.value); validate(e.target.value) }

  const handlePaste = async () => {
    try { const t = await navigator.clipboard.readText(); setText(t); validate(t) }
    catch { setError('Clipboard access denied — paste manually') }
  }

  const handleFormat = () => {
    try { const f = JSON.stringify(JSON.parse(text), null, 2); setText(f); validate(f) } catch {}
  }

  const isValid = parsed !== null && !error

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg animate-fade-up overflow-hidden">

        <div className="px-6 pt-6 pb-4 border-b border-stone-100 flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-stone-900">Paste JSON</h3>
            <p className="text-stone-400 text-xs mt-0.5">Auto-fill the form from a payload</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors text-xl">×</button>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-stone-50 rounded-xl px-3 py-2 font-mono text-[10px] text-stone-400">
            {'{ "name": string, "age": number, "purchaseHistory": [{ "product": string, "category": string }] }'}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {text && (
                <span className={`font-mono text-[11px] px-2 py-0.5 rounded-full ${isValid ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                  {isValid ? '✓ Valid' : '✗ Invalid'}
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <button onClick={handlePaste} type="button" className="text-xs font-mono text-stone-500 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded-lg transition-colors">Clipboard</button>
              {text && <button onClick={handleFormat} type="button" className="text-xs font-mono text-stone-500 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded-lg transition-colors">Format</button>}
              {text && <button onClick={() => { setText(''); setError(''); setParsed(null) }} type="button" className="text-xs font-mono text-red-500 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">Clear</button>}
            </div>
          </div>

          <textarea ref={ref} value={text} onChange={handleChange}
            placeholder={'{\n  "name": "Aryan",\n  "purchaseHistory": [\n    { "product": "iPhone 13", "category": "Electronics" }\n  ]\n}'}
            spellCheck={false}
            className={`w-full h-44 bg-stone-900 text-emerald-400 rounded-2xl p-4 font-mono text-[11px] leading-relaxed resize-none focus:outline-none focus:ring-2 transition-all ${error ? 'ring-2 ring-red-400' : isValid ? 'ring-2 ring-emerald-400' : 'ring-orange-300'}`}
          />

          {error && (
            <p className="text-red-500 text-xs font-mono flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-[10px] shrink-0">!</span>
              {error}
            </p>
          )}

          {isValid && parsed && (
            <div className="bg-stone-50 rounded-xl p-3 space-y-1">
              <p className="font-mono text-[10px] text-stone-400 uppercase tracking-wider mb-2">Preview</p>
              {parsed.name && <div className="flex gap-2 text-xs"><span className="font-mono text-stone-400">name</span><span className="text-stone-700">{parsed.name}</span></div>}
              {parsed.purchaseHistory && <div className="flex gap-2 text-xs"><span className="font-mono text-stone-400">items</span><span className="text-stone-700">{parsed.purchaseHistory.length} purchases</span></div>}
            </div>
          )}
        </div>

        <div className="px-6 pb-6 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-sm font-mono text-stone-500 hover:text-stone-700 transition-colors">Cancel</button>
          <button disabled={!isValid} onClick={() => onApply(parsed)}
            className="px-5 py-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-display font-semibold rounded-xl transition-colors">
            Apply to form →
          </button>
        </div>
      </div>
    </div>
  )
}
