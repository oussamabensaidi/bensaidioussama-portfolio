"use client"

import { useEffect, useRef, useState } from "react"
import { pipelineStages } from "@/content/site"

/**
 * Hero animation: documents flowing through the pipeline. Unresolved documents
 * drop into a human-review lane.
 *
 * - Server-rendered as a static frame (that is also the reduced-motion view).
 * - Two geometries (wide / narrow) rendered side by side; CSS shows one, and only
 *   the visible one runs its animation loop.
 * - The loop writes transforms straight to the DOM (no React re-render per frame),
 *   pauses when off-screen or when the tab is hidden, and can be paused by the user.
 */

type Pt = { x: number; y: number }
type Layout = {
  key: "wide" | "narrow"
  w: number
  h: number
  box: { w: number; h: number }
  stages: Pt[]
  start: Pt
  end: Pt
  review: Pt // centre of the human-review tray
  reviewBox: { w: number; h: number }
  /** path from a stage centre to the review tray */
  dropPath: (s: Pt) => Pt[]
}

const WIDE: Layout = {
  key: "wide",
  w: 1000,
  h: 330,
  box: { w: 138, h: 66 },
  stages: [0, 1, 2, 3, 4, 5].map((i) => ({ x: 84 + i * 166, y: 110 })),
  start: { x: -20, y: 110 },
  end: { x: 1020, y: 110 },
  review: { x: 832, y: 262 },
  reviewBox: { w: 190, h: 62 },
  dropPath: (s) => [s, { x: s.x, y: 262 }, { x: 832, y: 262 }],
}

const NARROW: Layout = {
  key: "narrow",
  w: 360,
  h: 560,
  box: { w: 168, h: 50 },
  stages: [0, 1, 2, 3, 4, 5].map((i) => ({ x: 112, y: 40 + i * 82 })),
  start: { x: 112, y: -20 },
  end: { x: 112, y: 580 },
  review: { x: 296, y: 470 },
  reviewBox: { w: 118, h: 56 },
  dropPath: (s) => [s, { x: 296, y: s.y }, { x: 296, y: 470 }],
}

// Which stage (index) a document fails at; null = resolved and routed.
// identify = 3, verify = 4. Roughly one in four needs a human.
const FATES: (number | null)[] = [null, null, 3, null, null, null, 4, null, null, 3, null, null]

const POOL = 7
const SPEED = 150 // viewBox units per second
const SPAWN_EVERY = 1.25 // seconds

function len(a: Pt, b: Pt) {
  return Math.hypot(b.x - a.x, b.y - a.y)
}

function pointAt(path: Pt[], d: number): Pt | null {
  for (let i = 1; i < path.length; i++) {
    const l = len(path[i - 1], path[i])
    if (d <= l) {
      const t = d / l
      return { x: path[i - 1].x + (path[i].x - path[i - 1].x) * t, y: path[i - 1].y + (path[i].y - path[i - 1].y) * t }
    }
    d -= l
  }
  return null
}

function pathFor(L: Layout, fate: number | null): Pt[] {
  if (fate === null) return [L.start, ...L.stages, L.end]
  return [L.start, ...L.stages.slice(0, fate + 1), ...L.dropPath(L.stages[fate]).slice(1)]
}

function pathLength(p: Pt[]) {
  let t = 0
  for (let i = 1; i < p.length; i++) t += len(p[i - 1], p[i])
  return t
}

