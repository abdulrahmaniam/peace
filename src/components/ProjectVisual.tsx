import type { CSSProperties } from 'react'

type Props = {
  id: string
  accent: string
}

export function ProjectVisual({ id, accent }: Props) {
  const style = { '--accent': accent } as CSSProperties

  if (id === 'peace-projection') {
    return (
      <div className="project-visual peace-visual" style={style} aria-hidden="true">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="peace-core">
          <span>faith</span>
          <strong>FOCUS</strong>
          <span>freedom</span>
        </div>
        <span className="floating-word word-one">the feed</span>
        <span className="floating-word word-two">the noise</span>
        <span className="floating-word word-three">the way out</span>
      </div>
    )
  }

  if (id === 'opinion-poll') {
    return (
      <div className="project-visual poll-visual" style={style} aria-hidden="true">
        <div className="poll-window">
          <div className="window-bar"><i /><i /><i /><span>opinion / new survey</span></div>
          <div className="prompt-line">Describe what you need...</div>
          <div className="question-row"><b>01</b><span /><em /></div>
          <div className="question-row"><b>02</b><span /><em /></div>
          <div className="question-row"><b>03</b><span /><em /></div>
        </div>
        <div className="ai-pill">AI · structure ready</div>
      </div>
    )
  }

  if (id === 'dynamic-geek') {
    return (
      <div className="project-visual dynamic-visual" style={style} aria-hidden="true">
        <div className="dg-grid" />
        <div className="dg-mark">DG</div>
        <div className="signal signal-one" />
        <div className="signal signal-two" />
        <div className="maintenance-pill"><i /> evolving quietly</div>
      </div>
    )
  }

  return (
    <div className={`project-visual lab-visual visual-${id}`} style={style} aria-hidden="true">
      <div className="lab-glyph">{id.slice(0, 2).toUpperCase()}</div>
      <div className="lab-line line-a" />
      <div className="lab-line line-b" />
      <div className="lab-node node-a" />
      <div className="lab-node node-b" />
    </div>
  )
}
