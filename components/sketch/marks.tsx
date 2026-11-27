/**
 * Hand-drawn annotation marks: deliberately imperfect strokes, drawn in the
 * annotation ("pencil") colour. Every path uses pathLength=1 so the scroll-reveal
 * can draw it in with a dash-offset transition.
 */
import type { CSSProperties, ReactNode } from "react"

type MarkProps = { className?: string; style?: CSSProperties }

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  pathLength: 1,
  className: "ink",
}

/** Loose oval drawn around a word or number. Position it absolutely over the target. */
export function Circle({ className = "", style }: MarkProps) {
  return (
    <svg className={`mark ${className}`} style={style} viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
      <path
        {...strokeProps}
        vectorEffect="non-scaling-stroke"
        d="M112 8 C 60 4, 10 14, 8 40 C 6 66, 62 76, 110 73 C 160 70, 194 58, 192 36 C 190 14, 150 4, 96 9 C 80 11, 70 14, 64 17"
      />
    </svg>
  )
}

/** Wobbly underline. */
export function Underline({ className = "", style }: MarkProps) {
  return (
    <svg className={`mark ${className}`} style={style} viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
      <path {...strokeProps} vectorEffect="non-scaling-stroke" d="M3 9 C 40 5, 90 4, 130 7 C 160 9, 180 6, 197 4" />
    </svg>
  )
}

/** Curved arrow. `dir` sets which way the head points. */
export function Arrow({ className = "", style, dir = "down-left" }: MarkProps & { dir?: "down-left" | "down-right" | "left" | "up-right" }) {
  const paths: Record<string, { body: string; head: string }> = {
    "down-left": { body: "M92 6 C 70 10, 40 22, 22 52", head: "M10 40 L 21 54 L 34 46" },
    "down-right": { body: "M8 6 C 30 10, 60 22, 78 52", head: "M66 46 L 79 54 L 90 40" },
    left: { body: "M94 30 C 70 18, 40 20, 14 32", head: "M26 20 L 12 33 L 28 42" },
    "up-right": { body: "M8 54 C 28 50, 58 38, 80 10", head: "M66 12 L 81 8 L 84 24" },
  }
  const p = paths[dir]
  return (
    <svg className={`mark ${className}`} style={style} viewBox="0 0 100 60" aria-hidden="true">
      <path {...strokeProps} d={p.body} />
      <path {...strokeProps} d={p.head} />
    </svg>
  )
}

/** Handwritten note, in the annotation font and colour. */
export function Note({ children, className = "", style }: { children: ReactNode } & MarkProps) {
  return (
    <span className={`note ${className}`} style={style}>
      {children}
    </span>
  )
}

/** Small doodles for the off-hours strip. Single-weight line drawings. */
export function Doodle({ name }: { name: "drawing" | "guitar" | "training" | "philosophy" | "games" }) {
  const common = { ...strokeProps, strokeWidth: 2 }
  return (
    <svg className="doodle" viewBox="0 0 64 64" aria-hidden="true">
      {name === "drawing" && (
        <>
          <path {...common} d="M14 50 L 44 12 L 52 18 L 22 56 L 12 58 Z" />
          <path {...common} d="M40 17 L 48 23" />
          <path {...common} d="M8 60 C 20 57, 34 61, 56 58" />
        </>
      )}
      {name === "guitar" && (
        <>
          <path
            {...common}
            d="M26 30 C 18 26, 8 32, 10 42 C 8 50, 14 58, 24 56 C 32 58, 38 52, 36 44 C 40 40, 38 32, 32 32 C 30 31, 28 31, 26 30 Z"
          />
          <circle {...common} cx="24" cy="44" r="4" />
          <path {...common} d="M30 38 L 52 12" />
          <path {...common} d="M50 8 L 58 12 L 54 18 L 49 14" />
        </>
      )}
      {name === "training" && (
        <>
          <path {...common} d="M14 32 L 50 32" />
          <path {...common} d="M10 22 L 10 42 M 16 18 L 16 46" />
          <path {...common} d="M48 18 L 48 46 M 54 22 L 54 42" />
        </>
      )}
      {name === "philosophy" && (
        <>
          <path {...common} d="M8 18 C 18 14, 26 16, 32 22 C 38 16, 46 14, 56 18 L 56 50 C 46 46, 38 48, 32 54 C 26 48, 18 46, 8 50 Z" />
          <path {...common} d="M32 22 L 32 54" />
          <path {...common} d="M42 8 C 46 4, 52 6, 51 10 C 50 13, 46 13, 46 17" />
          <path {...common} d="M46 21 L 46 22" />
        </>
      )}
      {name === "games" && (
        <>
          <path {...common} d="M14 24 C 26 21, 38 21, 50 24 C 58 26, 60 46, 54 48 C 48 50, 44 42, 40 40 L 24 40 C 20 42, 16 50, 10 48 C 4 46, 6 26, 14 24 Z" />
          <path {...common} d="M18 30 L 18 36 M 15 33 L 21 33" />
          <circle {...common} cx="44" cy="30" r="1.6" />
          <circle {...common} cx="48" cy="35" r="1.6" />
        </>
      )}
    </svg>
  )
}
