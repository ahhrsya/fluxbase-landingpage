import { useState, useEffect } from 'react'

interface TableField {
  name: string
  type: string
  pk?: boolean
  fk?: boolean
}

interface Table {
  name: string
  color: string
  fields: TableField[]
}

const TABLES: Table[] = [
  {
    name: 'users',
    color: '#6E56CF',
    fields: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'name', type: 'string' },
      { name: 'email', type: 'string' },
      { name: 'created_at', type: 'timestamp' },
    ],
  },
  {
    name: 'posts',
    color: '#8B5CF6',
    fields: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'title', type: 'string' },
      { name: 'author_id', type: 'users.id', fk: true },
      { name: 'published', type: 'boolean' },
    ],
  },
  {
    name: 'comments',
    color: '#14B8A6',
    fields: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'body', type: 'string' },
      { name: 'post_id', type: 'posts.id', fk: true },
      { name: 'user_id', type: 'users.id', fk: true },
    ],
  },
]

const TYPE_COLORS: Record<string, string> = {
  uuid: '#8B5CF6',
  string: '#F59E0B',
  timestamp: '#14B8A6',
  boolean: '#6E56CF',
}

function TableCard({ table, active, onClick }: {
  table: typeof TABLES[0]
  active: boolean
  onClick: () => void
}) {
  return (
    <div
      onClick={onClick}
      style={{
        borderRadius: 10,
        background: active ? 'rgba(110,86,207,0.07)' : 'rgba(255,255,255,0.02)',
        border: `1px solid ${active ? 'rgba(110,86,207,0.4)' : 'rgba(255,255,255,0.07)'}`,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.25s',
        boxShadow: active ? '0 0 0 1px rgba(110,86,207,0.15), 0 8px 32px rgba(110,86,207,0.12)' : 'none',
      }}
    >
      {/* Table header */}
      <div style={{
        padding: '8px 12px',
        borderBottom: `1px solid ${active ? 'rgba(110,86,207,0.2)' : 'rgba(255,255,255,0.05)'}`,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        background: active ? 'rgba(110,86,207,0.08)' : 'rgba(255,255,255,0.02)',
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: 2,
          background: table.color,
          boxShadow: active ? `0 0 8px ${table.color}80` : 'none',
          transition: 'box-shadow 0.25s',
        }} />
        <span style={{
          fontFamily: 'Geist Mono, monospace',
          fontSize: 11,
          fontWeight: 600,
          color: active ? '#F0EEF8' : 'rgba(240,238,248,0.5)',
          transition: 'color 0.25s',
        }}>{table.name}</span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4, alignItems: 'center' }}>
          <span style={{
            fontFamily: 'Geist Mono, monospace',
            fontSize: 9,
            color: 'rgba(153,148,184,0.3)',
          }}>{table.fields.length} fields</span>
        </div>
      </div>

      {/* Fields */}
      {table.fields.map(f => (
        <div key={f.name} style={{
          display: 'flex',
          alignItems: 'center',
          padding: '5px 12px',
          gap: 8,
          borderBottom: '1px solid rgba(255,255,255,0.03)',
        }}>
          {/* PK/FK indicator */}
          <div style={{ width: 12, display: 'flex', justifyContent: 'center' }}>
            {f.pk && <span style={{ fontSize: 8, color: '#F59E0B', opacity: 0.7 }}>PK</span>}
            {f.fk && <span style={{ fontSize: 8, color: '#6E56CF', opacity: 0.8 }}>FK</span>}
          </div>
          <span style={{
            fontFamily: 'Geist Mono, monospace',
            fontSize: 10,
            color: 'rgba(153,148,184,0.6)',
            flex: 1,
          }}>{f.name}</span>
          <span style={{
            fontFamily: 'Geist Mono, monospace',
            fontSize: 9,
            color: f.fk ? '#6E56CF' : (TYPE_COLORS[f.type] ?? 'rgba(153,148,184,0.4)'),
            padding: '1px 5px',
            borderRadius: 3,
            background: f.fk ? 'rgba(110,86,207,0.1)' : `${TYPE_COLORS[f.type] ?? '#9994B8'}12`,
          }}>{f.type}</span>
        </div>
      ))}
    </div>
  )
}

