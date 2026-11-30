/**
 * Device frames for real product screenshots: a minimal browser window and a
 * phone. Drawn in the same flat ink style as the rest of the page.
 */

type Shot = {
  src: string
  alt: string
  width: number
  height: number
  eager?: boolean
}

export function BrowserFrame({ url, className = "", ...img }: Shot & { url: string; className?: string }) {
  return (
    <figure className={`bframe ${className}`}>
      <div className="bframe-bar" aria-hidden="true">
        <span className="bframe-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="bframe-url">{url}</span>
      </div>
      <img
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading={img.eager ? "eager" : "lazy"}
        decoding="async"
        {...(img.eager ? { fetchPriority: "high" as const } : {})}
      />
    </figure>
  )
}

/** Phone frame; on hover the long screenshot scrolls inside the screen. */
export function PhoneFrame({ className = "", ...img }: Shot & { className?: string }) {
  return (
    <figure className={`pframe ${className}`}>
      <div className="pframe-screen">
        <img
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading={img.eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    </figure>
  )
}
