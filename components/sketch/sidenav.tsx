"use client"

import { useEffect, useState } from "react"

export type NavItem = { id: string; n: string; label: string }

/**
 * Section navigation for the sticky sidebar. Highlights the section currently
 * in the reading zone (middle of the viewport).
 */
export default function SideNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const targets = items
      .map((it) => document.querySelector<HTMLElement>(`section[aria-labelledby="${it.id}"]`))
      .filter((el): el is HTMLElement => !!el)
    if (!targets.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.getAttribute("aria-labelledby"))
        })
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [items])

  return (
    <nav className="sidenav" aria-label="Sections">
      <ol>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className={active === it.id ? "is-active" : undefined} aria-current={active === it.id ? "true" : undefined}>
              <span className="sidenav-n">{it.n}</span>
              <span className="sidenav-line" aria-hidden="true" />
              <span className="sidenav-label">{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
