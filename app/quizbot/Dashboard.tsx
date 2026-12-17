'use client'

import { useEffect, useMemo, useState } from 'react'

// ---- data shape (written by quizbot/scripts/analytics_export.py) ----------------------------------
type Video = {
  id: string; title: string; published: string; pack: string; format: 'short' | 'long' | 'rapid'
  variant: 'coldopen' | 'announce' | null; theme: string; duration: number; privacy: string
  views: number; likes: number; comments: number; avd: number | null; avp: number | null
  minutes: number | null; subs: number | null; tags?: string[]; tier?: string | null
  platforms?: Record<string, Record<string, number | string | undefined>>
}
type PlatformSummary = { handle?: string | null; followers?: number | null; posts?: number; views?: number; reach?: number; likes?: number; comments?: number; shares?: number; saves?: number }
type Audience = { countries?: Record<string, number | string>[]; ages?: Record<string, number | string>[]; traffic?: Record<string, number | string>[]; devices?: Record<string, number | string>[] }
type Ypp = { subscribers: number; subscribers_needed: number; watch_hours_365d: number; watch_hours_needed: number; shorts_views_90d: number; shorts_views_needed: number; analytics_live?: boolean; analytics_through?: string | null }
type Budget = { elevenlabs?: { tier?: string; used?: number; limit?: number; resets?: string | null; error?: string } }
type Day = { day: string; views: number; estimatedMinutesWatched: number; subscribersGained: number; subscribersLost: number }
type Episode = { slug: string; pack: string; title: string; theme: string; status: string; youtube_id: string | null; created_at: number }
type Comment = { video: string | null; title: string; author: string; text: string; likes: number; at: string; platform?: 'youtube' | 'instagram'; url?: string | null }
type ExpVariantRow = { n: number; avp: number | null; views: number | null; subs?: number | null; score?: number | null; metric?: string; rel?: number; packs?: Record<string, { n: number; score: number | null }> }
type Experiments = {
  config: { min_n: number; max_n: number; min_lead: number; experiments: { id: string; question: string; parallel?: boolean; after?: string[]; min_n?: number; max_n?: number; min_lead?: number; variants: Record<string, Record<string, unknown>> }[] }
  state: { decided: Record<string, string>; active: string | null; results?: Record<string, Record<string, ExpVariantRow>>; log: { when: string; experiment: string; winner: string; reason: string }[] }
}
const VARIANT_COLORS = ['#9085e9', '#d55181', '#199e70', '#c98500', '#3987e5', '#d95926']
type Data = {
  generated: string
  channel: { title: string; subscribers: number; views: number; videos: number; daily: Day[] }
  packs: Record<string, { display_name: string; noun: string }>
  videos: Video[]
  ledger: { episodes: Episode[]; used: Record<string, Record<string, number>> }
  comments?: Comment[]
  comments_note?: string | null
  formats?: Record<string, { n: number; median_views: number; avp: number | null; fitness: number; slot: string; mech: string; cue: string; twist: string; label: string }>
  experiments?: Experiments
  retention?: Record<string, [number, number][]>
  platform_summary?: Record<string, PlatformSummary>
  platform_daily?: { instagram?: { day: string; views: number; src?: string }[] }
  audience?: Audience
  ypp?: Ypp
  budget?: Budget
}

// Categorical palette (dark-surface steps; identity is also carried by labels, never color alone).
const PACK_COLORS: Record<string, string> = { pokemon: '#3987e5', birds: '#199e70', games: '#d95926', music: '#c98500' }
const INK = '#f0efec', INK2 = '#c3c2b7', INK3 = '#8a897f', GRID = '#2a2a2e'