function RelationLine() {
  return (
    <svg
      viewBox="0 0 340 260"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
    >
      <defs>
        <marker id="dot" markerWidth="4" markerHeight="4" refX="2" refY="2">
          <circle cx="2" cy="2" r="1.5" fill="rgba(110,86,207,0.5)" />
        </marker>
      </defs>
      {/* users → posts */}
      <path d="M 165,70 C 220,70 220,90 220,100"
        stroke="rgba(110,86,207,0.3)" strokeWidth="1" fill="none"
        strokeDasharray="4 3" markerEnd="url(#dot)" />
      {/* posts → comments */}
      <path d="M 220,180 C 220,210 165,210 165,230"
        stroke="rgba(110,86,207,0.25)" strokeWidth="1" fill="none"
        strokeDasharray="4 3" markerEnd="url(#dot)" />
      {/* users → comments */}
      <path d="M 80,130 C 50,180 80,210 110,230"
        stroke="rgba(110,86,207,0.2)" strokeWidth="1" fill="none"
        strokeDasharray="4 3" markerEnd="url(#dot)" />
    </svg>
  )
}

export default function SchemaSection() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive(a => (a + 1) % TABLES.length), 2000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      className="py-28 px-6 md:px-12 lg:px-24"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        {/* Left — schema designer mockup */}
        <div className="order-2 md:order-1">
          {/* App window chrome */}
          <div style={{
            borderRadius: 14,
            background: 'rgba(7,5,15,0.95)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 32px 80px rgba(0,0,0,0.6), 0 2px 0 rgba(255,255,255,0.04) inset',
            overflow: 'hidden',
          }}>
            {/* Titlebar */}
            <div style={{
              padding: '10px 14px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(255,255,255,0.02)',
            }}>
              <div style={{ display: 'flex', gap: 5 }}>
                {['rgba(239,68,68,0.6)', 'rgba(251,191,36,0.6)', 'rgba(52,211,153,0.6)'].map((c, i) => (
                  <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
                ))}
              </div>
              <div style={{
                flex: 1,
                display: 'flex',
                gap: 6,
                justifyContent: 'center',
              }}>
                {['Schema', 'Migrations', 'Types'].map((tab, i) => (
                  <div key={tab} style={{
                    padding: '3px 10px',
                    borderRadius: 5,
                    background: i === 0 ? 'rgba(110,86,207,0.2)' : 'transparent',
                    border: i === 0 ? '1px solid rgba(110,86,207,0.3)' : '1px solid transparent',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 10,
                    fontWeight: i === 0 ? 600 : 400,
                    color: i === 0 ? 'rgba(240,238,248,0.85)' : 'rgba(153,148,184,0.35)',
                    cursor: 'pointer',
                  }}>{tab}</div>
                ))}
              </div>
              <div style={{
                padding: '3px 8px',
                borderRadius: 5,
                background: 'rgba(110,86,207,0.15)',
                border: '1px solid rgba(110,86,207,0.25)',
                fontFamily: 'Geist Mono, monospace',
                fontSize: 9,
                color: '#8B5CF6',
              }}>Deploy</div>
            </div>

            {/* Sidebar + canvas */}
            <div style={{ display: 'flex', minHeight: 320 }}>
              {/* Left sidebar */}
              <div style={{
                width: 130,
                borderRight: '1px solid rgba(255,255,255,0.05)',
                padding: '12px 8px',
                background: 'rgba(255,255,255,0.01)',
              }}>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 9,
                  fontWeight: 600,
                  color: 'rgba(153,148,184,0.35)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  paddingLeft: 6,
                  marginBottom: 8,
                }}>Tables</div>
                {TABLES.map((t, i) => (
                  <div
                    key={t.name}
                    onClick={() => setActive(i)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      padding: '5px 6px',
                      borderRadius: 5,
                      cursor: 'pointer',
                      background: active === i ? 'rgba(110,86,207,0.1)' : 'transparent',
                      marginBottom: 2,
                    }}
                  >
                    <div style={{ width: 6, height: 6, borderRadius: 1.5, background: t.color, opacity: active === i ? 1 : 0.4 }} />
                    <span style={{
                      fontFamily: 'Geist Mono, monospace',
                      fontSize: 10,
                      color: active === i ? 'rgba(240,238,248,0.8)' : 'rgba(153,148,184,0.4)',
                    }}>{t.name}</span>
                  </div>
                ))}
                <div style={{ height: 1, background: 'rgba(255,255,255,0.04)', margin: '10px 6px' }} />
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '5px 6px',
                  cursor: 'pointer',
                }}>
                  <span style={{ fontSize: 10, color: 'rgba(110,86,207,0.5)' }}>+</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: 'rgba(153,148,184,0.25)' }}>Add table</span>
                </div>
              </div>

              {/* Canvas — relation graph */}
              <div style={{ flex: 1, position: 'relative', padding: 16 }}>
                {/* Dot grid background */}
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: 'radial-gradient(circle, rgba(153,148,184,0.08) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }} />

                {/* Three table cards positioned */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                  {/* users — top left */}
                  <div style={{ position: 'absolute', top: 0, left: 0, width: 160 }}>
                    <TableCard table={TABLES[0]} active={active === 0} onClick={() => setActive(0)} />
                  </div>
                  {/* posts — top right */}
                  <div style={{ position: 'absolute', top: 0, left: 175, width: 160 }}>
                    <TableCard table={TABLES[1]} active={active === 1} onClick={() => setActive(1)} />
                  </div>
                  {/* comments — bottom center */}
                  <div style={{ position: 'absolute', top: 158, left: 88, width: 160 }}>
                    <TableCard table={TABLES[2]} active={active === 2} onClick={() => setActive(2)} />
                  </div>
                  {/* SVG relation lines behind cards */}
                  <div style={{ position: 'absolute', inset: 0, width: 340, height: 260 }}>
                    <RelationLine />
                  </div>
                </div>

                {/* Spacer to hold height */}
                <div style={{ height: 288 }} />
              </div>
            </div>

            {/* Bottom status bar */}
            <div style={{
              padding: '6px 14px',
              borderTop: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#14B8A6' }} />
                <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, color: 'rgba(153,148,184,0.35)' }}>
                  types synced
                </span>
              </div>
              <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, color: 'rgba(153,148,184,0.2)' }}>
                3 tables · 12 fields · 3 relations
              </span>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
                {['TS', 'REST', 'GQL'].map(l => (
                  <span key={l} style={{
                    fontFamily: 'Geist Mono, monospace',
                    fontSize: 8,
                    color: 'rgba(110,86,207,0.5)',
                    padding: '1px 4px',
                    borderRadius: 3,
                    border: '1px solid rgba(110,86,207,0.15)',
                  }}>{l}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right — text */}
        <div className="order-1 md:order-2">
          <p className="text-xs font-semibold uppercase tracking-widest mb-6"
            style={{ color: '#6E56CF', letterSpacing: '0.1em', fontFamily: "'DM Sans', sans-serif" }}>
            Schema Builder
          </p>
          <h2 style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
            color: '#F0EEF8',
            marginBottom: '1.25rem',
          }}>
            <strong>The diagram is the schema.</strong>{' '}
            <span style={{ color: 'rgba(153,148,184,0.55)', fontWeight: 600 }}>
              Types flow automatically.
            </span>
          </h2>
          <p className="text-base mb-12" style={{ color: 'rgba(153,148,184,0.7)', lineHeight: 1.8, maxWidth: 400 }}>
            Define your data model visually or in TypeScript. Drag nodes to connect tables, set field types, add constraints. Either way — full TypeScript types are generated instantly.
          </p>

          <div className="space-y-6">
            {[
              { title: 'Visual + code, always in sync', desc: "The graph and the TypeScript are the same source of truth. Change one, the other updates." },
              { title: 'Auto-generated types, end-to-end', desc: 'Every table, field, and relation generates a precise type. Frontend to backend, no gaps.' },
              { title: 'Relational by default', desc: 'Define foreign keys with v.id() and relations resolve automatically, fully typed.' },
            ].map(f => (
              <div key={f.title} className="flex gap-4">
                <div style={{ width: 2, minHeight: 44, background: 'rgba(110,86,207,0.45)', borderRadius: 99, flexShrink: 0, marginTop: 4 }} />
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#F0EEF8', fontFamily: "'DM Sans', sans-serif" }}>{f.title}</p>
                  <p className="text-sm" style={{ color: 'rgba(153,148,184,0.6)', lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
