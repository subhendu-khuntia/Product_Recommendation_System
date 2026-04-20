import { useState, useCallback } from 'react'
import Header from './components/Header'
import UserForm from './components/UserForm'
import RecommendationResults from './components/RecommendationResults'
import EmptyState from './components/EmptyState'

const SAMPLE_USER = {
  name: "Priya Sharma",
  age: 26,
  purchaseHistory: [
    { product: "Running Shoes",       category: "Sports"       },
    { product: "Yoga Mat",            category: "Sports"       },
    { product: "Python Cookbook",     category: "Books"        },
    { product: "Wireless Headphones", category: "Electronics"  },
    { product: "Trail Runners",       category: "Sports"       },
    { product: "Design Patterns",     category: "Books"        },
    { product: "Smart Watch",         category: "Electronics"  },
    { product: "Resistance Bands",    category: "Sports"       },
  ]
}

export default function App() {
  const [result, setResult]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)
  const [animKey, setAnimKey] = useState(0)

  const handleSubmit = useCallback(async (userData) => {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`)
      setResult(data)
      setAnimKey(k => k + 1)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleLoadSample = useCallback(() => SAMPLE_USER, [])

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

          
          <div className="lg:sticky lg:top-8">
            <UserForm
              onSubmit={handleSubmit}
              onLoadSample={handleLoadSample}
              loading={loading}
            />
          </div>

          
          <div className="min-h-125 flex flex-col">
            {error && (
              <div className="mb-4 flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl p-4 animate-fade-up">
                <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-red-600 font-display font-bold text-sm">!</span>
                </div>
                <div>
                  <p className="font-display font-semibold text-red-800 text-sm">Request Failed</p>
                  <p className="text-red-600 text-sm mt-0.5 font-mono">{error}</p>
                </div>
              </div>
            )}
            {loading  && <LoadingState />}
            {!loading && !error && result  && <RecommendationResults key={animKey} data={result} />}
            {!loading && !error && !result && <EmptyState />}
          </div>

        </div>
      </main>

     
    </div>
  )
}

function LoadingState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20">
      <div className="w-10 h-10 rounded-full border-2 border-orange-200 border-t-orange-500 animate-spin-slow" />
      <div className="font-mono text-sm text-stone-400 flex items-center gap-1">
        <span>Analysing purchase patterns</span>
        <span className="inline-flex gap-0.5">
          {[0,1,2].map(i => (
            <span key={i} className="animate-bounce text-orange-400" style={{ animationDelay: `${i*0.15}s` }}>.</span>
          ))}
        </span>
      </div>
    </div>
  )
}