const fmtInt = (n: number) => n.toLocaleString('en-US')
const fmtSecs = (s: number | null) => (s == null ? '—' : s >= 60 ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}` : `${Math.round(s)}s`)
const fmtPct = (p: number | null) => (p == null ? '—' : `${Math.round(p)}%`)
const mean = (xs: (number | null)[]) => { const v = xs.filter((x): x is number => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null }
const ago = (iso: string) => { const h = (Date.now() - new Date(iso).getTime()) / 3.6e6; return h < 1 ? 'just now' : h < 48 ? `${Math.round(h)} h ago` : `${Math.round(h / 24)} d ago` }

export default function Dashboard() {
  const [data, setData] = useState<Data | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [fmt, setFmt] = useState<'all' | 'short' | 'rapid' | 'long'>('all')
  const [sort, setSort] = useState<'published' | 'views' | 'avp'>('published')
  const [allVideos, setAllVideos] = useState(false)
  const [allComments, setAllComments] = useState(false)
  const [dailyMetric, setDailyMetric] = useState<'views' | 'subs'>('views')
  const [brief, setBrief] = useState<Brief | null>(null)
  const [briefErr, setBriefErr] = useState<string | null>(null)
  // Sections Ben does not read daily are folded to one line with a peek at their headline number; what he opened stays open.
  const [open, setOpen] = useState<Record<string, boolean>>({})
  useEffect(() => { try { setOpen(JSON.parse(localStorage.getItem('quizbot-open') ?? '{}')) } catch {} }, [])
  const toggle = (id: string, to?: boolean) => setOpen((o) => {
    const n = { ...o, [id]: to ?? !o[id] }
    try { localStorage.setItem('quizbot-open', JSON.stringify(n)) } catch {}
    return n
  })

  useEffect(() => {
    fetch('/api/quizbot', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${r.status}`))))
      .then(setData)
      .catch((e) => setErr(String(e)))
    // The brief must never fail silently: if it can't be loaded, the page says so where the panel would be.
    fetch(`/api/quizbot/brief?t=${Math.floor(Date.now() / 6e4)}`, { cache: 'no-store' })
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json() })
      .then((b) => { if (b && b.headline) setBrief(b); else setBriefErr('no brief has been published yet') })
      .catch((e) => setBriefErr(String(e.message ?? e)))
  }, [])

  const videos = useMemo(() => (data?.videos ?? []).filter((v) => v.privacy === 'public' && (fmt === 'all' || v.format === fmt)), [data, fmt])

  if (err) return <Shell><p className="text-sm" style={{ color: INK2 }}>No data yet ({err}). The nightly export hasn’t landed.</p></Shell>
  if (!data) return <Shell><p className="text-sm" style={{ color: INK2 }}>Loading…</p></Shell>

  const packs = Object.keys(data.packs)
  const stuck = data.ledger.episodes.filter((e) => e.status === 'rendered')
  const failed = data.ledger.episodes.filter((e) => e.status === 'failed')
  const kpi = (() => {
    const d = data.channel.daily, last = d.slice(-7), prior = d.slice(-14, -7)
    const cut = (days: number) => new Date(Date.now() - days * 864e5).toISOString()
    const sum = (xs: Day[], k: keyof Day) => xs.reduce((a, x) => a + Number(x[k]), 0)
    // YouTube Analytics lags the public counters by days; until it has daily rows, count lifetime views of
    // videos published in the window (what the public pages show), and say so on the tile
    const live = d.length > 0
    const views7 = live ? sum(last, 'views') : data.videos.filter((v) => v.privacy === 'public' && v.published >= cut(7)).reduce((a, v) => a + v.views, 0)
    const viewsPrior = sum(prior, 'views')
    const shorts = data.videos.filter((v) => v.format === 'short' && v.privacy === 'public')
    const avp7 = mean(shorts.filter((v) => v.published >= cut(7)).map((v) => v.avp))
    const avpPrior = mean(shorts.filter((v) => v.published < cut(7) && v.published >= cut(14)).map((v) => v.avp))
    return {
      live, views7, viewsDelta: live && prior.length && viewsPrior ? (100 * (views7 - viewsPrior)) / viewsPrior : null,
      subsDelta: last.length ? sum(last, 'subscribersGained') - sum(last, 'subscribersLost') : null,
      avp7, avpDelta: avp7 != null && avpPrior != null ? avp7 - avpPrior : null,
      videos7: data.videos.filter((v) => v.privacy === 'public' && v.published >= cut(7)).length,
    }
  })()
  const sorted = [...videos].sort((a, b) => sort === 'views' ? b.views - a.views : sort === 'avp' ? (b.avp ?? -1) - (a.avp ?? -1) : b.published.localeCompare(a.published))
  const publicCount = data.videos.filter((v) => v.privacy === 'public').length
  // pace over the last 28 reported days, for the monetisation ETAs
  const pace = (() => {
    const d = data.channel.daily.slice(-28)
    if (d.length < 7) return null
    return {
      days: d.length,
      subsPerDay: d.reduce((a, x) => a + x.subscribersGained - x.subscribersLost, 0) / d.length,
      viewsPerDay: d.reduce((a, x) => a + x.views, 0) / d.length,
    }
  })()
  // subscribers accumulate, so a linear ETA is honest for them
  const subsEta = (() => {
    if (!pace || !data.ypp || data.ypp.subscribers >= data.ypp.subscribers_needed) return null
    if (pace.subsPerDay <= 0) return `no net growth in the last ${pace.days} d`
    const days = (data.ypp.subscribers_needed - data.ypp.subscribers) / pace.subsPerDay
    if (days > 1095) return `years away at the last ${pace.days} d pace`
    return `~${new Date(Date.now() + days * 864e5).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} at the last ${pace.days} d pace`
  })()
  const ig7 = (() => {
    const d = data.platform_daily?.instagram ?? []
    if (d.length < 7) return { now: null as number | null, delta: null as number | null }
    const sum = (xs: { views: number }[]) => xs.reduce((a, x) => a + x.views, 0)
    const now = sum(d.slice(-7)), prior = sum(d.slice(-14, -7))
    return { now, delta: d.length >= 14 && prior ? (100 * (now - prior)) / prior : null }
  })()
  // one-line peeks for the folded sections
  const peeks = (() => {
    const ps = data.platform_summary ?? {}
    const k = (n?: number | null) => (n == null ? '—' : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}k` : fmtInt(n))
    const fits = Object.entries(data.formats ?? {}).map(([id, f]) => ({ id, f: f as { label?: string; fitness?: number | null; n?: number } }))
      .filter((x) => typeof x.f.fitness === 'number' && (x.f.n ?? 0) >= 2).sort((a, b) => (b.f.fitness as number) - (a.f.fitness as number)).slice(0, 3)
    const ex = data.experiments
    const decided = ex ? Object.keys(ex.state?.decided ?? {}).length : 0
    const total = ex ? (ex.config?.experiments ?? []).length : 0
    const talk = (data.comments ?? []).find((c) => c.text.length > 24 && !/^\s*\d\s*(\/|out of)/i.test(c.text))
    return {
      money: [data.ypp ? `YouTube ${fmtInt(data.ypp.subscribers)} / ${fmtInt(data.ypp.subscribers_needed)} subs` : null, ps.instagram?.followers != null ? `Instagram ${fmtInt(ps.instagram.followers)} / 500` : null].filter(Boolean).join('  ·  '),
      growth: [`Instagram ${k(ps.instagram?.views)}`, `YouTube ${k(ps.youtube?.views ?? data.channel.views)}`, `Facebook ${k(ps.facebook?.views)}`].join('  ·  ') + ' views',
      content: fits.length ? fits.map((x) => `${(x.f.label ?? x.id).replace(/\?$/, '')} ${(x.f.fitness as number).toFixed(1)}×`).join('  ·  ') : `${fmtInt(publicCount)} videos`,
      experiments: ex ? `${Math.max(0, total - decided)} running or queued  ·  ${decided} decided` : 'no data yet',
      decisions: 'format changes waiting for your yes or no',
      viewers: talk ? `“${talk.text.slice(0, 90)}${talk.text.length > 90 ? '…' : ''}”` : `${(data.comments ?? []).length} recent`,
      operations: (() => {
        const eps = data.ledger.episodes as { status: string; created_at?: number }[]
        const since = (h: number) => eps.filter((e) => (e.created_at ?? 0) * 1000 > Date.now() - h * 3.6e6)
        const f7 = since(168).filter((e) => e.status === 'failed').length, up = since(24).filter((e) => e.status === 'uploaded').length
        return `${f7 || stuck.length ? `✗ ${f7} failed this week  ·  ${stuck.length} stuck` : '✓ nothing failed this week'}  ·  ${up} posted in 24 h`
      })(),
    }
  })()
  const shownVideos = allVideos ? sorted.slice(0, 60) : data.videos.filter((v) => v.privacy === 'public').sort((a, b) => b.published.localeCompare(a.published)).slice(0, 6)

  return (
    <Shell>
      {/* ---- headline -------------------------------------------------------------------- */}
      <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h1 className="text-2xl font-semibold" style={{ color: INK }}>{data.channel.title}</h1>
        <p className="text-xs" style={{ color: INK3 }}>
          ↻ {ago(data.generated)}{data.ypp?.analytics_through ? <> · YouTube Analytics through {data.ypp.analytics_through.slice(5)}</> : null}
        </p>
        <details className="w-full text-xs" style={{ color: INK3 }}>
          <summary className="cursor-pointer select-none hover:underline">ⓘ where the numbers come from</summary>
          <p className="mt-1.5 max-w-3xl">
            {data.channel.daily.length
              ? <>View counts come from the public pages (live). % viewed, YouTube&rsquo;s daily views and audience come from YouTube Analytics, which runs 2–3 days behind. Instagram figures come from Meta and run through yesterday. Test verdicts count YouTube and Instagram views together.</>
              : <>YouTube Analytics has not released retention or daily data yet (it lags the public counters by days). View counts here come from the public pages.</>}
          </p>
        </details>
      </header>

      <nav className="sticky top-0 z-10 -mx-6 px-6 py-2 mb-8 flex gap-4 text-xs overflow-x-auto" style={{ background: 'rgba(26,26,25,0.92)', backdropFilter: 'blur(6px)', borderBottom: `1px solid ${GRID}` }}>
        {([['brief', '☀', 'Today'], ['chart', '📈', 'Views'], ['money', '💰', 'Payout'], ['growth', '🌍', 'Platforms'], ['content', '🎬', 'Videos'], ['experiments', '🧪', 'Tests'], ['decisions', '✋', 'Proposals'], ['viewers', '💬', 'Comments'], ['operations', '⚙', 'Pipeline']] as const).map(([id, icon, label]) => (
          <a key={id} href={`#${id}`} onClick={() => toggle(id, true)} className="whitespace-nowrap hover:underline" style={{ color: INK2 }}><span aria-hidden>{icon}</span> {label}</a>
        ))}
      </nav>

      {brief && <BriefPanel brief={brief} />}
      {!brief && briefErr && (
        <section id="brief" className="mb-8 rounded-xl border p-4 text-sm" style={{ borderColor: '#c9850055', color: '#c98500' }}>
          Today&rsquo;s brief couldn&rsquo;t be loaded ({briefErr}). Reload the page; if this stays, tell Claude.
        </section>
      )}

      <section className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Stat label="YT subs" value={fmtInt(data.channel.subscribers)} delta={kpi.subsDelta} deltaLabel="7 d" />
        <Stat label="IG followers" value={data.platform_summary?.instagram?.followers != null ? fmtInt(data.platform_summary.instagram.followers) : '—'} />
        <Stat label="IG views · 7 d" value={ig7.now == null ? '—' : fmtInt(ig7.now)} delta={ig7.delta} deltaLabel="vs prior 7 d" pct />
        <Stat label="YT views · 7 d" value={fmtInt(kpi.views7)} delta={kpi.viewsDelta} deltaLabel="vs prior 7 d" pct />
        <Stat label="% watched · 7 d" value={kpi.avp7 == null ? '—' : `${Math.round(kpi.avp7)}%`} delta={kpi.avpDelta} deltaLabel="vs prior 7 d" pts />
      </section>
      <div id="chart" className="scroll-mt-14 mt-6" />

      {/* ---- daily views / subscribers ----------------------------------------------------- */}
      <Card title={dailyMetric === 'views' ? 'Daily views' : 'Subscribers'}
        sub={dailyMetric === 'views'
          ? (data.platform_daily?.instagram?.length ? 'YouTube and Instagram, all formats. YouTube runs 2–3 days behind; Instagram is through yesterday.' : 'YouTube only, all formats. The Instagram line appears after the next nightly update.')
          : 'YouTube: cumulative net gain since YouTube Analytics began reporting'}
        right={<Seg value={dailyMetric} onChange={(v) => setDailyMetric(v as typeof dailyMetric)} options={[['views', 'Views'], ['subs', 'Subscribers']]} />}>
        <DailyChart days={data.channel.daily} metric={dailyMetric} ig={data.platform_daily?.instagram ?? []} />
      </Card>

      <Fold id="money" icon="💰" title="Payout progress" peek={peeks.money} open={!!open.money} onToggle={toggle}>
      {(data.ypp || data.platform_summary?.instagram?.followers != null) && (
        <Card title="Road to monetisation" sub="What each platform requires before it pays out.">
          {data.ypp && (
            <div className="mb-6">
              <p className="text-sm font-medium" style={{ color: INK }}>YouTube — Partner Program</p>
              <p className="text-xs mb-3" style={{ color: INK3 }}>1,000 subscribers plus either 4,000 long-form watch hours (365 d) or 10M Shorts views (90 d). Shorts watch time does not count toward the hours.</p>
              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <Bar label="Subscribers" value={data.ypp.subscribers} target={data.ypp.subscribers_needed} note={subsEta} />
                <Bar label="Long-form watch hours, 365 d" value={data.ypp.watch_hours_365d} target={data.ypp.watch_hours_needed} />
                <Bar label="Shorts views, 90 d" value={data.ypp.shorts_views_90d} target={data.ypp.shorts_views_needed}
                  note={pace && data.ypp.shorts_views_90d < data.ypp.shorts_views_needed
                    ? `rolling 90 d window — needs ${fmtInt(Math.round(data.ypp.shorts_views_needed / 90))}/d sustained; last ${pace.days} d: ${fmtInt(Math.round(pace.viewsPerDay))}/d (all formats)`
                    : null} />
              </div>
            </div>
          )}
          {data.platform_summary?.instagram?.followers != null && (
            <div>
              <p className="text-sm font-medium" style={{ color: INK }}>Instagram — Gifts &amp; Subscriptions</p>
              <p className="text-xs mb-3" style={{ color: INK3 }}>Reels Gifts open at 500 followers, Subscriptions at 10,000 — both need a professional account in an eligible country. Bonus programs are invite-only, so followers are the ladder.</p>
              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <Bar label="Followers → Gifts" value={data.platform_summary.instagram.followers} target={500} />
                <Bar label="Followers → Subscriptions" value={data.platform_summary.instagram.followers} target={10000} />
              </div>
            </div>
          )}
        </Card>
      )}

      </Fold>
      <Fold id="growth" icon="🌍" title="Platforms & audience" peek={peeks.growth} open={!!open.growth} onToggle={toggle}>
      {/* ---- platforms --------------------------------------------------------------------- */}
      <Card title="Platforms" sub="The same Shorts, cross-posted. YouTube is the source; Instagram and Facebook figures come from the Meta Graph API per post. TikTok joins when its posting API is approved.">
        {data.platform_summary ? (
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: INK3 }} className="text-left">
                <th className="py-2 font-medium">Platform</th><th className="font-medium">Account</th>
                <th className="font-medium text-right">Followers</th><th className="font-medium text-right">Posts</th>
                <th className="font-medium text-right">Views</th><th className="font-medium text-right">Views / post</th>
                <th className="font-medium text-right">Reach</th><th className="font-medium text-right">Likes</th><th className="font-medium text-right">Comments</th>
              </tr>
            </thead>
            <tbody>
              {(['youtube', 'instagram', 'facebook', 'tiktok'] as const).map((p) => {
                const s = data.platform_summary![p]
                return (
                  <tr key={p} className="border-t" style={{ borderColor: GRID, color: s ? INK : INK3 }}>
                    <td className="py-2 capitalize">{p}</td>
                    <td style={{ color: INK2 }}>{s?.handle ?? (p === 'tiktok' ? 'not connected yet' : '—')}</td>
                    <td className="text-right">{s?.followers != null ? fmtInt(s.followers) : '—'}</td>
                    <td className="text-right">{s?.posts != null ? fmtInt(s.posts) : '—'}</td>
                    <td className="text-right">{s?.views != null ? fmtInt(s.views) : '—'}</td>
                    <td className="text-right">{s?.views != null && s.posts ? fmtInt(Math.round(s.views / s.posts)) : '—'}</td>
                    <td className="text-right">{s?.reach != null ? fmtInt(s.reach) : '—'}</td>
                    <td className="text-right">{s?.likes != null ? fmtInt(s.likes) : '—'}</td>
                    <td className="text-right">{s?.comments != null ? fmtInt(s.comments) : '—'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        ) : <p className="text-sm" style={{ color: INK2 }}>No platform data in this export yet.</p>}
      </Card>

      {/* ---- audience ---------------------------------------------------------------------- */}
      {data.audience && (
        <Card title="Audience" sub="Where views come from (YouTube Analytics, since launch). Traffic source tells whether the Shorts feed is picking videos up.">
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <Ranked title="Traffic sources" rows={(data.audience.traffic ?? []).map((r) => [String(r.insightTrafficSourceType).toLowerCase().replace(/_/g, ' '), Number(r.views)])} />
            <Ranked title="Countries" rows={(data.audience.countries ?? []).map((r) => [String(r.country), Number(r.views)])} />
            <Ranked title="Age × gender (% of viewers)" rows={(data.audience.ages ?? []).map((r) => [`${String(r.ageGroup).replace('age', '')} ${String(r.gender).toLowerCase()}`, Number(r.viewerPercentage)])} pct />
          </div>
        </Card>
      )}

      </Fold>
      <Fold id="content" icon="🎬" title="Formats & videos" peek={peeks.content} open={!!open.content} onToggle={toggle}>
      {data.formats && Object.keys(data.formats).length > 0 && (
        <Card title="Formats" sub="Every kind of video the channel makes, last 21 days. Fitness is the format's median views over the median of its slot (single Shorts, rapid-fire, long-form); rapid-fire slots are dealt out in proportion to it, so a format earns or loses airtime on its own numbers. New formats start at 1.0.">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs" style={{ color: INK3 }}>
                  <th className="py-1 pr-4 font-normal">Format</th><th className="py-1 pr-4 font-normal">Game</th><th className="py-1 pr-4 font-normal">Cue</th><th className="py-1 pr-4 font-normal">Twist</th>
                  <th className="py-1 pr-4 font-normal text-right">Videos</th><th className="py-1 pr-4 font-normal text-right">Median views</th><th className="py-1 pr-4 font-normal text-right">% viewed</th><th className="py-1 font-normal text-right">Fitness</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(data.formats).sort((a, b) => a[1].slot.localeCompare(b[1].slot) || b[1].median_views - a[1].median_views).map(([id, f]) => (
                  <tr key={id} style={{ borderTop: `1px solid ${GRID}`, color: INK2 }}>
                    <td className="py-1.5 pr-4" style={{ color: INK }}>{f.label ?? id} <span className="text-xs" style={{ color: INK3 }}>· {f.slot}</span></td>
                    <td className="py-1.5 pr-4">{f.mech}</td><td className="py-1.5 pr-4">{f.cue}</td><td className="py-1.5 pr-4">{f.twist === 'none' ? '—' : f.twist}</td>
                    <td className="py-1.5 pr-4 text-right tabular-nums">{f.n}</td>
                    <td className="py-1.5 pr-4 text-right tabular-nums">{fmtInt(Math.round(f.median_views))}</td>
                    <td className="py-1.5 pr-4 text-right tabular-nums">{fmtPct(f.avp)}</td>
                    <td className="py-1.5 text-right tabular-nums" style={{ color: f.n < 3 ? INK3 : f.fitness >= 1.15 ? '#3fb27f' : f.fitness <= 0.85 ? '#d1603d' : INK2 }}>{f.n < 3 ? 'new' : `${f.fitness.toFixed(2)}×`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
      {data.retention && Object.keys(data.retention).length > 0 && (
        <Card title="Where viewers leave" sub="Audience retention from YouTube Analytics: share of viewers still watching at each point of the video. Shorts are averaged per pack; each long-form video is its own line. A cliff tells you which beat loses people; a flat line means they stay to the reveal.">
          <RetentionChart data={data} />
        </Card>
      )}
      {/* ---- packs --------------------------------------------------------------------- */}
      <Card title="Packs × formats" sub="Views per video and retention, so series can be compared on equal footing">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: INK3 }} className="text-left">
              <th className="py-2 font-medium">Pack</th><th className="font-medium">Format</th>
              <th className="font-medium text-right">Videos</th><th className="font-medium text-right">Views</th>
              <th className="font-medium text-right">Views / video</th><th className="font-medium text-right">Avg % viewed</th>
              <th className="font-medium text-right">Avg view time</th><th className="font-medium text-right">Likes / 1k</th>
            </tr>
          </thead>
          <tbody>
            {packs.flatMap((p) => (['short', 'rapid', 'long'] as const).map((f) => {
              const vs = data.videos.filter((v) => v.pack === p && v.format === f && v.privacy === 'public')
              if (!vs.length) return null
              const views = vs.reduce((a, v) => a + v.views, 0)
              return (
                <tr key={p + f} className="border-t" style={{ borderColor: GRID, color: INK }}>
                  <td className="py-2"><Swatch color={PACK_COLORS[p] ?? INK3} />{data.packs[p].display_name}</td>
                  <td style={{ color: INK2 }}>{f === 'short' ? 'Shorts' : f === 'rapid' ? 'Rapid-fire' : 'Long form'}</td>
                  <td className="text-right">{vs.length}</td>
                  <td className="text-right">{fmtInt(views)}</td>
                  <td className="text-right">{fmtInt(Math.round(views / vs.length))}</td>
                  <td className="text-right">{fmtPct(mean(vs.map((v) => v.avp)))}</td>
                  <td className="text-right">{fmtSecs(mean(vs.map((v) => v.avd)))}</td>
                  <td className="text-right">{views ? (1000 * vs.reduce((a, v) => a + v.likes, 0) / views).toFixed(1) : '—'}</td>
                </tr>
              )
            }))}
          </tbody>
        </table>
      </Card>

      {/* ---- videos ---------------------------------------------------------------------- */}
      <Card title="Videos" sub={allVideos ? 'Public videos; click a title to open it' : `The ${shownVideos.length} newest; click a title to open it`} right={
        <div className="flex flex-wrap gap-2 text-xs">
          {allVideos && <>
            <Seg value={fmt} onChange={(v) => setFmt(v as typeof fmt)} options={[['all', 'All'], ['short', 'Shorts'], ['rapid', 'Rapid'], ['long', 'Long']]} />
            <Seg value={sort} onChange={(v) => setSort(v as typeof sort)} options={[['published', 'Newest'], ['views', 'Views'], ['avp', '% viewed']]} />
          </>}
          <button onClick={() => setAllVideos(!allVideos)} className="rounded-md border px-2.5 py-1" style={{ borderColor: GRID, color: INK2 }}>
            {allVideos ? 'Show recent only' : `Show all ${fmtInt(publicCount)}`}
          </button>
        </div>}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: INK3 }} className="text-left">
              <th className="py-2 font-medium">Title</th><th className="font-medium">Pack</th><th className="font-medium">Test arms</th>
              <th className="font-medium text-right">Views</th><th className="font-medium text-right">% viewed</th>
              <th className="font-medium text-right">View time</th><th className="font-medium text-right">Likes</th>
              <th className="font-medium text-right">IG</th><th className="font-medium text-right">FB</th><th className="font-medium text-right">Age</th>
            </tr>
          </thead>
          <tbody>
            {shownVideos.map((v) => (
              <tr key={v.id} className="border-t" style={{ borderColor: GRID, color: INK }}>
                <td className="py-2 pr-3 max-w-[28rem] truncate">
                  <a href={`https://youtu.be/${v.id}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{v.title}</a>
                </td>
                <td><Swatch color={PACK_COLORS[v.pack] ?? INK3} /><span style={{ color: INK2 }}>{data.packs[v.pack]?.display_name ?? v.pack}</span></td>
                <td className="text-xs" style={{ color: INK2 }}>{v.format === 'long' ? 'long' : v.format === 'rapid' ? 'rapid-fire' : (v.tags?.length ? v.tags.map((t) => t.replace('exp:', '')).join(' · ') : v.variant === 'coldopen' ? 'open=cold' : v.variant === 'announce' ? 'open=announce' : '—')}{v.tier ? <span style={{ color: INK3 }}> · {v.tier}</span> : null}</td>
                <td className="text-right">{fmtInt(v.views)}</td>
                <td className="text-right">{fmtPct(v.avp)}</td>
                <td className="text-right">{fmtSecs(v.avd)}</td>
                <td className="text-right">{fmtInt(v.likes)}</td>
                <td className="text-right" style={{ color: INK2 }}>{num(v.platforms?.instagram?.views)}</td>
                <td className="text-right" style={{ color: INK2 }}>{num(v.platforms?.facebook?.blue_reels_play_count ?? v.platforms?.facebook?.total_video_views)}</td>
                <td className="text-right" style={{ color: INK3 }}>{ago(v.published)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      </Fold>
      <Fold id="experiments" icon="🧪" title="Tests" peek={peeks.experiments} open={!!open.experiments} onToggle={toggle}>
      {/* ---- experiments ------------------------------------------------------------------ */}
      <Card title="Shorts experiments" sub="Tests run one at a time (a parallel voice test alongside), variants alternating per Short. Judged nightly on average % viewed, stratified by pack — the verdict must hold in every pack. Winners become the baseline for everything after; each card below shows its own decision thresholds.">
        {data.experiments ? (<>
          {data.budget?.elevenlabs && (
            <p className="text-xs mb-4" style={{ color: INK3 }}>
              ElevenLabs credits ({data.budget.elevenlabs.tier ?? '?'} tier): {data.budget.elevenlabs.error ? data.budget.elevenlabs.error
                : `${fmtInt(data.budget.elevenlabs.used ?? 0)} / ${fmtInt(data.budget.elevenlabs.limit ?? 0)} used${data.budget.elevenlabs.resets ? `, resets ${data.budget.elevenlabs.resets}` : ''}`}
              {' '}— when they run out the Short finishes on OpenAI and is tagged <code>fallback</code>, so it never pollutes the test.
            </p>
          )}
          <div className="grid md:grid-cols-2 gap-6">
            {data.experiments.config.experiments.map((ex) => {
              const st = data.experiments!.state
              const cfg = data.experiments!.config
              const decided = st.decided[ex.id]
              const firstSequential = cfg.experiments.find((e) => !e.parallel && !st.decided[e.id])?.id
              const waiting = !!ex.after?.length && !ex.after.some((id) => st.decided[id])
              const active = !decided && !waiting && (ex.parallel || ex.id === firstSequential)
              const rows = st.results?.[ex.id] ?? {}
              const status = decided ? `decided: ${decided}` : active ? (ex.parallel ? 'running (parallel)' : 'running') : waiting ? 'queued: starts when one running test is decided' : 'queued'
              const minN = ex.min_n ?? cfg.min_n, maxN = ex.max_n ?? cfg.max_n, lead = ex.min_lead ?? cfg.min_lead
              return (
                <div key={ex.id} className="rounded-md border p-4" style={{ borderColor: GRID, opacity: decided || active ? 1 : 0.6 }}>
                  <div className="flex justify-between items-baseline mb-1">
                    <p className="font-medium" style={{ color: INK }}>{ex.question}</p>
                    <span className="text-xs ml-3 whitespace-nowrap" style={{ color: decided ? '#199e70' : active ? '#c98500' : INK3 }}>{status}</span>
                  </div>
                  <p className="text-xs" style={{ color: INK3 }}>decides at ≥{minN} per side with a ≥{Math.round(lead * 100)}% lead, or at {maxN} per side</p>
                  <table className="w-full text-xs mt-2">
                    <thead><tr style={{ color: INK3 }} className="text-left"><th className="font-medium">Variant</th><th className="font-medium text-right">n</th><th className="font-medium text-right">% viewed</th><th className="font-medium text-right">Views / video</th><th className="font-medium text-right">Subs / video</th></tr></thead>
                    <tbody>
                      {Object.keys(ex.variants).map((name, i) => {
                        const r = rows[name]
                        return (
                          <tr key={name} className="border-t" style={{ borderColor: GRID, color: INK }}>
                            <td className="py-1">
                              <Swatch color={VARIANT_COLORS[i % VARIANT_COLORS.length]} />{name}{decided === name ? ' ✓' : ''}
                              {r?.packs && Object.keys(r.packs).length > 0 && (
                                <span className="block text-[11px] ml-5" style={{ color: INK3 }}>
                                  {Object.entries(r.packs).map(([pk, v]) => `${data.packs[pk]?.noun ?? pk}: ${v.score != null ? `${Math.round(v.score)}%` : '—'} (${v.n})`).join(' · ')}
                                </span>
                              )}
                            </td>
                            <td className="text-right align-top">{r?.n ?? 0}</td>
                            <td className="text-right align-top">{r?.avp != null ? `${Math.round(r.avp)}%` : '—'}</td>
                            <td className="text-right align-top">{r?.views != null ? fmtInt(Math.round(r.views)) : '—'}</td>
                            <td className="text-right align-top">{r?.subs != null ? r.subs.toFixed(2) : '—'}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                  {decided && <p className="text-xs mt-2" style={{ color: INK3 }}>{st.log.find((l) => l.experiment === ex.id)?.reason}</p>}
                </div>
              )
            })}
          </div>
          <div className="mt-6">
            <p className="text-xs mb-2" style={{ color: INK3 }}>Decision log</p>
            {data.experiments.state.log.length ? (
              <ul className="text-sm space-y-1">
                {[...data.experiments.state.log].reverse().map((l, i) => (
                  <li key={i} style={{ color: INK }}><span style={{ color: INK3 }}>{l.when}</span> · {l.experiment} → <strong>{l.winner}</strong> <span style={{ color: INK2 }}>({l.reason})</span></li>
                ))}
              </ul>
            ) : <p className="text-sm" style={{ color: INK2 }}>Nothing decided yet.</p>}
          </div>
        </>) : <p className="text-sm" style={{ color: INK2 }}>No experiment data in this export yet.</p>}
      </Card>

      </Fold>
      <Fold id="decisions" icon="✋" title="Proposals" peek={peeks.decisions} open={!!open.decisions} onToggle={toggle}>
      <Decisions />

      </Fold>
      <Fold id="viewers" icon="💬" title="Comments" peek={peeks.viewers} open={!!open.viewers} onToggle={toggle}>
      {/* ---- comments --------------------------------------------------------------------- */}
      <Card title="Recent comments" sub={data.comments_note ?? 'Newest comments from YouTube and Instagram, updated nightly'} right={
        (data.comments?.length ?? 0) > 8 && (
          <button onClick={() => setAllComments(!allComments)} className="text-xs rounded-md border px-2.5 py-1" style={{ borderColor: GRID, color: INK2 }}>
            {allComments ? 'Show fewer' : `Show all ${Math.min(data.comments!.length, 60)}`}
          </button>
        )}>
        {data.comments?.length ? (
          <ul className="space-y-3 text-sm">
            {data.comments.slice(0, allComments ? 60 : 8).map((c, i) => (
              <li key={i} className="border-t pt-3" style={{ borderColor: GRID }}>
                <p style={{ color: INK }}>{c.text}</p>
                <p className="text-xs mt-1" style={{ color: INK3 }}>
                  <span style={{ color: c.platform === 'instagram' ? '#d55181' : '#3987e5' }}>{c.platform === 'instagram' ? 'Instagram' : 'YouTube'}</span>
                  {' · '}{c.author} · {c.likes} likes · <a href={c.platform === 'instagram' ? (c.url ?? '#') : `https://youtu.be/${c.video}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{c.title || 'reel'}</a> · {ago(c.at)}
                </p>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm" style={{ color: INK2 }}>No comments yet.</p>}
      </Card>

      </Fold>
      <Fold id="operations" icon="⚙" title="Pipeline" peek={peeks.operations} open={!!open.operations} onToggle={toggle}>
      {/* ---- pipeline -------------------------------------------------------------------- */}
      <Card title="Pipeline" sub="From the render ledger. 'Stuck' = rendered but not uploaded (retried on the next run).">
        <div className="grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <p style={{ color: INK3 }} className="mb-2">No-repeat ledger (items used)</p>
            {packs.map((p) => (
              <p key={p} style={{ color: INK }}><Swatch color={PACK_COLORS[p] ?? INK3} />{data.packs[p].display_name}: shorts {data.ledger.used[p]?.short ?? 0} · long {data.ledger.used[p]?.long ?? 0}</p>
            ))}
          </div>
          <div>
            <p style={{ color: INK3 }} className="mb-2">Stuck uploads</p>
            {stuck.length ? stuck.map((e) => <p key={e.slug} style={{ color: INK }}>{e.slug}</p>) : <p style={{ color: INK2 }}>none</p>}
          </div>
          <div>
            <p style={{ color: INK3 }} className="mb-2">Failed renders (last 400 episodes)</p>
            {failed.length ? failed.slice(0, 8).map((e) => <p key={e.slug} style={{ color: INK }}>{e.slug}</p>) : <p style={{ color: INK2 }}>none</p>}
          </div>
        </div>
      </Card>
      </Fold>
    </Shell>
  )
}

// ---- decisions (password-gated; see app/api/quizbot/decisions/route.ts) --------------------------
type Decision = { number: number; title: string; url: string; created: string; state: 'open' | 'closed'; merged: boolean; ref: string | null; body: string; images: string[] }

function Decisions() {
  const KEY = 'quizbot-admin'
  const [pw, setPw] = useState<string>('')
  const [input, setInput] = useState('')
  const [items, setItems] = useState<Decision[] | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [busy, setBusy] = useState<number | null>(null)
  const [imgs, setImgs] = useState<Record<string, string>>({})

  const call = async (body: Record<string, unknown>) => {
    const r = await fetch('/api/quizbot/decisions', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: pw || input, ...body }) })
    const j = await r.json().catch(() => ({}))
    if (!r.ok) throw new Error(j.error ?? `${r.status}`)
    return j
  }
  const load = async (candidate: string) => {
    setErr(null)
    try {
      const r = await fetch('/api/quizbot/decisions', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: candidate, action: 'list' }) })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(j.error ?? `${r.status}`)
      setPw(candidate); setItems(j.items)
      try { localStorage.setItem(KEY, candidate) } catch {}
    } catch (e) { setErr(String((e as Error).message)); setItems(null) }
  }
  useEffect(() => {
    let saved = ''
    try { saved = localStorage.getItem(KEY) ?? '' } catch {}
    if (saved) load(saved)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (!items) return
    items.filter((d) => d.state === 'open').forEach((d) => d.images.forEach(async (path) => {
      const k = `${d.ref}:${path}`
      if (imgs[k] || !d.ref) return
      try { const j = await call({ action: 'image', path, ref: d.ref }); setImgs((m) => ({ ...m, [k]: j.dataUrl })) } catch {}
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items])
  const decide = async (d: Decision, action: 'merge' | 'close') => {
    const note = window.prompt(action === 'merge' ? 'Approve — any note for the log? (optional)' : 'Decline — why? (goes on the PR so the supervisor learns)') ?? ''
    if (action === 'close' && !note) return
    setBusy(d.number)
    try { await call({ action, number: d.number, note }); await load(pw) } catch (e) { setErr(String((e as Error).message)) }
    setBusy(null)
  }

  if (!pw || !items) return (
    <Card title="Locked" sub="Metrics above are open; approving or declining proposals needs the admin password.">
      <form className="flex gap-2 items-center" onSubmit={(e) => { e.preventDefault(); load(input) }}>
        <input type="password" value={input} onChange={(e) => setInput(e.target.value)} placeholder="admin password" className="rounded border bg-transparent px-2 py-1 text-sm" style={{ borderColor: GRID, color: INK }} />
        <button type="submit" className="rounded border px-3 py-1 text-sm" style={{ borderColor: GRID, color: INK }}>Unlock</button>
        {err && <span className="text-xs" style={{ color: '#e5484d' }}>{err}</span>}
      </form>
    </Card>
  )
  const open = items.filter((d) => d.state === 'open'), done = items.filter((d) => d.state !== 'open')
  return (
    <Card title={`Pending: ${open.length}`} sub="Each proposal is a pull request on the private repo with before/after frames. Approve merges it (the change ships with the next render); Decline closes it with your reason." right={<button className="text-xs hover:underline" style={{ color: INK3 }} onClick={() => { setPw(''); setItems(null); try { localStorage.removeItem(KEY) } catch {} }}>lock</button>}>
      {err && <p className="text-xs mb-3" style={{ color: '#e5484d' }}>{err}</p>}
      {open.length ? open.map((d) => (
        <div key={d.number} className="rounded-md border p-4 mb-4" style={{ borderColor: GRID }}>
          <div className="flex flex-wrap justify-between items-baseline gap-2">
            <p className="font-medium" style={{ color: INK }}>{d.title} <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-xs ml-2 hover:underline" style={{ color: INK3 }}>#{d.number} · {ago(d.created)}</a></p>
            <div className="flex gap-2">
              <button disabled={busy === d.number} onClick={() => decide(d, 'merge')} className="rounded px-3 py-1 text-sm" style={{ background: '#199e70', color: '#0b0b0c' }}>Approve</button>
              <button disabled={busy === d.number} onClick={() => decide(d, 'close')} className="rounded border px-3 py-1 text-sm" style={{ borderColor: GRID, color: INK }}>Decline</button>
            </div>
          </div>
          <pre className="whitespace-pre-wrap text-sm mt-2 font-sans" style={{ color: INK2 }}>{d.body.slice(0, 1500)}</pre>
          {d.images.length > 0 && (
            <div className="grid md:grid-cols-2 gap-3 mt-3">
              {d.images.map((path) => (
                <figure key={path}>
                  <figcaption className="text-xs mb-1" style={{ color: INK3 }}>{path.split('/').pop()?.replace('.png', '')}</figcaption>
                  {imgs[`${d.ref}:${path}`]
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={imgs[`${d.ref}:${path}`]} alt={path} className="w-full rounded border" style={{ borderColor: GRID }} />
                    : <p className="text-xs" style={{ color: INK3 }}>loading frames…</p>}
                </figure>
              ))}
            </div>
          )}
        </div>
      )) : <p className="text-sm mb-4" style={{ color: INK2 }}>Nothing waiting on you.</p>}
      {done.length > 0 && (
        <div>
          <p className="text-xs mb-1" style={{ color: INK3 }}>Recently decided</p>
          <ul className="text-sm space-y-1">
            {done.map((d) => <li key={d.number} style={{ color: INK2 }}><span style={{ color: d.merged ? '#199e70' : INK3 }}>{d.merged ? 'approved' : 'declined'}</span> · <a href={d.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{d.title}</a> · {ago(d.created)}</li>)}
          </ul>
        </div>
      )}
    </Card>
  )
}

// ---- pieces ------------------------------------------------------------------------------------
type BriefDecision = { id: string; title: string; why: string; options: string[]; recommendation?: string; how?: string }
type BriefMetric = { label: string; value: string; delta?: string }
type BriefTest = { name: string; a: string; b: string; status: 'early' | 'leading' | 'tie' | 'decided' | string; note?: string }
type Brief = {
  date: string; written_at: string; headline: string
  metrics?: BriefMetric[]; tests?: BriefTest[]
  happened: string[]; decisions: BriefDecision[]; ideas: string[]; watch: string[]; changes?: string[]; viewers?: string[]
}

// The morning brief: written by the daily Claude task after the analytics job, so Ben reads one panel
// instead of asking "any new updates?". Built to be scanned: figures in a strip, tests in a table, and
// everything else as one-line bullets. Decisions are answered in chat.
function BriefPanel({ brief }: { brief: Brief }) {
  const hours = (Date.now() - new Date(brief.written_at).getTime()) / 3.6e6
  const stale = hours > 36
  const CYAN = '#57f1ff', AMBER = '#c98500'
  const tone: Record<string, string> = { decided: '#3fb27f', leading: CYAN, tie: INK3, early: INK3 }
  const mark: Record<string, [string, string]> = { decided: ['✓', 'decided'], leading: ['▲', 'leading'], tie: ['=', 'tie'], early: ['◔', 'too early'] }
  const Bullets = ({ icon, title, items }: { icon: string; title: string; items?: string[] }) => items && items.length ? (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: INK3 }}><span aria-hidden className="mr-1.5 text-sm tracking-normal">{icon}</span>{title}</p>
      <ul className="space-y-1.5">
        {items.map((t, i) => (
          <li key={i} className="text-sm leading-snug flex gap-2" style={{ color: INK2 }}>
            <span aria-hidden style={{ color: INK3 }}>•</span><span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  ) : null
  return (
    <section id="brief" className="mb-8 rounded-xl border p-5" style={{ borderColor: '#57f1ff55', background: 'rgba(87,241,255,0.04)' }}>
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: CYAN }}>Today · {brief.date}</p>
        <p className="text-[11px]" style={{ color: stale ? AMBER : INK3 }}>{stale ? `brief is ${Math.round(hours)} h old — the morning task may have failed` : `written ${ago(brief.written_at)}`}</p>
      </div>
      <h2 className="text-lg font-semibold mt-2" style={{ color: INK }}>{brief.headline}</h2>

      {brief.metrics && brief.metrics.length > 0 && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {brief.metrics.map((m) => (
            <div key={m.label} className="rounded-lg border px-3 py-2" style={{ borderColor: GRID }}>
              <p className="text-[10px] uppercase tracking-[0.15em]" style={{ color: INK3 }}>{m.label}</p>
              <p className="text-base font-semibold tabular-nums" style={{ color: INK }}>
                {m.value}{m.delta ? <span className="text-xs font-normal ml-1.5" style={{ color: /^\+(?!0\b)/.test(m.delta) ? '#4cc38a' : /^[-−](?!0\b)/.test(m.delta) ? '#e5484d' : INK3 }}>{/^\+(?!0\b)/.test(m.delta) ? '▲ ' : /^[-−](?!0\b)/.test(m.delta) ? '▼ ' : ''}{m.delta.replace(/^[+\-−]/, '')}</span> : null}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: brief.decisions.length ? AMBER : INK3 }}>
          {brief.decisions.length ? `⚑ Needs you (${brief.decisions.length})` : '✓ Nothing needs you today'}
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          {brief.decisions.map((d) => (
            <div key={d.id} className="rounded-lg border p-3" style={{ borderColor: '#c9850066' }}>
              <p className="text-sm font-semibold" style={{ color: INK }}>{d.title}</p>
              <p className="text-xs mt-1 leading-snug" style={{ color: INK2 }}>{d.why}</p>
              <ul className="mt-2 space-y-0.5">
                {d.options.map((o, i) => <li key={i} className="text-xs" style={{ color: o === d.recommendation ? CYAN : INK3 }}>{o === d.recommendation ? '▸ ' : '· '}{o}{o === d.recommendation ? ' — recommended' : ''}</li>)}
              </ul>
              {d.how && <p className="text-[11px] mt-2" style={{ color: INK3 }}>{d.how}</p>}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid md:grid-cols-2 gap-x-8 gap-y-5">
        <Bullets icon="📌" title="What happened" items={brief.happened} />
        <Bullets icon="💬" title="What viewers said" items={brief.viewers} />
        <Bullets icon="👀" title="Watching" items={brief.watch} />
        <Bullets icon="💡" title="Ideas" items={brief.ideas} />
        <Bullets icon="🔧" title="Changed since yesterday" items={brief.changes} />
      </div>

      {brief.tests && brief.tests.length > 0 && (
        <div className="mt-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: INK3 }}><span aria-hidden className="mr-1.5 text-sm tracking-normal">🧪</span>Tests</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {brief.tests.map((t) => (
                  <tr key={t.name} style={{ borderTop: `1px solid ${GRID}`, color: INK2 }}>
                    <td className="py-1.5 pr-4 whitespace-nowrap" style={{ color: INK }}>{t.name}</td>
                    <td className="py-1.5 pr-4 tabular-nums whitespace-nowrap">{t.a}</td>
                    <td className="py-1.5 pr-4 tabular-nums whitespace-nowrap">{t.b}</td>
                    <td className="py-1.5 pr-4 whitespace-nowrap text-xs" style={{ color: tone[t.status] ?? INK3 }}>{(mark[t.status] ?? ['·', t.status])[0]} {(mark[t.status] ?? ['·', t.status])[1]}</td>
                    <td className="py-1.5 text-xs" style={{ color: INK3 }}>{t.note ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] mt-1.5" style={{ color: INK3 }}>Each side shows its score and, in brackets, how many videos. ◔ too early · = tie · ▲ leading · ✓ decided</p>
        </div>
      )}
    </section>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen text-white tabular-nums"><div className="max-w-6xl mx-auto px-6 py-12">{children}</div></main>
}

function Stat({ label, value, delta, deltaLabel, pct, pts }: { label: string; value: string; delta?: number | null; deltaLabel?: string; pct?: boolean; pts?: boolean }) {
  const up = delta != null && delta > 0, down = delta != null && delta < 0
  const text = delta == null ? null : `${up ? '+' : ''}${pct ? `${Math.round(delta)}%` : pts ? `${delta.toFixed(1)} pts` : fmtInt(Math.round(delta))}`
  return (
    <div className="rounded-lg border p-4" style={{ borderColor: GRID }}>
      <p className="text-[11px] uppercase tracking-wider" style={{ color: INK3 }}>{label}</p>
      <p className="text-2xl font-semibold mt-1" style={{ color: INK }}>{value}</p>
      <p className="text-xs mt-1" style={{ color: up ? '#4cc38a' : down ? '#e5484d' : INK3 }}>{text == null ? '\u00a0' : <>{up ? '▲' : down ? '▼' : '='} {text.replace(/^[+-]/, '')}<span style={{ color: INK3 }}>{deltaLabel ? ` ${deltaLabel}` : ''}</span></>}</p>
    </div>
  )
}

// A section folded to one line: symbol, name, and a peek at its headline figure. Click to open; the page remembers.
function Fold({ id, icon, title, peek, open, onToggle, children }: { id: string; icon: string; title: string; peek?: string; open: boolean; onToggle: (id: string) => void; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-14 mb-2">
      <button type="button" onClick={() => onToggle(id)} aria-expanded={open}
        className="w-full flex items-center gap-3 rounded-lg border px-4 py-3 text-left hover:bg-white/[0.03]" style={{ borderColor: GRID }}>
        <span aria-hidden className="text-base w-6 text-center">{icon}</span>
        <span className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-x-3 gap-y-0.5">
          <span className="text-sm font-semibold whitespace-nowrap" style={{ color: INK }}>{title}</span>
          <span className="text-xs sm:truncate min-w-0" style={{ color: INK2 }}>{peek}</span>
        </span>
        <span aria-hidden className="text-xs" style={{ color: INK3 }}>{open ? '▾' : '▸'}</span>
      </button>
      {open && <div className="mt-3 mb-6">{children}</div>}
    </section>
  )
}

function SectionHead({ id, title, sub }: { id: string; title: string; sub: string }) {
  return (
    <div id={id} className="mt-12 mb-4 scroll-mt-14">
      <h2 className="text-lg font-semibold" style={{ color: INK }}>{title}</h2>
      <p className="text-xs" style={{ color: INK3 }}>{sub}</p>
    </div>
  )
}

function Card({ title, sub, right, children }: { title: string; sub?: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border p-5 mb-6 overflow-x-auto [&_tbody_tr:nth-child(even)]:bg-white/[0.025] [&_th]:whitespace-nowrap" style={{ borderColor: GRID }}>
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold" style={{ color: INK }}>{title}</h3>
          {sub && <p className="text-xs mt-0.5" style={{ color: INK3 }}>{sub}</p>}
        </div>
        {right}
      </div>
      {children}
    </section>
  )
}

const num = (x: unknown) => (typeof x === 'number' ? fmtInt(x) : '—')

function Bar({ label, value, target, note }: { label: string; value: number; target: number; note?: string | null }) {
  const pct = Math.min(100, (100 * value) / target)
  return (
    <div>
      <div className="flex justify-between mb-1"><span style={{ color: INK2 }}>{label}</span><span style={{ color: INK }}>{fmtInt(Math.round(value))} / {fmtInt(target)}</span></div>
      <div className="h-2 rounded" style={{ background: GRID }} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-2 rounded" style={{ width: `${Math.max(pct, value > 0 ? 1 : 0)}%`, background: pct >= 100 ? '#199e70' : '#3987e5' }} />
      </div>
      <p className="text-xs mt-1" style={{ color: INK3 }}>{pct >= 100 ? 'reached' : `${pct < 1 ? pct.toFixed(2) : Math.round(pct)}%`}{note ? ` · ${note}` : ''}</p>
    </div>
  )
}

function Ranked({ title, rows, pct }: { title: string; rows: [string, number][]; pct?: boolean }) {
  const top = rows.filter(([, v]) => v > 0).slice(0, 8)
  const max = Math.max(1, ...top.map(([, v]) => v))
  return (
    <div>
      <p style={{ color: INK3 }} className="mb-2">{title}</p>
      {top.length ? top.map(([k, v]) => (
        <div key={k} className="mb-1.5">
          <div className="flex justify-between text-xs"><span style={{ color: INK }}>{k}</span><span style={{ color: INK2 }}>{pct ? `${v.toFixed(1)}%` : fmtInt(v)}</span></div>
          <div className="h-1 rounded mt-0.5" style={{ background: GRID }}><div className="h-1 rounded" style={{ width: `${(100 * v) / max}%`, background: '#3987e5' }} /></div>
        </div>
      )) : <p className="text-xs" style={{ color: INK2 }}>no data yet</p>}
    </div>
  )
}

function Swatch({ color }: { color: string }) {
  return <span className="inline-block w-2.5 h-2.5 rounded-sm mr-2 align-middle" style={{ background: color }} />
}

function Seg({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <div className="inline-flex rounded-md border overflow-hidden" style={{ borderColor: GRID }}>
      {options.map(([v, label]) => (
        <button key={v} onClick={() => onChange(v)} className="px-2.5 py-1"
          style={{ background: v === value ? '#2a2a2e' : 'transparent', color: v === value ? INK : INK2 }}>{label}</button>
      ))}
    </div>
  )
}

function RetentionChart({ data }: { data: Data }) {
  const ret = data.retention ?? {}
  const byId = Object.fromEntries(data.videos.map((v) => [v.id, v]))
  const series: { label: string; color: string; pts: [number, number][]; dash?: boolean }[] = []
  for (const pack of Object.keys(data.packs)) {
    const ids = Object.keys(ret).filter((id) => byId[id]?.pack === pack && byId[id]?.format === 'short')
    if (!ids.length) continue
    const avg: [number, number][] = []
    for (let i = 0; i <= 100; i += 2) {
      const r = i / 100
      const vals = ids.map((id) => { const p = ret[id].find((q) => Math.abs(q[0] - r) < 0.011); return p ? p[1] : null }).filter((x): x is number => x != null)
      if (vals.length) avg.push([r, vals.reduce((a, b) => a + b, 0) / vals.length])
    }
    series.push({ label: `${data.packs[pack].display_name} Shorts (${ids.length})`, color: PACK_COLORS[pack] ?? INK3, pts: avg })
  }
  Object.keys(ret).filter((id) => byId[id]?.format === 'long').slice(0, 4).forEach((id, i) => {
    series.push({ label: byId[id].title.replace(/\(\d+ Rounds\)/, '').trim().slice(0, 40), color: ['#c98500', '#9085e9', '#d55181', '#199e70'][i % 4], pts: ret[id], dash: true })
  })
  const W = 900, H = 220, L = 44, R = 12, T = 12, B = 28
  const x = (r: number) => L + r * (W - L - R)
  const y = (v: number) => T + (H - T - B) * (1 - Math.min(1, v))
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Audience retention">
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={GRID} strokeWidth={1} />
            <text x={L - 6} y={y(t) + 4} fontSize={11} textAnchor="end" fill={INK3}>{Math.round(t * 100)}%</text>
          </g>
        ))}
        {[0, 0.25, 0.5, 0.75, 1].map((r) => <text key={r} x={x(r)} y={H - 8} fontSize={11} textAnchor="middle" fill={INK3}>{Math.round(r * 100)}% of video</text>)}
        {series.map((sr) => (
          <path key={sr.label} d={sr.pts.map((p, i) => `${i ? 'L' : 'M'}${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join(' ')} fill="none" stroke={sr.color} strokeWidth={2} strokeDasharray={sr.dash ? '5 4' : undefined} strokeLinejoin="round" />
        ))}
      </svg>
      <div className="flex flex-wrap gap-4 text-xs mt-2">
        {series.map((sr) => <span key={sr.label} style={{ color: INK2 }}><Swatch color={sr.color} />{sr.label}{sr.dash ? ' (long form)' : ''}</span>)}
      </div>
    </div>
  )
}

function DailyChart({ days: allDays, metric, ig }: { days: Day[]; metric: 'views' | 'subs'; ig: { day: string; views: number }[] }) {
  const [hover, setHover] = useState<number | null>(null)
  const YT = '#3987e5', IG = '#d55181'
  const showIg = metric === 'views' && ig.length > 0
  if (!allDays.length && !showIg) return <p className="text-sm" style={{ color: INK2 }}>No daily data yet.</p>
  // the subs line is cumulative since the first analytics day, so accumulate before windowing to 42 days
  let acc = 0
  const ytBy = new Map(allDays.map((d) => [d.day, { d, v: metric === 'views' ? d.views : (acc += d.subscribersGained - d.subscribersLost) }]))
  const igBy = new Map(ig.map((d) => [d.day, d.views]))
  // one shared day axis: YouTube stops 2–3 days back, Instagram runs through yesterday
  const dayKeys = Array.from(new Set(Array.from(ytBy.keys()).concat(showIg ? Array.from(igBy.keys()) : []))).sort().slice(-42)
  const yt = dayKeys.map((k) => ytBy.get(k)?.v ?? null), igv = dayKeys.map((k) => (showIg ? igBy.get(k) ?? null : null))
  const all = [...yt, ...igv].filter((v): v is number => v != null)
  const W = 900, H = 200, L = 44, R = 12, T = 12, B = 28
  const lo = Math.min(0, ...all), max = Math.max(lo + 1, ...all)
  const x = (i: number) => L + (i * (W - L - R)) / Math.max(1, dayKeys.length - 1)
  const y = (v: number) => T + (H - T - B) * (1 - (v - lo) / (max - lo))
  const line = (vals: (number | null)[]) => {
    let pen = false
    return vals.map((v, i) => { if (v == null) { pen = false; return '' } const c = `${pen ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`; pen = true; return c }).join(' ')
  }
  const ticks = [0, 0.5, 1].map((f) => Math.round(lo + (max - lo) * f)).filter((t, i, a) => a.indexOf(t) === i)
  const hd = hover != null ? ytBy.get(dayKeys[hover])?.d : undefined
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={metric === 'views' ? 'Daily views on YouTube and Instagram' : 'Cumulative net subscribers'}
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect()
          const px = ((e.clientX - r.left) / r.width) * W
          setHover(Math.max(0, Math.min(dayKeys.length - 1, Math.round(((px - L) / (W - L - R)) * (dayKeys.length - 1)))))
        }}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={GRID} strokeWidth={1} />
            <text x={L - 6} y={y(t) + 4} fontSize={11} textAnchor="end" fill={INK3}>{fmtInt(t)}</text>
          </g>
        ))}
        {dayKeys.map((d, i) => (i % Math.ceil(dayKeys.length / 7) === 0 || i === dayKeys.length - 1) && (
          <text key={d} x={x(i)} y={H - 8} fontSize={11} textAnchor="middle" fill={INK3}>{d.slice(5)}</text>
        ))}
        <path d={line(yt)} fill="none" stroke={YT} strokeWidth={2} strokeLinejoin="round" />
        {showIg && <path d={line(igv)} fill="none" stroke={IG} strokeWidth={2} strokeLinejoin="round" />}
        {hover != null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} stroke={INK3} strokeWidth={1} strokeDasharray="3 3" />
            {yt[hover] != null && <circle cx={x(hover)} cy={y(yt[hover] as number)} r={4} fill={YT} stroke="#1a1a19" strokeWidth={2} />}
            {igv[hover] != null && <circle cx={x(hover)} cy={y(igv[hover] as number)} r={4} fill={IG} stroke="#1a1a19" strokeWidth={2} />}
          </g>
        )}
      </svg>
      {showIg && (
        <div className="flex flex-wrap gap-4 text-xs mt-2">
          <span style={{ color: INK2 }}><Swatch color={YT} />YouTube</span>
          <span style={{ color: INK2 }}><Swatch color={IG} />Instagram</span>
        </div>
      )}
      {hover != null && (
        <div className="absolute top-2 right-3 text-xs rounded border px-2 py-1" style={{ borderColor: GRID, background: '#1a1a19', color: INK }}>
          {metric === 'views'
            ? <>{dayKeys[hover]}: {hd ? <>YouTube {fmtInt(hd.views)} views · {fmtInt(Math.round(hd.estimatedMinutesWatched))} min · +{hd.subscribersGained} subs</> : <>YouTube not reported yet</>}
                {igv[hover] != null && <> · Instagram {fmtInt(igv[hover] as number)} views</>}</>
            : <>{dayKeys[hover]}: {yt[hover] == null ? '—' : fmtInt(yt[hover] as number)} net subs{hd ? <> · +{hd.subscribersGained} / −{hd.subscribersLost} that day</> : null}</>}
        </div>
      )}
    </div>
  )
}
