import type {
  CapturePreset,
  DemoNote,
  KnownLinkEnrichment,
  NoteAttachment,
  NoteLink
} from '../types'

function toSvgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`
}

/** Locally generated SVG screenshot mockup: Studio Reading contrast & token sheet. */
export const DEMO_CONTRAST_SHEET_URI = toSvgDataUri(`
<svg width="960" height="540" viewBox="0 0 960 540" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="960" height="540" rx="20" fill="#141416"/>
  <rect x="28" y="28" width="904" height="484" rx="14" fill="#1C1C20" stroke="#2E2E35" stroke-width="2"/>
  <rect x="56" y="56" width="210" height="24" rx="6" fill="#242429"/>
  <text x="72" y="73" fill="#E8E6E1" font-family="ui-monospace, Consolas, monospace" font-size="13" font-weight="600">STUDIO READING TOKENS</text>
  <rect x="760" y="56" width="144" height="24" rx="6" fill="#242429" stroke="#3F3F49"/>
  <text x="778" y="72" fill="#E09132" font-family="ui-monospace, Consolas, monospace" font-size="12">WCAG AA 7.2:1</text>

  <rect x="56" y="108" width="154" height="198" rx="12" fill="#141416" stroke="#2E2E35" stroke-width="2"/>
  <text x="74" y="264" fill="#E8E6E1" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="600">#141416</text>
  <text x="74" y="286" fill="#9F9DA6" font-family="system-ui, sans-serif" font-size="12">Obsidian Canvas</text>

  <rect x="230" y="108" width="154" height="198" rx="12" fill="#1C1C20" stroke="#3F3F49" stroke-width="2"/>
  <text x="248" y="264" fill="#E8E6E1" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="600">#1C1C20</text>
  <text x="248" y="286" fill="#9F9DA6" font-family="system-ui, sans-serif" font-size="12">Vault Card</text>

  <rect x="404" y="108" width="154" height="198" rx="12" fill="#F4F2EC" stroke="#DFDCD2" stroke-width="2"/>
  <text x="422" y="264" fill="#232220" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="600">#F4F2EC</text>
  <text x="422" y="286" fill="#65635D" font-family="system-ui, sans-serif" font-size="12">Paper Sand</text>

  <rect x="578" y="108" width="154" height="198" rx="12" fill="#E8E6E1" stroke="#DFDCD2" stroke-width="2"/>
  <text x="596" y="264" fill="#232220" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="600">#E8E6E1</text>
  <text x="596" y="286" fill="#65635D" font-family="system-ui, sans-serif" font-size="12">Primary Ink</text>

  <rect x="752" y="108" width="152" height="198" rx="12" fill="#E09132"/>
  <text x="770" y="264" fill="#141416" font-family="ui-monospace, Consolas, monospace" font-size="14" font-weight="700">#E09132</text>
  <text x="770" y="286" fill="#141416" font-family="system-ui, sans-serif" font-size="12">Warm Amber</text>

  <rect x="56" y="336" width="848" height="144" rx="12" fill="#141416" stroke="#2E2E35" stroke-width="2"/>
  <text x="80" y="378" fill="#E8E6E1" font-family="system-ui, sans-serif" font-size="22" font-weight="600">Anti-halation dark surfaces with calm paper light parity.</text>
  <text x="80" y="414" fill="#9F9DA6" font-family="ui-monospace, Consolas, monospace" font-size="14">Ctrl+Shift+Space  |  1px #2E2E35 hairlines  |  0 pure-black glare</text>
  <rect x="80" y="434" width="118" height="24" rx="6" fill="#242429"/>
  <text x="94" y="450" fill="#EBB063" font-family="ui-monospace, Consolas, monospace" font-size="12">Plus Jakarta</text>
  <rect x="210" y="434" width="136" height="24" rx="6" fill="#242429"/>
  <text x="224" y="450" fill="#9F9DA6" font-family="ui-monospace, Consolas, monospace" font-size="12">JetBrains Mono</text>
