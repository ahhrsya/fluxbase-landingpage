const CODE = `import { mutation, query, defineSchema, defineTable } from 'fluxbase/server'
import { v } from 'fluxbase/values'

// Schema — auto-generates TypeScript types
export const schema = defineSchema({
  users: defineTable({
    name:      v.string(),
    email:     v.string(),
    createdAt: v.number(),
  }),
  posts: defineTable({
    title:    v.string(),
    body:     v.string(),
    authorId: v.id('users'),
    tags:     v.array(v.string()),
  }),
})

// Mutation — typed, no API layer needed
export const createPost = mutation({
  args: { title: v.string(), body: v.string(), authorId: v.id('users') },
  handler: async (ctx, args) => {
    return await ctx.db.insert('posts', { ...args, createdAt: Date.now() })
  },
})

// Reactive query — re-runs on every change
export const listPosts = query({
  handler: async (ctx) => ctx.db.query('posts').order('desc').collect(),
})`

type Span = { text: string; color: string }

function tokenize(line: string): Span[] {
  // comments
  if (line.trimStart().startsWith('//')) return [{ text: line, color: 'rgba(153,148,184,0.45)' }]
  // import lines
  if (line.trimStart().startsWith('import')) return [{ text: line, color: '#9994B8' }]
  // export keyword
  const tokens: Span[] = []
  // highlight strings
  const re = /('[\w./]*'|`[^`]*`)/g
  let last = 0, m: RegExpExecArray | null
  while ((m = re.exec(line)) !== null) {
    if (m.index > last) tokens.push({ text: line.slice(last, m.index), color: '#C9C4E8' })
    tokens.push({ text: m[0], color: '#F59E0B' })
    last = m.index + m[0].length
  }
  if (last < line.length) tokens.push({ text: line.slice(last), color: '#C9C4E8' })
  return tokens
}

export default function CodeSection() {
  const lines = CODE.split('\n')

  return (
    <section
      className="py-32 px-6"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-5xl mx-auto">
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-6"
          style={{ color: '#6E56CF', letterSpacing: '0.1em' }}
        >
          Developer Experience
        </p>

        <h2
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
            color: '#F0EEF8',
            marginBottom: '1rem',
            maxWidth: '560px',
          }}
        >
          Simple by design.{' '}
          <em style={{ color: 'rgba(153,148,184,0.5)', fontStyle: 'italic' }}>
            Powerful by default.
          </em>
        </h2>

        <p
          className="text-base mb-14"
          style={{ color: 'rgba(153,148,184,0.7)', maxWidth: '420px', lineHeight: 1.7 }}
        >
          Define your schema, write your functions. No API server,
          no type glue, no config files.
        </p>

        {/* Code block */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Title bar */}
          <div
            className="flex items-center gap-3 px-5 py-3"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }} />
            </div>
            <span
              className="text-xs"
              style={{ color: 'rgba(153,148,184,0.5)', fontFamily: "'Geist Mono', monospace" }}
            >
              convex/schema.ts
            </span>
            <span
              className="ml-auto text-xs px-2 py-0.5 rounded"
              style={{
                fontFamily: "'Geist Mono', monospace",
                color: '#14B8A6',
                background: 'rgba(20,184,166,0.08)',
                border: '1px solid rgba(20,184,166,0.15)',
              }}
            >
              TypeScript
            </span>
          </div>

          {/* Code */}
          <div className="overflow-x-auto p-6">
            <pre style={{ fontFamily: "'Geist Mono', monospace", fontSize: '13px', lineHeight: 1.7, margin: 0 }}>
              {lines.map((line, i) => (
                <div key={i} className="flex">
                  <span
                    className="select-none w-8 shrink-0 text-right mr-5"
                    style={{ color: 'rgba(153,148,184,0.2)', fontSize: '11px', paddingTop: '1px' }}
                  >
                    {i + 1}
                  </span>
                  <span>
                    {tokenize(line).map((t, j) => (
                      <span key={j} style={{ color: t.color }}>{t.text}</span>
                    ))}
                  </span>
                </div>
              ))}
            </pre>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          {[
            { value: '< 2s', label: 'avg deploy time' },
            { value: '0', label: 'config files' },
            { value: '100%', label: 'type coverage' },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-5 text-center"
              style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 800,
                  fontSize: '1.75rem',
                  color: '#8B5CF6',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  marginBottom: '0.35rem',
                }}
              >
                {s.value}
              </div>
              <div className="text-xs" style={{ color: 'rgba(153,148,184,0.5)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
