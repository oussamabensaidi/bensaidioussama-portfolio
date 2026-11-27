"use client"

import { useEffect, useRef } from "react"
import { person, playerStats } from "@/content/site"

const SEQ = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]

/**
 * Easter egg: the Konami code opens a small "player stats" card.
 * Uses the native <dialog> element for focus handling and Esc-to-close.
 * A small footer button opens it too, for touch devices.
 */
export default function Konami() {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    let i = 0
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      i = key === SEQ[i] ? i + 1 : key === SEQ[0] ? 1 : 0
      if (i === SEQ.length) {
        i = 0
        open()
      }
    }
    const open = () => {
      const d = ref.current
      if (d && !d.open) d.showModal()
    }
    const onOpenRequest = () => open()
    window.addEventListener("keydown", onKey)
    window.addEventListener("open-player-stats", onOpenRequest)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("open-player-stats", onOpenRequest)
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className="stats"
      aria-labelledby="stats-title"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close()
      }}
    >
      <div className="stats-inner">
        <p className="stats-kicker">Player 1 · cheat code accepted</p>
        <h2 id="stats-title" className="stats-name">
          {person.name}
        </h2>
        <p className="stats-class">Class: {playerStats.klass}</p>
        <ul className="stats-list">
          {playerStats.stats.map((s) => (
            <li key={s.name}>
              <span className="stats-label">{s.name}</span>
              <span className="stats-bar" role="img" aria-label={`${s.value} out of 10`}>
                {Array.from({ length: 10 }).map((_, i) => (
                  <span key={i} className={i < s.value ? "on" : ""} />
                ))}
              </span>
            </li>
          ))}
        </ul>
        <p className="stats-perks-title">Perks</p>
        <ul className="stats-perks">
          {playerStats.perks.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <form method="dialog">
          <button className="btn btn-ghost stats-close" autoFocus>
            Close <kbd>Esc</kbd>
          </button>
        </form>
      </div>
    </dialog>
  )
}

export function KonamiHint() {
  return (
    <button
      type="button"
      className="konami-hint"
      onClick={() => window.dispatchEvent(new Event("open-player-stats"))}
      aria-label="Open player stats (easter egg)"
    >
      ↑↑↓↓←→←→BA
    </button>
  )
}
