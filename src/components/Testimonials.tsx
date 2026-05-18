const MESSAGES = [
  {
    avatar: 'AK', name: 'aisha.kamara', time: '9:14 AM',
    color: '#6E56CF',
    text: 'just deleted our entire API layer. fluxbase reactive queries do everything we needed lmao',
    reactions: [{ emoji: '🔥', count: 12 }, { emoji: '💣', count: 8 }],
  },
  {
    avatar: 'MC', name: 'mchen.dev', time: '11:02 AM',
    color: '#8B5CF6',
    text: 'shipped real-time collab in a single afternoon. no websocket code. zero.',
    reactions: [{ emoji: '🚀', count: 24 }, { emoji: '👀', count: 6 }],
  },
  {
    avatar: 'PN', name: 'priya_builds', time: '2:37 PM',
    color: '#F59E0B',
    text: 'deleted 800 lines of hand-written type defs. the schema builder generates everything. this is unreal',
    reactions: [{ emoji: '😭', count: 31 }, { emoji: '❤️', count: 14 }],
  },
  {
    avatar: 'JT', name: 'jakub.t', time: 'Yesterday',
    color: '#14B8A6',
    text: 'we went from "backend is blocking us" to "backend who" in like two days',
    reactions: [{ emoji: '💯', count: 19 }],
  },
  {
    avatar: 'RK', name: 'ramona.k', time: 'Yesterday',
    color: '#6E56CF',
    text: "the deploy time. i'm used to waiting 8 minutes. fluxbase is literally 2 seconds. i thought it broke.",
    reactions: [{ emoji: '⚡', count: 41 }, { emoji: '😭', count: 9 }],
  },
  {
    avatar: 'DW', name: 'dan_w', time: 'Mon',
    color: '#8B5CF6',
    text: 'type safety all the way from DB to frontend with zero glue code. finally.',
    reactions: [{ emoji: '🙏', count: 17 }, { emoji: '✨', count: 8 }],
  },
  {
    avatar: 'SL', name: 'sarah.lo', time: 'Mon',
    color: '#F59E0B',
    text: 'we were about to hire a backend eng. cancelled the search. fluxbase does what we needed',
    reactions: [{ emoji: '😅', count: 28 }, { emoji: '💰', count: 11 }],
  },
  {
    avatar: 'NB', name: 'n.barnes', time: 'Sun',
    color: '#14B8A6',
    text: "solo founder here. launched in 3 weeks because I didn't have to think about infra once.",
    reactions: [{ emoji: '🎉', count: 35 }, { emoji: '🚀', count: 22 }],
  },
]

function Message({ msg }: { msg: typeof MESSAGES[0] }) {
  return (
    <div
      className="rounded-2xl p-4 flex flex-col gap-3"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="flex items-center gap-2.5">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
          style={{ background: `${msg.color}20`, border: `1px solid ${msg.color}35`, color: msg.color, fontFamily: "'DM Sans', sans-serif" }}
        >
          {msg.avatar}
        </div>
        <span className="text-xs font-semibold" style={{ color: 'rgba(240,238,248,0.7)', fontFamily: "'DM Sans', sans-serif" }}>
          {msg.name}
        </span>
        <span className="text-xs ml-auto" style={{ color: 'rgba(153,148,184,0.3)', fontFamily: "'DM Sans', sans-serif" }}>
          {msg.time}
        </span>
      </div>

      <p className="text-sm leading-relaxed" style={{ color: 'rgba(153,148,184,0.8)', lineHeight: 1.65, fontFamily: "'DM Sans', sans-serif" }}>
        {msg.text}
      </p>

      <div className="flex items-center gap-1.5 flex-wrap">
        {msg.reactions.map(r => (
          <div
            key={r.emoji}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <span style={{ fontSize: 12 }}>{r.emoji}</span>
            <span className="text-xs" style={{ color: 'rgba(153,148,184,0.5)', fontFamily: 'Geist Mono, monospace' }}>{r.count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Testimonials() {
  const col1 = [MESSAGES[0], MESSAGES[3], MESSAGES[6]]
  const col2 = [MESSAGES[1], MESSAGES[4], MESSAGES[7]]
  const col3 = [MESSAGES[2], MESSAGES[5]]

  return (
    <section
      className="py-28 px-6 md:px-12 lg:px-24"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: '#6E56CF', letterSpacing: '0.1em', fontFamily: "'DM Sans', sans-serif" }}>
              From the community
            </p>
            <h2 style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.035em',
              color: '#F0EEF8',
              margin: 0,
            }}>
              Developers don't hold back.
            </h2>
          </div>
          <p className="text-sm" style={{ color: 'rgba(153,148,184,0.5)', maxWidth: 260, lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif" }}>
            Real messages from real developers. Lightly edited for length.
          </p>
        </div>

        {/* Masonry 3 cols, staggered heights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
          <div className="flex flex-col gap-3">
            {col1.map(m => <Message key={m.name} msg={m} />)}
          </div>
          <div className="flex flex-col gap-3 md:mt-8">
            {col2.map(m => <Message key={m.name} msg={m} />)}
          </div>
          <div className="flex flex-col gap-3">
            {col3.map(m => <Message key={m.name} msg={m} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