/** Static positions for the server render / reduced motion: a believable snapshot. */
function staticDocs(L: Layout) {
  const s = L.stages
  const mid = (a: Pt, b: Pt, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
  return [
    { p: mid(s[0], s[1], 0.5), flagged: false },
    { p: mid(s[2], s[3], 0.45), flagged: false },
    { p: mid(s[4], s[5], 0.55), flagged: false },
    L.key === "wide"
      ? { p: { x: L.review.x - L.reviewBox.w / 2 - 34, y: L.review.y }, flagged: true }
      : { p: { x: L.review.x, y: L.review.y - L.reviewBox.h / 2 - 26 }, flagged: true },
  ]
}

function Doc({ flagged = false }: { flagged?: boolean }) {
  return (
    <g className={`pl-doc${flagged ? " is-flagged" : ""}`}>
      <path className="pl-doc-sheet" d="M-10 -13 H5 L10 -8 V13 H-10 Z" />
      <path className="pl-doc-fold" d="M5 -13 V-8 H10" />
      <path className="pl-doc-lines" d="M-6 -5 H5 M-6 0 H6 M-6 5 H2" />
      <text className="pl-doc-q" x="0" y="4" textAnchor="middle">
        ?
      </text>
    </g>
  )
}

function Diagram({ L, running }: { L: Layout; running: boolean }) {
  const docRefs = useRef<(SVGGElement | null)[]>([])
  const stageRefs = useRef<(SVGGElement | null)[]>([])
  const reviewRef = useRef<SVGGElement | null>(null)
  const countRef = useRef<SVGTSpanElement | null>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    if (!running) {
      setAnimating(false)
      return
    }
    const svg = svgRef.current
    if (!svg) return
    // which variant is visible is decided by a CSS container query on the frame
    const shown = () => svg.getClientRects().length > 0
    let visible = true
    let raf = 0
    let last = 0
    let clock = 0
    let nextSpawn = 0
    let fateIdx = 0
    let reviewCount = 0

    type Live = { path: Pt[]; total: number; d: number; fate: number | null; flagged: boolean } | null
    const docs: Live[] = Array.from({ length: POOL }, () => null)

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) kick()
    })
    io.observe(svg)

    const onVis = () => {
      if (!document.hidden) kick()
    }
    document.addEventListener("visibilitychange", onVis)
    const ro = new ResizeObserver(() => kick())
    if (svg.parentElement) ro.observe(svg.parentElement)

    function kick() {
      if (!raf && visible && !document.hidden && shown()) {
        last = 0
        raf = requestAnimationFrame(frame)
      }
    }

    function frame(now: number) {
      raf = 0
      if (!visible || document.hidden || !shown()) return
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      clock += dt

      if (clock >= nextSpawn) {
        const slot = docs.findIndex((d) => d === null)
        if (slot >= 0) {
          const fate = FATES[fateIdx++ % FATES.length]
          const path = pathFor(L, fate)
          docs[slot] = { path, total: pathLength(path), d: 0, fate, flagged: false }
        }
        nextSpawn = clock + SPAWN_EVERY
      }

      const active = new Array(L.stages.length).fill(false)
      docs.forEach((doc, i) => {
        const el = docRefs.current[i]
        if (!el) return
        if (!doc) {
          el.style.opacity = "0"
          return
        }
        doc.d += SPEED * dt
        const p = pointAt(doc.path, doc.d)
        if (!p) {
          if (doc.fate !== null) {
            reviewCount++
            if (countRef.current) countRef.current.textContent = String(reviewCount)
            reviewRef.current?.classList.remove("is-hit")
            void reviewRef.current?.getBoundingClientRect()
            reviewRef.current?.classList.add("is-hit")
          }
          docs[i] = null
          el.style.opacity = "0"
          return
        }
        // flag the document once it has left the main line
        if (doc.fate !== null && !doc.flagged) {
          const s = L.stages[doc.fate]
          if (len(p, s) > 6 && (L.key === "wide" ? p.y > s.y : p.x > s.x)) {
            doc.flagged = true
            el.classList.add("is-flagged")
          }
        }
        L.stages.forEach((s, si) => {
          if (Math.abs(p.x - s.x) < L.box.w / 2 && Math.abs(p.y - s.y) < L.box.h / 2) active[si] = true
        })
        const fadeIn = Math.min(1, doc.d / 30)
        const fadeOut = doc.fate === null ? Math.min(1, (doc.total - doc.d) / 40) : 1
        el.style.opacity = String(Math.min(fadeIn, fadeOut))
        el.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`)
        if (!doc.flagged) el.classList.remove("is-flagged")
      })
      stageRefs.current.forEach((g, si) => g?.classList.toggle("is-active", active[si]))
      raf = requestAnimationFrame(frame)
    }

    setAnimating(true)
    kick()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
      ro.disconnect()
      stageRefs.current.forEach((g) => g?.classList.remove("is-active"))
      setAnimating(false)
    }
  }, [running, L])

  const statics = staticDocs(L)
  const wide = L.key === "wide"
  const reviewLanePath = wide
    ? `M${L.stages[3].x} ${L.stages[3].y + L.box.h / 2} V${L.review.y} H${L.review.x - L.reviewBox.w / 2} M${L.stages[4].x} ${L.stages[4].y + L.box.h / 2} V${L.review.y}`
    : `M${L.stages[3].x + L.box.w / 2} ${L.stages[3].y} H${L.review.x} V${L.review.y - L.reviewBox.h / 2} M${L.stages[4].x + L.box.w / 2} ${L.stages[4].y} H${L.review.x}`

  return (
    <svg
      ref={svgRef}
      className={`pl-svg pl-${L.key}${animating ? " is-animating" : ""}`}
      viewBox={`0 0 ${L.w} ${L.h}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* main line */}
      <path
        className="pl-line"
        d={wide ? `M0 ${L.stages[0].y} H${L.w}` : `M${L.stages[0].x} 0 V${L.h - 30}`}
      />
      {/* review lane */}
      <path className="pl-lane" d={reviewLanePath} />

      {/* documents: static snapshot (hidden while animating) */}
      <g className="pl-static">
        {statics.map((d, i) => (
          <g key={i} transform={`translate(${d.p.x} ${d.p.y})`}>
            <Doc flagged={d.flagged} />
          </g>
        ))}
      </g>

      {/* documents: animated pool */}
      <g className="pl-live">
        {Array.from({ length: POOL }).map((_, i) => (
          <g
            key={i}
            ref={(el) => {
              docRefs.current[i] = el
            }}
            style={{ opacity: 0 }}
          >
            <Doc />
          </g>
        ))}
      </g>
      {L.stages.map((s, i) => (
        <g
          key={pipelineStages[i].id}
          ref={(el) => {
            stageRefs.current[i] = el
          }}
          className="pl-stage"
          transform={`translate(${s.x} ${s.y})`}
        >
          <rect x={-L.box.w / 2} y={-L.box.h / 2} width={L.box.w} height={L.box.h} rx="3" />
          <text className="pl-num" x={-L.box.w / 2 + 8} y={-L.box.h / 2 + 14}>
            {String(i + 1).padStart(2, "0")}
          </text>
          <text className="pl-label" x="0" y={wide ? 5 : 3} textAnchor="middle">
            {pipelineStages[i].label}
          </text>
          <text className="pl-sub" x="0" y={wide ? 21 : 18} textAnchor="middle">
            {pipelineStages[i].sub}
          </text>
        </g>
      ))}

      {/* human review tray */}
      <g ref={reviewRef} className="pl-review" transform={`translate(${L.review.x} ${L.review.y})`}>
        <rect x={-L.reviewBox.w / 2} y={-L.reviewBox.h / 2} width={L.reviewBox.w} height={L.reviewBox.h} rx="3" />
        <text className="pl-label" x="0" y={wide ? -4 : -6} textAnchor="middle">
          Human review
        </text>
        <text className="pl-sub" x="0" y={wide ? 14 : 10} textAnchor="middle">
          {wide ? "queued: " : "queue "}
          <tspan ref={countRef}>{animating ? "0" : "1"}</tspan>
        </text>
      </g>

      {/* hand-written annotations */}
      {wide ? (
        <g className="pl-notes">
          <text className="pl-note" x="300" y="248">
            can&apos;t identify or verify?
          </text>
          <text className="pl-note" x="300" y="274">
            a person decides, not a guess
          </text>
          <path className="pl-note-stroke ink" pathLength={1} d="M520 258 C 560 262, 590 262, 640 262" />
          <path className="pl-note-stroke ink" pathLength={1} d="M628 252 L 642 262 L 628 271" />
          <text className="pl-note" x={L.stages[5].x - 40} y="40">
            ~17 s, end to end
          </text>
          <path className="pl-note-stroke ink" pathLength={1} d={`M${L.stages[5].x + 30} 48 C ${L.stages[5].x + 40} 58, ${L.stages[5].x + 34} 66, ${L.stages[5].x + 26} 72`} />
        </g>
      ) : (
        <g className="pl-notes">
          <text className="pl-note" x="218" y="304">
            not sure?
          </text>
          <text className="pl-note" x="218" y="326">
            ask a human
          </text>
        </g>
      )}

    </svg>
  )
}

export default function Pipeline() {
  const [canAnimate, setCanAnimate] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setCanAnimate(!rm.matches)
    update()
    rm.addEventListener("change", update)
    return () => rm.removeEventListener("change", update)
  }, [])

  const running = canAnimate && !paused

  return (
    <figure className="pipeline" data-reveal>
      <div className="pipeline-frame">
        <Diagram L={WIDE} running={running} />
        <Diagram L={NARROW} running={running} />
      </div>
      <figcaption className="pipeline-caption">
        <span>
          Fig. 1: Document pipeline. Each emailed document is read (handwriting included), classified, matched to a
          client, checked against their insurance file in the CRM, and routed to the right client and branch. Anything it can&apos;t resolve goes to a person.
        </span>
        {canAnimate && (
          <button type="button" className="pl-toggle" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
            {paused ? "Play animation" : "Pause animation"}
          </button>
        )}
      </figcaption>
    </figure>
  )
}
