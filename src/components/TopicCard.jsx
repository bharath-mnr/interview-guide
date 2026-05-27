import { useState } from 'react'

const tagColors = {
  violet: { bg: 'rgba(155,111,255,0.12)', color: '#9B6FFF', border: 'rgba(155,111,255,0.25)' },
  sky:    { bg: 'rgba(0,194,255,0.12)',   color: '#00C2FF', border: 'rgba(0,194,255,0.25)' },
  coral:  { bg: 'rgba(255,107,107,0.12)', color: '#FF6B6B', border: 'rgba(255,107,107,0.25)' },
  acid:   { bg: 'rgba(200,255,0,0.10)',   color: '#C8FF00', border: 'rgba(200,255,0,0.25)' },
}

export default function TopicCard({ topic }) {
  const [open, setOpen] = useState(false)
  const c = tagColors[topic.tagColor] || tagColors.sky

  return (
    <div className="card-glass rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/10">
      {/* Header */}
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-left px-6 py-5 flex items-center gap-4 group"
      >
        <span className="topic-badge shrink-0">{topic.id}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="font-display font-bold text-base text-white group-hover:text-acid transition-colors">
              {topic.title}
            </h3>
            <span
              className="tag-pill text-xs"
              style={{ background: c.bg, color: c.color, border: `1px solid ${c.border}` }}
            >
              {topic.tag}
            </span>
          </div>
        </div>
        <span className={`text-white/30 text-lg transition-transform duration-300 shrink-0 ${open ? 'rotate-180' : ''}`}>
          ↓
        </span>
      </button>

      {/* Expandable content */}
      {open && (
        <div className="px-6 pb-6 space-y-4 border-t border-white/5 pt-4">
          {topic.content && (
            <p className="text-white/60 text-sm leading-relaxed">{topic.content}</p>
          )}

          {topic.code && (
            <div className="code-block text-xs leading-relaxed">
              <SyntaxHighlight code={topic.code} />
            </div>
          )}

          {topic.table && (
            <div className="overflow-x-auto rounded-xl border border-white/5">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-white/[0.03]">
                    {topic.table.headers.map(h => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-xs font-mono font-medium text-white/40 uppercase tracking-widest whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {topic.table.rows.map((row, i) => (
                    <tr key={i} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                      {row.map((cell, j) => (
                        <td key={j} className="px-4 py-3 text-white/70 text-xs font-mono align-top">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {topic.note && (
            <div
              className="flex gap-3 px-4 py-3 rounded-xl text-xs font-mono leading-relaxed"
              style={{ background: `${c.bg}`, border: `1px solid ${c.border}`, color: c.color }}
            >
              <span className="shrink-0">💡</span>
              <span>{topic.note}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function SyntaxHighlight({ code }) {
  // Simple token colorizer
  const lines = code.split('\n')
  return (
    <>
      {lines.map((line, i) => {
        const colored = line
          .replace(/(&lt;|<)/g, '&lt;')
          .replace(/(&gt;|>)/g, '&gt;')

        let cls = 'text-white/70'
        const trimmed = line.trimStart()

        if (trimmed.startsWith('//') || trimmed.startsWith('#')) cls = 'text-white/30 italic'
        else if (trimmed.startsWith('@')) cls = 'text-coral'
        else if (/^(class|interface|abstract|enum|public|private|protected|static|final|void|return|new|extends|implements|import|export|default|const|let|var|function|if|else|for|while|try|catch|throw|override)\b/.test(trimmed)) cls = 'text-violet'
        else if (trimmed.startsWith('GET') || trimmed.startsWith('POST') || trimmed.startsWith('PUT') || trimmed.startsWith('DELETE') || trimmed.startsWith('PATCH')) cls = 'text-acid'
        else if (/^[A-Z]/.test(trimmed) && trimmed.includes(':')) cls = 'text-sky/80'
        else if (trimmed.startsWith('├') || trimmed.startsWith('└') || trimmed.startsWith('│')) cls = 'text-white/40'

        return (
          <div key={i} className={cls}>
            {line || '\u00A0'}
          </div>
        )
      })}
    </>
  )
}
