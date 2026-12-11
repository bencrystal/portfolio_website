import type { Metadata } from 'next'
import Link from 'next/link'
import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import Background from '@/components/Background'

export const metadata: Metadata = {
  title: 'All Pages · Ben Crystal',
  description: 'Personal index of every hidden page on bencrystal.me.',
  robots: { index: false },
}

interface IndexEntry {
  href: string
  label: string
  note?: string
  external?: boolean // plain <a> for static files / HTML in /public
}

interface IndexGroup {
  title: string
  entries: IndexEntry[]
}

const GROUPS: IndexGroup[] = [
  {
    title: 'Personal tools',
    entries: [
      { href: '/list', label: '/list', note: 'Scribe — todo buckets (alias: /scribe, token via /list/<token>)' },
      { href: '/plan', label: '/plan', note: 'Scribe planner — rolling week of Morning / Afternoon slots' },
      { href: '/inkdrop', label: '/inkdrop', note: 'Token-gated notes (token via /inkdrop/<token>)' },
      { href: '/practice', label: '/practice', note: 'Guitar practice tools landing' },
      { href: '/practice/log', label: '/practice/log', note: 'Full practice log' },
      { href: '/practice/plan', label: '/practice/plan', note: 'Curated practice plan (Larsen / Fujita ladder)' },
      { href: '/practice/tree', label: '/practice/tree', note: 'Old skill tree (demoted, kept reachable)' },
      { href: '/define', label: '/define', note: 'Merriam-Webster + Urban Dictionary side by side' },
      { href: '/quizbot', label: '/quizbot', note: 'Play It By Ear channel dashboard (aliases: /audioquiz, /playitbyear)' },
      { href: '/links', label: '/links', note: 'Public linktree for Instagram bio (events + music), edit data/links.ts' },
    ],
  },
  {
    title: 'App support',
    entries: [
      { href: '/flowbot/privacy', label: '/flowbot/privacy', note: 'FlowBot App Store privacy policy' },
      { href: '/flowbot/support', label: '/flowbot/support', note: 'FlowBot support page (App Store support URL)' },
      { href: '/livemic/privacy', label: '/livemic/privacy', note: 'Live Mic privacy policy' },
      { href: '/livemic/support', label: '/livemic/support', note: 'Live Mic support page' },
      { href: '/quizbot/privacy', label: '/quizbot/privacy', note: 'Quizbot privacy policy (Meta / TikTok developer apps)' },
      { href: '/quizbot/terms', label: '/quizbot/terms', note: 'Quizbot terms of service' },
      { href: '/quizbot/tiktok-callback', label: '/quizbot/tiktok-callback', note: 'TikTok OAuth redirect target' },
    ],
  },
  {
    title: 'Client pages',
    entries: [
      { href: '/mezcal', label: '/mezcal', note: "Gary's Mezcal Journey — tasting invite" },
      { href: '/martography', label: '/martography', note: "Martina's photo portfolio, edit data/martography.ts + public/martography/" },
      { href: '/fetus', label: '/fetus', note: 'Fetal length by week (cm / in) with fruit/veg and everyday-object comparisons' },
      { href: '/drgarycrystal', label: '/drgarycrystal', note: 'Dr. Gary Crystal site redesign preview', external: true },
      { href: '/modernfamilydentistryjc', label: '/modernfamilydentistryjc', note: 'Modern Family Dentistry JC demo', external: true },
    ],
  },
  {
    title: 'Static experiments',
    entries: [
      { href: '/waypoint/', label: '/waypoint', note: 'Waypoint AR — Citi Bike', external: true },
      { href: '/waypoint-dock/', label: '/waypoint-dock', note: 'Waypoint AR — dock variant', external: true },
      { href: '/waypoint-simple/', label: '/waypoint-simple', note: 'Waypoint AR — simple variant', external: true },
      { href: '/string-unison/demo.html', label: '/string-unison/demo.html', note: 'String unison celebration demo', external: true },
    ],
  },
  {
    title: 'Files',
    entries: [
      { href: '/resume.pdf', label: '/resume.pdf', external: true },
      { href: '/Resume_BenCrystal.pdf', label: '/Resume_BenCrystal.pdf', external: true },
      { href: '/ben-crystal-xr-resume.pdf', label: '/ben-crystal-xr-resume.pdf', note: 'XR-focused resume', external: true },
    ],
  },
]

// Discovery reads the filesystem, so render once at build time; every deploy
// re-scans and any new route lands in "Not sorted yet".
export const dynamic = 'force-static'

// Routes the site links to publicly, so they don't belong in this index.
const PUBLIC_ROUTES = new Set(['/', '/music', '/pages'])

const normalize = (href: string) => (href.length > 1 ? href.replace(/\/+$/, '') : href)

