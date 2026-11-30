import Pipeline from "@/components/sketch/pipeline"
import Konami, { KonamiHint } from "@/components/sketch/konami"
import Experience from "@/components/sketch/experience"
import SideNav, { type NavItem } from "@/components/sketch/sidenav"
import { BrowserFrame, PhoneFrame } from "@/components/sketch/frames"
import { Arrow, Circle, Doodle, Note, Underline } from "@/components/sketch/marks"
import { about, experience, impact, offHours, person, projects, showcase, stack } from "@/content/site"

const NAV: NavItem[] = [
  { id: "pipeline", n: "01", label: "Pipeline" },
  { id: "impact", n: "02", label: "Impact" },
  { id: "work", n: "03", label: "Work" },
  { id: "experience", n: "04", label: "Experience" },
  { id: "stack", n: "05", label: "Stack" },
  { id: "about", n: "06", label: "About" },
  { id: "contact", n: "07", label: "Contact" },
]

function SectionHead({ id }: { id: string }) {
  const item = NAV.find((n) => n.id === id)
  const titles: Record<string, string> = {
    pipeline: "What I build, in one picture",
    impact: "Impact",
    work: "Selected work",
    experience: "Experience",
    stack: "Stack",
    about: "How I think through problems",
    contact: "Contact",
  }
  return (
    <h2 className="section-head" id={id}>
      {item && <span className="section-num">{item.n}</span>}
      {titles[id] ?? id}
    </h2>
  )
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      {/* compact bar for small screens; the sidebar takes over on desktop */}
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#top" className="topbar-name">
            O. Bensaidi
          </a>
          <nav aria-label="Sections" className="topbar-nav">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn btn-small" href={person.cv} download="Oussama_Bensaidi_CV_EN.pdf">
            CV <span aria-hidden="true">↓</span>
          </a>
        </div>
      </header>

      <div className="shell">
        {/* ---------- Sidebar: who, what, where to go ---------- */}
        <aside className="side" id="top" aria-labelledby="hero-name">
          <div className="side-inner">
            <div className="titleblock" aria-hidden="true">
              <span>Sheet 01</span>
              <span>Portfolio</span>
              <span>Rev. 2026</span>
            </div>

            <div className="side-hero draw-on-load">
              <h1 id="hero-name" className="hero-name">
                {person.name}
              </h1>
              <p className="hero-role">
                <span className="hero-role-title">
                  {person.title}
                  <Underline className="hero-underline" />
                </span>
                <span className="hero-role-stack">{person.stackLine}</span>
              </p>
              <p className="hero-note-line" aria-hidden="true">
                <Arrow dir="up-right" className="hero-arrow" />
                <Note className="hero-note">
                  currently: AI agentic dev
                  <br />@ VMG Conseil
                </Note>
              </p>
              <p className="sr-only">Currently AI Agentic Developer at VMG Conseil.</p>
              <p className="hero-pitch">{person.pitch}</p>
            </div>

            <SideNav items={NAV} />

            <div className="side-actions">
              <div className="hero-actions">
                <a className="btn" href={`mailto:${person.email}`}>
                  {person.email}
                </a>
                <a className="btn btn-ghost" href={person.cv} download="Oussama_Bensaidi_CV_EN.pdf">
                  Download CV
                </a>
              </div>
              <p className="cv-langs">
                CV also in{" "}
                {person.cvs
                  .filter((c) => c.lang !== "EN")
                  .map((c, i) => (
                    <span key={c.lang}>
                      {i > 0 && " · "}
                      <a href={c.href} download={`Oussama_Bensaidi_CV_${c.lang}.pdf`} hrefLang={c.lang.toLowerCase()} lang={c.lang.toLowerCase()}>
                        {c.label}
                      </a>
                    </span>
                  ))}
              </p>
              <p className="side-social">
                <a href={person.github} target="_blank" rel="noopener noreferrer">
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </p>
            </div>
          </div>
        </aside>

        <main id="main" className="content">
          {/* ---------- Showcase: real product in device frames ---------- */}
          <section className="showcase" aria-label={`Featured project: ${showcase.project}`}>
            <div className="showcase-stage">
              <BrowserFrame url={showcase.url} {...showcase.desktop} eager className="showcase-desktop" />
              <PhoneFrame {...showcase.mobile} eager className="showcase-phone" />
              <div className="showcase-note draw-on-load" aria-hidden="true">
                <Note>live in production, built end to end</Note>
                <Arrow dir="down-right" className="showcase-arrow" />
              </div>
            </div>
            <p className="showcase-caption">
              <span className="showcase-label">Featured</span>
              <a href={showcase.href}>
                {showcase.project}: delivery platform for a Tangier transport company <span aria-hidden="true">→</span>
              </a>
            </p>
          </section>

          {/* ---------- Pipeline ---------- */}
          <section className="section" aria-labelledby="pipeline">
            <SectionHead id="pipeline" />
            <Pipeline />
          </section>

          {/* ---------- Impact ---------- */}
          <section className="section" aria-labelledby="impact">
            <SectionHead id="impact" />
            <ul className="impact">
              {impact.map((m, i) => (
                <li key={m.label} className="impact-item" data-reveal>
                  <p className="impact-figure">
                    {m.before && (
                      <>
                        <s className="impact-before">
                          <span className="sr-only">from </span>
                          {m.before}
                        </s>
                        <span className="impact-arrow" aria-hidden="true">
                          →
                        </span>
                        <span className="sr-only"> to </span>
                      </>
                    )}
                    <span className="impact-after">
                      {m.after}
                      {i === 0 ? <Circle className="impact-circle" /> : <Underline className="impact-underline" />}
                    </span>
                  </p>
                  <p className="impact-label">{m.label}</p>
                  <Note className="impact-note">{m.note}</Note>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- Work ---------- */}
          <section className="section" aria-labelledby="work">
            <SectionHead id="work" />
            <p className="section-lede">Some client names are left out on purpose.</p>
            <ol className="work">
              {projects.map((p, i) => (
                <li key={p.id} className={`sheet${p.images?.length ? " sheet-wide" : ""}`} data-reveal>
                  <article aria-labelledby={`p-${p.id}`}>
                    <div className="sheet-head">
                      <span>DWG {String(i + 1).padStart(2, "0")}</span>
                      <span>{p.kind}</span>
                    </div>
                    {p.images && p.images.length > 0 && (
                      <div className="sheet-frames">
                        {p.images.map((im) => (
                          <BrowserFrame key={im.src} {...im} />
                        ))}
                      </div>
                    )}
                    <div className="sheet-text">
                      <h3 id={`p-${p.id}`} className="sheet-title">
                        {p.title}
                      </h3>
                      <p className="sheet-summary">{p.summary}</p>
                      <ul className="sheet-points">
                        {p.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                      <div className="sheet-foot">
                        {p.stack.length > 0 && (
                          <ul className="chips" aria-label="Stack">
                            {p.stack.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ul>
                        )}
                        {p.result && <Note className="sheet-result">{p.result}</Note>}
                        {p.url && (
                          <a className="sheet-link" href={p.url} target="_blank" rel="noopener noreferrer">
                            Visit live site <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- Experience ---------- */}
          <section className="section" aria-labelledby="experience">
            <SectionHead id="experience" />
            <p className="section-lede">Four levels so far. Open any of them for the full story.</p>
            <Experience jobs={experience} />
          </section>

          {/* ---------- Stack ---------- */}
          <section className="section" aria-labelledby="stack">
            <SectionHead id="stack" />
            <div className="stack" data-reveal>
              {stack.map((g) => (
                <div key={g.group} className="stack-group">
                  <h3 className="stack-title">{g.group}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- About + off hours ---------- */}
          <section className="section" aria-labelledby="about">
            <SectionHead id="about" />
            <div className="about" data-reveal>
              <p className="about-text">{about}</p>
              <figure className="polaroid">
                <img src="/images/portrait.webp" width={560} height={700} alt="Oussama Bensaidi smiling on a balcony by the sea" loading="lazy" decoding="async" />
                <Note className="polaroid-note">that&apos;s me</Note>
              </figure>
            </div>
            <h3 className="subhead">Off hours</h3>
            <ul className="offhours" data-reveal>
              {offHours.map((o) => (
                <li key={o.id}>
                  <Doodle name={o.id} />
                  <span>{o.label}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- Contact ---------- */}
          <section className="section contact" aria-labelledby="contact">
            <SectionHead id="contact" />
            <p className="contact-lede">Hiring for a full-stack or automation role? Email is the fastest way to reach me.</p>
            <p className="contact-email">
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </p>
            <div className="hero-actions">
              <a className="btn btn-ghost" href={person.linkedin} rel="noopener noreferrer" target="_blank">
                LinkedIn
              </a>
              <a className="btn btn-ghost" href={person.github} rel="noopener noreferrer" target="_blank">
                GitHub
              </a>
              {person.cvs.map((c) => (
                <a key={c.lang} className="btn btn-ghost" href={c.href} download={`Oussama_Bensaidi_CV_${c.lang}.pdf`} hrefLang={c.lang.toLowerCase()}>
                  CV {c.lang}
                </a>
              ))}
            </div>
            <dl className="contact-meta">
              <div>
                <dt>Based in</dt>
                <dd>{person.location}</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{person.languages}</dd>
              </div>
            </dl>
          </section>

          <footer className="footer">
            <span>
              © {new Date().getFullYear()} {person.name}. Designed and built by hand.
            </span>
            <KonamiHint />
          </footer>
        </main>
      </div>

      <Konami />
    </>
  )
}
