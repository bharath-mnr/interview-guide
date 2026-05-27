import { useState, useMemo } from 'react'
import TopicCard from './TopicCard'

export default function GuideLayout({ title, subtitle, topics, accentColor, tagline, stats }) {
  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState('All')

  const tags = useMemo(() => {
    const all = topics.map(t => t.tag)
    return ['All', ...new Set(all)]
  }, [topics])

  const filtered = useMemo(() => {
    return topics.filter(t => {
      const matchTag = activeTag === 'All' || t.tag === activeTag
      const q = search.toLowerCase()
      const matchSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        (t.content || '').toLowerCase().includes(q) ||
        (t.code || '').toLowerCase().includes(q) ||
        t.tag.toLowerCase().includes(q)
      return matchTag && matchSearch
    })
  }, [topics, search, activeTag])

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Hero */}
      <div className="mb-10 animate-fade-up">
        <p className="section-label mb-3">{tagline}</p>
        <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight mb-3">
          {title}
          <span style={{ color: accentColor }}>.</span>
        </h1>
        <p className="text-white/40 font-mono text-sm">{subtitle}</p>

        {/* Stats row */}
        {stats && (
          <div className="flex flex-wrap gap-4 mt-6">
            {stats.map(s => (
              <div
                key={s.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono"
                style={{
                  background: `${accentColor}15`,
                  border: `1px solid ${accentColor}30`,
                  color: accentColor
                }}
              >
                <span className="font-bold">{s.value}</span>
                <span className="text-white/40">{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Search + Filter */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 font-mono text-sm">⌕</span>
          <input
            type="text"
            placeholder="Search topics..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-ink-800 border border-white/5 rounded-xl pl-10 pr-4 py-3 text-sm font-mono text-white placeholder-white/20 focus:outline-none focus:border-white/20 transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/60 text-xs"
            >
              ✕
            </button>
          )}
        </div>

        {/* Tag filters */}
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 ${
                activeTag === tag
                  ? 'text-ink-900 font-bold'
                  : 'bg-ink-800 text-white/40 hover:text-white/70 border border-white/5'
              }`}
              style={activeTag === tag ? { background: accentColor } : {}}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-white/20 text-xs font-mono mb-5">
        {filtered.length} topic{filtered.length !== 1 ? 's' : ''} {search || activeTag !== 'All' ? 'found' : 'total'}
      </p>

      {/* Topic Cards */}
      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((topic, i) => (
            <div key={topic.id} style={{ animationDelay: `${i * 0.04}s` }} className="animate-fade-up">
              <TopicCard topic={topic} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-white/20 font-mono text-sm">
          No topics match "{search}"
        </div>
      )}
    </div>
  )
}