function discoverRoutes(): string[] {
  const routes: string[] = []
  const appDir = join(process.cwd(), 'app')
  const walkApp = (dir: string, segments: string[]) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isFile() && /^page\.(tsx|ts|jsx|js)$/.test(entry.name)) {
        routes.push('/' + segments.join('/'))
      } else if (entry.isDirectory() && entry.name !== 'api' && !entry.name.startsWith('_')) {
        // Dynamic segments ([token], [id]) need a value, so skip them.
        if (entry.name.startsWith('[')) continue
        const isGroup = entry.name.startsWith('(')
        walkApp(join(dir, entry.name), isGroup ? segments : [...segments, entry.name])
      }
    }
  }

  // Static files in /public: top-level PDFs and HTML, plus one level of
  // folders (index.html becomes the folder route). Deeper pages are subpages
  // of a site that's already listed.
  const publicDir = join(process.cwd(), 'public')
  const walkPublic = () => {
    for (const entry of readdirSync(publicDir, { withFileTypes: true })) {
      if (entry.isFile() && /\.(html|pdf)$/.test(entry.name)) {
        routes.push('/' + entry.name)
      } else if (entry.isDirectory()) {
        const sub = join(publicDir, entry.name)
        for (const file of readdirSync(sub)) {
          if (file === 'index.html') routes.push('/' + entry.name)
          else if (file.endsWith('.html')) routes.push(`/${entry.name}/${file}`)
        }
      }
    }
  }

  try {
    if (existsSync(appDir)) walkApp(appDir, [])
    if (existsSync(publicDir)) walkPublic()
  } catch {
    return []
  }
  return routes
}

function withUnsorted(groups: IndexGroup[]): IndexGroup[] {
  const known = new Set(groups.flatMap((g) => g.entries.map((e) => normalize(e.href))))
  const unsorted = Array.from(new Set(discoverRoutes()))
    .filter((route) => !known.has(route) && !PUBLIC_ROUTES.has(route))
    .sort()
    .map((route): IndexEntry => ({
      href: route,
      label: route,
      // Anything outside app/ is a static file, so skip client-side routing.
      external: /\.(html|pdf)$/.test(route) || !existsSync(join(process.cwd(), 'app', route.slice(1))),
    }))
  if (unsorted.length === 0) return groups
  return [{ title: 'Not sorted yet', entries: unsorted }, ...groups]
}

const ACCENT = '#57f1ff'

function EntryRow({ entry }: { entry: IndexEntry }) {
  const inner = (
    <>
      <span className="font-mono text-base sm:text-lg font-semibold text-white group-hover:text-[#57f1ff] transition-colors">
        {entry.label}
      </span>
      {entry.note && (
        <span className="text-sm sm:text-base leading-relaxed text-neutral-300">{entry.note}</span>
      )}
    </>
  )
  const className =
    'group flex flex-col gap-1 rounded-lg px-4 py-3 hover:bg-neutral-800 transition-colors'

  return entry.external ? (
    <a href={entry.href} className={className}>
      {inner}
    </a>
  ) : (
    <Link href={entry.href} className={className}>
      {inner}
    </Link>
  )
}

function GroupCard({ group }: { group: IndexGroup }) {
  return (
    <section className="flex flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 shadow-2xl">
      <div className="flex items-baseline justify-between border-b border-neutral-800 bg-neutral-950/50 px-5 py-4">
        <h2 className="text-base sm:text-lg font-black uppercase tracking-[0.2em] text-white">
          {group.title}
          <span style={{ color: ACCENT }}>.</span>
        </h2>
        <span className="text-sm font-bold tabular-nums text-white/60">
          {String(group.entries.length).padStart(2, '0')}
        </span>
      </div>
      <div className="flex flex-col gap-1 p-2">
        {group.entries.map((entry) => (
          <EntryRow key={entry.href} entry={entry} />
        ))}
      </div>
    </section>
  )
}

export default function AllPagesPage() {
  return (
    <main className="min-h-screen min-h-dvh bg-black relative">
      <Background />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/70">
          bencrystal.me
        </p>
        <h1 className="mt-3 text-5xl sm:text-7xl font-black tracking-tighter uppercase text-white">
          All Pages
          <span style={{ color: ACCENT }}>.</span>
        </h1>
        <p className="mt-4 max-w-xl text-base text-neutral-300">
          Every hidden page on the site, in one place. Not indexed by search engines.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 items-start">
          {withUnsorted(GROUPS).map((group) => (
            <GroupCard key={group.title} group={group} />
          ))}
        </div>

        <p className="mt-12 text-sm uppercase tracking-[0.3em] text-neutral-400">
          <Link href="/" className="hover:text-white transition-colors">
            ← back home
          </Link>
        </p>
      </div>
    </main>
  )
}
