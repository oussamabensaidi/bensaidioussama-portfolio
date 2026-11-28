"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { Job } from "@/content/site"

/**
 * Experience as "levels": short, skimmable cards; clicking one opens a
 * "quest log" modal with the full story. The modal is a native <dialog>
 * (focus trap, Esc, inert background), with previous/next level navigation
 * and arrow-key support so readers keep going.
 */
export default function Experience({ jobs }: { jobs: Job[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const [index, setIndex] = useState<number | null>(null)

  const open = (i: number, opener: HTMLButtonElement) => {
    openerRef.current = opener
    setIndex(i)
    const d = dialogRef.current
    if (d && !d.open) {
      d.showModal()
      document.documentElement.classList.add("modal-open")
    }
  }

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => {
        if (i === null) return i
        const n = i + delta
        return n < 0 || n >= jobs.length ? i : n
      })
    },
    [jobs.length],
  )

  // reset scroll to top when switching level inside the modal
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 })
  }, [index])

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    const onClose = () => {
      document.documentElement.classList.remove("modal-open")
      openerRef.current?.focus()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1)
      if (e.key === "ArrowLeft") go(-1)
    }
    d.addEventListener("close", onClose)
    d.addEventListener("keydown", onKey)
    return () => {
      d.removeEventListener("close", onClose)
      d.removeEventListener("keydown", onKey)
    }
  }, [go])

  const job = index === null ? null : jobs[index]
  const prev = index !== null && index > 0 ? jobs[index - 1] : null
  const next = index !== null && index < jobs.length - 1 ? jobs[index + 1] : null

  return (
    <>
      <ol className="levels">
        {jobs.map((j, i) => (
          <li key={j.id} className={`level${j.current ? " level-current" : ""}`} data-reveal>
            <button
              type="button"
              className="level-btn"
              onClick={(e) => open(i, e.currentTarget)}
              aria-haspopup="dialog"
            >
              <span className="level-top">
                <span className="level-num">LVL {String(j.level).padStart(2, "0")}</span>
                <span className="level-period">{j.period}</span>
              </span>
              <span className="level-role">{j.role}</span>
              <span className="level-company">
                {j.company}
                {j.place ? ` · ${j.place}` : ""}
              </span>
              <span className="level-hook">{j.hook}</span>
              <span className="level-stats">
                {j.stats.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </span>
              <span className="level-open">
                Open quest log <span aria-hidden="true">→</span>
              </span>
              {j.current && <span className="level-badge note">now playing</span>}
            </button>
          </li>
        ))}
      </ol>

      <dialog
        ref={dialogRef}
        className="quest"
        aria-labelledby="quest-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close()
        }}
      >
        {job && (
          <div className="quest-sheet" key={job.id}>
            <header className="quest-head">
              <div className="quest-head-row">
                <span className="quest-lvl">
                  LVL {String(job.level).padStart(2, "0")}
                  {job.current && <span className="quest-now"> · current</span>}
                </span>
                <form method="dialog">
                  <button className="quest-close" aria-label="Close">
                    <span aria-hidden="true">×</span>
                    <kbd>Esc</kbd>
                  </button>
                </form>
              </div>
              <h3 id="quest-title" className="quest-title">
                {job.role}
              </h3>
              <p className="quest-meta">
                {job.company}
                {job.place ? ` · ${job.place}` : ""} · {job.period}
              </p>
            </header>

            <div className="quest-body" ref={bodyRef}>
              <p className="quest-hook">{job.hook}</p>

              <section className="quest-sec">
                <h4 className="quest-label">
                  <span>01</span> The setup
                </h4>
                <p>{job.setup}</p>
              </section>

              <section className="quest-sec">
                <h4 className="quest-label">
                  <span>02</span> What I built
                </h4>
                {job.built.map((g) => (
                  <div key={g.title} className="quest-group">
                    {job.built.length > 1 && <p className="quest-group-title">{g.title}</p>}
                    <ul>
                      {g.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              {job.bossFight && (
                <section className="quest-sec quest-boss">
                  <h4 className="quest-label">
                    <span>03</span> Boss fight
                  </h4>
                  <p>{job.bossFight}</p>
                </section>
              )}

              <section className="quest-sec">
                <h4 className="quest-label">
                  <span>{job.bossFight ? "04" : "03"}</span> Loot
                </h4>
                <ul className="quest-loot">
                  {job.loot.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </section>

              {job.lesson && (
                <blockquote className="quest-lesson">
                  <p>{job.lesson}</p>
                </blockquote>
              )}

              <ul className="chips quest-stack" aria-label="Stack">
                {job.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <nav className="quest-nav" aria-label="Other levels">
              <button type="button" onClick={() => go(-1)} disabled={!prev}>
                <span aria-hidden="true">←</span>
                <span className="quest-nav-text">
                  <small>{prev ? `LVL ${String(prev.level).padStart(2, "0")}` : "Latest"}</small>
                  {prev ? prev.company : "You're at the top"}
                </span>
              </button>
              <button type="button" onClick={() => go(1)} disabled={!next}>
                <span className="quest-nav-text quest-nav-right">
                  <small>{next ? `LVL ${String(next.level).padStart(2, "0")}` : "First"}</small>
                  {next ? next.company : "Where it started"}
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </nav>
          </div>
        )}
      </dialog>
    </>
  )
}