</svg>
`)

/** Locally generated SVG screenshot mockup: Masonry 3-col to 2-col drawer transition. */
export const DEMO_LAYOUT_WIREFRAME_URI = toSvgDataUri(`
<svg width="960" height="540" viewBox="0 0 960 540" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="960" height="540" rx="20" fill="#141416"/>
  <rect x="28" y="28" width="904" height="484" rx="14" fill="#1C1C20" stroke="#2E2E35" stroke-width="2"/>
  <rect x="48" y="48" width="136" height="444" rx="10" fill="#141416" stroke="#2E2E35"/>
  <rect x="66" y="72" width="100" height="18" rx="5" fill="#242429"/>
  <rect x="66" y="106" width="100" height="28" rx="6" fill="#E09132" fill-opacity="0.16" stroke="#E09132" stroke-opacity="0.45"/>
  <rect x="66" y="146" width="84" height="16" rx="4" fill="#242429"/>
  <rect x="66" y="174" width="92" height="16" rx="4" fill="#242429"/>

  <rect x="204" y="48" width="210" height="196" rx="10" fill="#141416" stroke="#2E2E35"/>
  <rect x="222" y="68" width="174" height="82" rx="8" fill="#242429"/>
  <rect x="222" y="166" width="128" height="14" rx="4" fill="#3F3F49"/>
  <rect x="222" y="190" width="154" height="12" rx="4" fill="#2E2E35"/>

  <rect x="430" y="48" width="210" height="142" rx="10" fill="#141416" stroke="#2E2E35"/>
  <rect x="448" y="68" width="120" height="16" rx="4" fill="#E09132" fill-opacity="0.28"/>
  <rect x="448" y="100" width="174" height="12" rx="4" fill="#3F3F49"/>
  <rect x="448" y="122" width="142" height="12" rx="4" fill="#2E2E35"/>

  <rect x="204" y="260" width="210" height="232" rx="10" fill="#141416" stroke="#2E2E35"/>
  <rect x="222" y="280" width="174" height="106" rx="8" fill="#242429"/>
  <rect x="222" y="402" width="144" height="14" rx="4" fill="#3F3F49"/>

  <rect x="430" y="206" width="210" height="286" rx="10" fill="#141416" stroke="#2E2E35"/>
  <rect x="448" y="228" width="174" height="122" rx="8" fill="#242429"/>
  <rect x="448" y="366" width="150" height="14" rx="4" fill="#3F3F49"/>
  <rect x="448" y="392" width="118" height="12" rx="4" fill="#2E2E35"/>

  <rect x="660" y="48" width="252" height="444" rx="12" fill="#242429" stroke="#E09132" stroke-opacity="0.55" stroke-width="2"/>
  <text x="682" y="84" fill="#E8E6E1" font-family="ui-monospace, Consolas, monospace" font-size="13" font-weight="600">SLIDE-OVER DRAWER</text>
  <text x="682" y="106" fill="#9F9DA6" font-family="system-ui, sans-serif" font-size="12">480px detail panel keeps grid open</text>
  <rect x="682" y="128" width="208" height="118" rx="8" fill="#141416" stroke="#2E2E35"/>
  <rect x="682" y="266" width="208" height="14" rx="4" fill="#3F3F49"/>
  <rect x="682" y="292" width="182" height="12" rx="4" fill="#2E2E35"/>
  <rect x="682" y="316" width="194" height="12" rx="4" fill="#2E2E35"/>
  <rect x="682" y="432" width="96" height="34" rx="8" fill="#E09132"/>
  <text x="703" y="454" fill="#141416" font-family="system-ui, sans-serif" font-size="13" font-weight="700">Mark Done</text>
