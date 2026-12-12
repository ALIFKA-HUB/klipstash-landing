import { useRef, useState, type KeyboardEvent } from 'react'
import { PushPin, Check, Copy } from '@phosphor-icons/react'
import { SCENARIO_SHOWCASE_LINKS } from '../data/demoNotes'
import { SmartLinkCard } from './SmartLinkCard'

type ScenarioId = 'smart-links' | 'social' | 'duplicates' | 'organize'

const scenarios = [
  {
    id: 'smart-links', label: 'Smart Links', title: 'Recognize a repo at a glance.',
    body: 'Paste a GitHub URL to keep the description, language, and star count alongside your notes.',
    preview: <SmartLinkCard link={SCENARIO_SHOWCASE_LINKS.github} interactive={false} />
  },
  {
    id: 'social', label: 'Social', title: 'Keep the quote and its source.',
    body: 'Paste a quote with its Threads or X link. Even behind a login screen, the handle stays with the text.',
    preview: <>
      <blockquote>“Dark UI fails when cards jump straight from pure black to pure white.”</blockquote>
      <SmartLinkCard link={SCENARIO_SHOWCASE_LINKS.threadsFallback} interactive={false} />
    </>
  },
  {
    id: 'duplicates', label: 'Duplicates', title: 'Find the original before saving twice.',
    body: 'KlipStash checks the link without tracking parameters, so you can open the clip you already saved.',
    preview: <div className="space-y-4">
      <code>https://<s>www.</s>github.com/vercel/ai<s>/?utm_source=threads</s></code>
      <div className="flex items-center gap-2"><Check /> Already saved in Inbox</div>
      <strong>github.com/vercel/ai</strong>
    </div>
  },
  {
    id: 'organize', label: 'Organize', title: 'Work through your Inbox.',
    body: 'Open a clip to see the full note. Pin it for later, copy the link, or mark it done.',
    preview: <div className="space-y-5">
      <strong className="flex items-center gap-2"><PushPin weight="fill" /> vercel/ai</strong>
      <p>Evaluate streaming support for the next prototype. #ai-sdk</p>
      <div className="flex items-center gap-2 text-sm"><Check /> Mark done <Copy className="ml-4" /> Copy URL</div>
    </div>
  }
] as const

export function ScenarioShowcase() {
  const [active, setActive] = useState<ScenarioId>('smart-links')
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  function navigate(event: KeyboardEvent, index: number) {
    const count = scenarios.length
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % count, ArrowLeft: (index + count - 1) % count,
      Home: 0, End: count - 1
    }
    const next = keys[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(scenarios[next].id)
    tabs.current[next]?.focus()
  }
  return (
    <section className="layout landing-section" id="scenarios" aria-labelledby="features-heading">
      <h2 id="features-heading">Built for everyday research.</h2>
      <div role="tablist" aria-label="Features" className="feature-tabs">
        {scenarios.map(({ id, label }, index) => (
          <button key={id} ref={node => { tabs.current[index] = node }}
            id={'tab-' + id} role="tab" aria-controls={'preview-' + id}
            aria-selected={id === active} tabIndex={id === active ? 0 : -1}
            onClick={() => setActive(id)} onKeyDown={event => navigate(event, index)}>
            {label}
          </button>
        ))}
      </div>
      <div className="feature-stage">
        {scenarios.map(({ id, title, body, preview }) => (
          <div key={id} role="tabpanel" id={'preview-' + id} tabIndex={0}
            aria-labelledby={'tab-' + id} aria-hidden={id !== active} inert={id !== active}>
            <div><h3>{title}</h3><p>{body}</p></div>
            <div className="feature-example">{preview}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
