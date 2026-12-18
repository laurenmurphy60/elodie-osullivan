import ParallaxHero from "./components/ParallaxHero";
import { site, videos, profile, experience, numbers, timeline, highlights, press } from "./content";

function SectionHead({ num, kicker, title, children }) {
  return (
    <header className="section-head">
      <p className="kicker"><span>{num}</span> {kicker}</p>
      <h2>{title}<span className="dot">.</span></h2>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand">{site.name}</a>
          <div className="nav-links">
            <a href="#highlights">Highlights</a>
            <a href="#resume">Resume</a>
            <a href="#media">Media</a>
            <a href="#contact" className="btn btn-orange btn-sm">Get in touch</a>
          </div>
        </div>
      </nav>

      <ParallaxHero image={site.heroImage} name={site.name} tagline={site.tagline} intro={site.intro} />

      <main id="main">
        <section id="highlights" className="section">
          <div className="container">
            <SectionHead num="01" kicker="Highlights" title="Watch her play">
              Highlight reels from the field. New footage added each season.
            </SectionHead>
            <div className="video-grid">
              {videos.map((v, i) => (
                <article className={`video-card${i === 0 ? " featured" : ""}`} key={i}>
                  <div className="video-frame">
                    {v.embed ? (
                      <iframe src={v.embed} title={v.title} loading="lazy" allowFullScreen
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" />
                    ) : (
                      <div className="video-placeholder"><span className="play" aria-hidden="true" />Video coming soon</div>
                    )}
                  </div>
                  <h3>{v.title}</h3>
                  <p className="muted">{v.meta}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="resume" className="section section-white">
          <div className="container">
            <SectionHead num="02" kicker="Baseball resume" title="On the field">
              [A short paragraph on her playing career so far — where she has played and what she brings to a team.]
            </SectionHead>

            <div className="resume-top">
              <dl className="profile">
                {profile.map((p) => (
                  <div key={p.label}><dt>{p.label}</dt><dd>{p.value}</dd></div>
                ))}
              </dl>
              <div>
                <h3 className="sub">Professional experience</h3>
                <ul className="experience">
                  {experience.map((e) => (
                    <li key={e.country}><span className="tag">{e.country}</span>{e.teams}</li>
                  ))}
                </ul>
                <h3 className="sub">Career numbers</h3>
                <div className="numbers">
                  {numbers.map((n) => (
                    <div key={n.label}><strong>{n.value}</strong><span>{n.label}</span></div>
                  ))}
                </div>
              </div>
            </div>

            <h3 className="sub sub-lg">The journey</h3>
            <ol className="timeline">
              {timeline.map((t, i) => (
                <li key={i}>
                  <p className="tl-meta">{t.years} · <span>{t.country}</span></p>
                  <h4>{t.team}</h4>
                  {t.note && <p className="muted">{t.note}</p>}
                </li>
              ))}
            </ol>

            <h3 className="sub sub-lg">Career highlights</h3>
            <div className="highlight-grid">
              {highlights.map((h, i) => (
                <article key={i} className="highlight">
                  <span className="badge">{h.badge}</span>
                  <h4>{h.title}</h4>
                  <p className="muted">{h.sub}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="media" className="section">
          <div className="container">
            <SectionHead num="03" kicker="In the media" title="Press & podcasts" />
            <div className="press-list">
              {press.map((p, i) => (
                <a key={i} className="press" href={p.url} target="_blank" rel="noopener noreferrer">
                  <span className="tag">{p.type}</span>
                  <div>
                    <h4>{p.title}</h4>
                    <p className="muted small">{p.source}</p>
                    <p>{p.blurb}</p>
                  </div>
                  <span className="arrow" aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="container footer-inner">
          <div>
            <p className="brand brand-lg">{site.name}</p>
            <p>{site.tagline}. Always working towards the next level.</p>
          </div>
          <div>
            <h2>Enquiries</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div>
            <h2>Social</h2>
            <a href={site.instagramUrl}>{site.instagram}</a>
          </div>
        </div>
        <p className="container copyright">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </footer>
    </>
  );
}