</svg>
`)

/** Locally generated YouTube thumbnail preview so zero external image requests can break. */
export const DEMO_YOUTUBE_THUMB_URI = toSvgDataUri(`
<svg width="320" height="180" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="180" fill="#141416"/>
  <rect x="16" y="16" width="288" height="148" rx="10" fill="#1C1C20" stroke="#2E2E35" stroke-width="2"/>
  <rect x="34" y="36" width="110" height="12" rx="4" fill="#E09132" fill-opacity="0.35"/>
  <rect x="34" y="60" width="220" height="16" rx="4" fill="#E8E6E1" fill-opacity="0.82"/>
  <rect x="34" y="86" width="176" height="12" rx="4" fill="#9F9DA6" fill-opacity="0.45"/>
  <rect x="34" y="126" width="76" height="20" rx="5" fill="#242429"/>
  <text x="48" y="140" fill="#EBB063" font-family="ui-monospace, Consolas, monospace" font-size="11">SQLITE</text>
  <rect x="120" y="126" width="92" height="20" rx="5" fill="#242429"/>
  <text x="134" y="140" fill="#9F9DA6" font-family="ui-monospace, Consolas, monospace" font-size="11">LOCAL-FIRST</text>
</svg>
`)

export const DEMO_SCREENSHOT_ATTACHMENT: NoteAttachment = {
  id: 'att-layout-clip',
  kind: 'image',
  originalName: 'masonry-drawer-layout.png',
  previewUrl: DEMO_LAYOUT_WIREFRAME_URI,
  mimeType: 'image/svg+xml',
  sizeBytes: 124800,
  width: 960,
  height: 540
}

/** Local enrichment catalog for known demo/preset URLs in the client-side Playground. */
export const KNOWN_LINK_ENRICHMENTS: ReadonlyMap<string, KnownLinkEnrichment> = new Map([
  [
    'https://github.com/vercel/ai',
    {
      title: 'vercel/ai',
      description:
        'The AI Toolkit for TypeScript. Build AI-powered applications with React, Svelte, Vue, and Solid.',
      meta: { kind: 'github', ownerRepo: 'vercel/ai', stars: 14200, language: 'TypeScript' },
      fetchStatus: 'ok'
    }
  ],
  [
    'https://github.com/oven-sh/bun',
    {
      title: 'oven-sh/bun',
      description:
        'Incredibly fast JavaScript runtime, bundler, test runner, and package manager all in one.',
      meta: { kind: 'github', ownerRepo: 'oven-sh/bun', stars: 78400, language: 'Zig' },
      fetchStatus: 'ok'
    }
  ],
  [
    'https://github.com/alifka-hub/klipstash',
    {
      title: 'ALIFKA-HUB/klipstash',
      description:
        'Local-first Windows quick-capture note and visual research vault built with Electron, React 19, and SQLite WASM.',
      meta: { kind: 'github', ownerRepo: 'ALIFKA-HUB/klipstash', stars: null, language: 'TypeScript' },
      fetchStatus: 'ok'
    }
  ],
  [
    'https://threads.net/@design_notes/post/C9kL2mP8qR',
    {
      title: null,
      description: null,
      meta: { kind: 'social', handle: '@design_notes' },
      fetchStatus: 'failed'
    }
  ],
  [
    'https://threads.net/@studio_craft/post/D4xR9vN2kL',
    {
      title: null,
      description: null,
      meta: { kind: 'social', handle: '@studio_craft' },
      fetchStatus: 'failed'
    }
  ],
  [
    'https://youtube.com/watch?v=9xKmP4qLw2E',
    {
      title: 'Local-First Software Architecture in Practice',
      description: 'Patterns for embedded SQLite vaults and portable backup archives.',
      imageUrl: DEMO_YOUTUBE_THUMB_URI,
      meta: { kind: 'youtube', videoId: '9xKmP4qLw2E', channel: 'Systems Craft' },
      fetchStatus: 'ok'
    }
  ],
  [
    'https://youtu.be/Klip7xR9mQa',
    {
      title: 'Designing Keyboard-First Spotlight Launchers',
      description: 'Latency budgets, monitor-aware popups, and distraction-free focus flows.',
      imageUrl: DEMO_YOUTUBE_THUMB_URI,
      meta: { kind: 'youtube', videoId: 'Klip7xR9mQa', channel: 'Desktop Interface Lab' },
      fetchStatus: 'ok'
    }
  ]
])

const HOUR_MS = 60 * 60 * 1000
const DAY_MS = 24 * HOUR_MS

/** Creates fresh seed notes for the live Hero Playground with relative timestamps anchored to `nowMs`. */
export function createInitialDemoNotes(nowMs: number = Date.now()): DemoNote[] {
  return [
    {
      id: 'seed-github-ai',
      body: 'Evaluate streaming UI tool-calling patterns for desktop command bars.\nhttps://github.com/vercel/ai\n#ai-sdk #typescript',
      status: 'inbox',
      pinned: true,
      tags: ['ai-sdk', 'typescript'],
      links: [
        {
          id: 'seed-link-gh',
          url: 'https://github.com/vercel/ai',
          normalizedUrl: 'https://github.com/vercel/ai',
          domain: 'github.com',
          source: 'GitHub',
          title: 'vercel/ai',
          description:
            'The AI Toolkit for TypeScript. Build AI-powered applications with React, Svelte, Vue, and Solid.',
          imageUrl: null,
          meta: {
            kind: 'github',
            ownerRepo: 'vercel/ai',
            stars: 14200,
            language: 'TypeScript'
          },
          fetchStatus: 'ok'
        }
      ],
      attachments: [],
      createdAt: nowMs - 2 * DAY_MS,
      updatedAt: nowMs - 2 * DAY_MS
    },
    {
      id: 'seed-threads-design',
      body: '> "Dark UI fails when cards jump straight from pure black to pure white. Step luminance gently and keep borders quiet."\n\nhttps://www.threads.net/@design_notes/post/C9kL2mP8qR\n#ui-craft #color',
      status: 'inbox',
      pinned: false,
      tags: ['ui-craft', 'color'],
      links: [
        {
          id: 'seed-link-threads',
          url: 'https://www.threads.net/@design_notes/post/C9kL2mP8qR',
          normalizedUrl: 'https://threads.net/@design_notes/post/C9kL2mP8qR',
          domain: 'threads.net',
          source: 'Threads',
          title: null,
          description: null,
          imageUrl: null,
          meta: {
            kind: 'social',
            handle: '@design_notes'
          },
          fetchStatus: 'failed'
        }
      ],
      attachments: [],
      createdAt: nowMs - 5 * HOUR_MS,
      updatedAt: nowMs - 5 * HOUR_MS
    },
    {
      id: 'seed-screenshot-tokens',
      body: 'Contrast audit for Studio Reading dark and paper light surfaces. Warm amber CTA stays above 7.2:1 on obsidian canvas.\n#tokens #accessibility',
      status: 'inbox',
      pinned: false,
      tags: ['tokens', 'accessibility'],
      links: [],
      attachments: [
        {
          id: 'seed-att-contrast',
          kind: 'image',
          originalName: 'studio-reading-contrast.png',
          previewUrl: DEMO_CONTRAST_SHEET_URI,
          mimeType: 'image/svg+xml',
          sizeBytes: 148200,
          width: 960,
          height: 540
        },
        {
          id: 'seed-att-pdf',
          kind: 'file',
          originalName: 'palette-ratios.pdf',
          previewUrl: null,
          mimeType: 'application/pdf',
          sizeBytes: 42600,
          width: null,
          height: null
        }
      ],
      createdAt: nowMs - 26 * HOUR_MS,
      updatedAt: nowMs - 26 * HOUR_MS
    },
    {
      id: 'seed-youtube-localfirst',
      body: 'Solid breakdown of local-first SQLite boundaries and portable single-file backups.\nhttps://www.youtube.com/watch?v=9xKmP4qLw2E\n#sqlite #local-first',
      status: 'done',
      pinned: false,
      tags: ['sqlite', 'local-first'],
      links: [
        {
          id: 'seed-link-yt',
          url: 'https://www.youtube.com/watch?v=9xKmP4qLw2E',
          normalizedUrl: 'https://youtube.com/watch?v=9xKmP4qLw2E',
          domain: 'youtube.com',
          source: 'YouTube',
          title: 'Local-First Software Architecture in Practice',
          description: 'Patterns for embedded SQLite vaults and portable backup archives.',
          imageUrl: DEMO_YOUTUBE_THUMB_URI,
          meta: {
            kind: 'youtube',
            videoId: '9xKmP4qLw2E',
            channel: 'Systems Craft'
          },
          fetchStatus: 'ok'
        }
      ],
      attachments: [],
      createdAt: nowMs - 4 * DAY_MS,
      updatedAt: nowMs - 3 * DAY_MS
    }
  ]
}

/** One-click preset chips inside the Hero Quick Capture Playground. */
export const CAPTURE_PRESETS: readonly CapturePreset[] = [
  {
    id: 'preset-github',
    label: 'GitHub Repo',
    source: 'GitHub',
    hint: 'Builds a GitHub Smart Card',
    body: 'Fast runtime and bundler worth benchmarking for local CLI scripts.\nhttps://github.com/oven-sh/bun\n#runtime #devtools'
  },
  {
    id: 'preset-duplicate',
    label: 'Duplicate URL',
    source: 'GitHub',
    hint: 'Triggers Duplicate Link Guard',
    body: 'Re-checking streaming helpers from https://www.github.com/vercel/ai/?utm_source=x#readme\n#ai-sdk'
  },
  {
    id: 'preset-threads',
    label: 'Threads Quote',
    source: 'Threads',
    hint: 'Login-wall resilient card',
    body: '> "Fast capture beats perfect folders. Drop everything in Inbox first and triage once a day."\n\nhttps://www.threads.net/@studio_craft/post/D4xR9vN2kL\n#workflow #notes'
  },
  {
    id: 'preset-youtube',
    label: 'YouTube Talk',
    source: 'YouTube',
    hint: 'Extracts video card locally',
    body: 'Watch the segment on monitor-aware spotlight launchers at 14:20.\nhttps://youtu.be/Klip7xR9mQa\n#ux #desktop'
  },
  {
    id: 'preset-screenshot',
    label: 'Screenshot Clip',
    source: 'Web',
    hint: 'Stages an image attachment',
    body: 'Masonry grid shifts from 3 columns to 2 columns when the detail drawer opens.\n#layout #masonry',
    attachment: DEMO_SCREENSHOT_ATTACHMENT
  }
]

/** Typed NoteLink fixtures shared with ScenarioShowcase so sections reuse real SmartLinkCard components. */
export const SCENARIO_SHOWCASE_LINKS: {
  github: NoteLink
  threadsFallback: NoteLink
  youtube: NoteLink
} = {
  github: {
    id: 'showcase-gh',
    url: 'https://github.com/vercel/ai',
    normalizedUrl: 'https://github.com/vercel/ai',
    domain: 'github.com',
    source: 'GitHub',
    title: 'vercel/ai',
    description:
      'The AI Toolkit for TypeScript. Build AI-powered applications with React, Svelte, Vue, and Solid.',
    imageUrl: null,
    meta: {
      kind: 'github',
      ownerRepo: 'vercel/ai',
      stars: 14200,
      language: 'TypeScript'
    },
    fetchStatus: 'ok'
  },
  threadsFallback: {
    id: 'showcase-threads',
    url: 'https://www.threads.net/@design_notes/post/C9kL2mP8qR',
    normalizedUrl: 'https://threads.net/@design_notes/post/C9kL2mP8qR',
    domain: 'threads.net',
    source: 'Threads',
    title: null,
    description: null,
    imageUrl: null,
    meta: {
      kind: 'social',
      handle: '@design_notes'
    },
    fetchStatus: 'failed'
  },
  youtube: {
    id: 'showcase-yt',
    url: 'https://www.youtube.com/watch?v=9xKmP4qLw2E',
    normalizedUrl: 'https://youtube.com/watch?v=9xKmP4qLw2E',
    domain: 'youtube.com',
    source: 'YouTube',
    title: 'Local-First Software Architecture in Practice',
    description: 'Patterns for embedded SQLite vaults and portable backup archives.',
    imageUrl: DEMO_YOUTUBE_THUMB_URI,
    meta: {
      kind: 'youtube',
      videoId: '9xKmP4qLw2E',
      channel: 'Systems Craft'
    },
    fetchStatus: 'ok'
  }
}
