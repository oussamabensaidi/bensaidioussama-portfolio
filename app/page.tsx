import Pipeline from "@/components/sketch/pipeline"
import Konami, { KonamiHint } from "@/components/sketch/konami"
import Experience from "@/components/sketch/experience"
import { Arrow, Circle, Doodle, Note, Underline } from "@/components/sketch/marks"
import { about, experience, impact, offHours, person, projects, stack } from "@/content/site"

function SectionHead({ n, title, id }: { n: string; title: string; id: string }) {
  return (
    <h2 className="section-head" id={id}>
      <span className="section-num">{n}</span>
      {title}
    </h2>
  )
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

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

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section className="hero wrap" id="top" aria-labelledby="hero-name">
          <div className="titleblock" aria-hidden="true">
            <span>Sheet 01</span>
            <span>Portfolio</span>
            <span>Rev. 2026</span>
            <span className="tb-hide-sm">Scale 1:1</span>
          </div>

          <div className="hero-grid">
            <div className="hero-text">
              <h1 id="hero-name" className="hero-name">
                {person.name}
              </h1>
              <p className="hero-role">
                <span className="hero-role-title">
                  {person.title}
                  <Underline className="hero-underline" />
                </span>
                <span className="hero-role-dash"> — </span>
                <span className="hero-role-stack">{person.stackLine}</span>
              </p>
              <p className="hero-pitch">{person.pitch}</p>
              <div className="hero-actions">
                <a className="btn" href={`mailto:${person.email}`}>
                  {person.email}
                </a>
                <a className="btn btn-ghost" href={person.cv} download="Oussama_Bensaidi_CV_EN.pdf">
                  Download CV (PDF)
                </a>
              </div>
              <p className="cv-langs">
                Also in{" "}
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
            </div>

            <div className="hero-aside" aria-hidden="true">
              <Arrow dir="down-left" className="hero-arrow" />
              <Note className="hero-note">
                currently: AI agentic dev
                <br />
                @ VMG Conseil
              </Note>
            </div>
          </div>
        </section>

        {/* ---------- Pipeline ---------- */}
        <section className="wrap section section-tight" aria-labelledby="pipeline">
          <SectionHead n="01" title="What I build, in one picture" id="pipeline" />
          <Pipeline />
        </section>

        {/* ---------- Impact ---------- */}
        <section className="wrap section" aria-labelledby="impact">
          <SectionHead n="02" title="Impact" id="impact" />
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
                    {i === 0 && <Circle className="impact-circle" />}
                  </span>
                </p>
                <p className="impact-label">{m.label}</p>
                <Note className="impact-note">{m.note}</Note>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Work ---------- */}
        <section className="wrap section" aria-labelledby="work">
          <SectionHead n="03" title="Selected work" id="work" />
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
                    <figure className="sheet-shots">
                      <img src={p.images[0].src} alt={p.images[0].alt} width={1200} height={750} loading="lazy" decoding="async" className="sheet-shot-main" />
                      {p.images.length > 1 && (
                        <div className="sheet-shot-row">
                          {p.images.slice(1).map((im) => (
                            <img key={im.src} src={im.src} alt={im.alt} width={1200} height={750} loading="lazy" decoding="async" />
                          ))}
                        </div>
                      )}
                      <figcaption className="sr-only">{p.images.map((im) => im.caption).join(", ")}</figcaption>
                    </figure>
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
        <section className="wrap section" aria-labelledby="experience">
          <SectionHead n="04" title="Experience" id="experience" />
          <p className="section-lede">Five levels so far. Open any of them for the full story.</p>
          <Experience jobs={experience} />
        </section>

        {/* ---------- Stack ---------- */}
        <section className="wrap section" aria-labelledby="stack">
          <SectionHead n="05" title="Stack" id="stack" />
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

        {/* ---------- About ---------- */}
        <section className="wrap section" aria-labelledby="about">
          <SectionHead n="06" title="How I think through problems" id="about" />
          <div className="about" data-reveal>
            <p className="about-text">{about}</p>
            <figure className="polaroid">
              <img src="/images/portrait.webp" width={560} height={700} alt="Oussama Bensaidi smiling on a balcony by the sea" loading="lazy" decoding="async" />
              <Note className="polaroid-note">that&apos;s me</Note>
            </figure>
          </div>
        </section>

        {/* ---------- Off hours ---------- */}
        <section className="wrap section section-tight" aria-labelledby="offhours">
          <SectionHead n="07" title="Off hours" id="offhours" />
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
        <section className="wrap section contact" aria-labelledby="contact">
          <SectionHead n="08" title="Contact" id="contact" />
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
      </main>

      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} {person.name}. Designed and built by hand.</span>
        <KonamiHint />
      </footer>

      <Konami />
    </>
  )
}
