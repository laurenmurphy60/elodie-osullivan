import ParallaxHero from "./components/ParallaxHero";
import MobileMenu from "./components/MobileMenu";
import { site, sponsors, featuredReel, reels, resumeIntro, timeline, stats, press } from "./content";

const Label = ({ children }) => <p className="label">– {children}</p>;

function Video({ embed, title }) {
  if (embed) return <iframe src={embed} title={title} loading="lazy" allowFullScreen allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" />;
  return <div className="video-empty">Video coming soon</div>;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <div className="top-band">
        <section id="top" className="hero">
          <ParallaxHero video={site.heroVideo} poster={site.heroPoster} mobileVideo={site.heroVideoMobile} mobilePoster={site.heroPosterMobile} alt={site.heroAlt} />
          <div className="hero-shade" />
          <nav className="hero-nav">
            <a href="#top" className="brand">{site.name}</a>
            <div className="nav-links">
              <a href="#highlights">Highlights</a>
              <a href="#resume">Resume</a>
              <a href="#media">Media</a>
              <a href="#contact" className="pill pill-light">Contact →</a>
            </div>
            <MobileMenu links={[["#highlights", "Highlights"], ["#resume", "Resume"], ["#media", "Media"], ["#contact", "Contact"]]} />
          </nav>
          <div className="hero-copy">
            <h1 className="label">– {site.name}</h1>
            <p className="hero-intro">
              {site.intro} <span className="underline">{site.introUnderline}</span>.
            </p>
          </div>
        </section>

        <section id="sponsors" className="sponsors" aria-labelledby="sponsors-title">
          <p id="sponsors-title" className="label">Support &amp; sponsors</p>
          <div className="logo-grid">
            {sponsors.map((s, i) =>
              s.logo ? (
                <a key={i} className="logo" href={s.url || "#"} target="_blank" rel="noopener noreferrer">
                  <img src={s.logo} alt={s.name} />
                </a>
              ) : (
                <div key={i} className="logo logo-empty">Sponsor logo</div>
              )
            )}
          </div>
        </section>
      </div>

      <main id="main">
        <section id="highlights" className="wrap section">
          <div className="section-head">
            <div><Label>Highlights</Label><h2>International highlights</h2></div>
          </div>
          <div className="reel-grid">
            <article className="reel-featured">
              {featuredReel.embed ? (
                <Video embed={featuredReel.embed} title={featuredReel.title} />
              ) : (
                <>
                  <p className="label label-faint">{featuredReel.meta}</p>
                  <div className="reel-featured-foot">
                    <h3>{featuredReel.title}</h3>
                    <span className="pill pill-accent">▶ Play reel</span>
                  </div>
                </>
              )}
            </article>
            {reels.map((r) => (
              <article key={r.title} className="reel">
                <div className="reel-frame"><Video embed={r.embed} title={r.title} /></div>
                <div className="reel-foot"><h3>{r.title}</h3><span className="pill">{r.year} →</span></div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap contact">
          <div className="contact-row">
            <div className="contact-label"><Label>Get in touch</Label></div>
            <h2>For recruiting, sponsorship, media or coaching enquiries, please reach out directly</h2>
            <div>
              <p className="label label-muted">Email</p>
              <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>
        </section>

        <section id="resume" className="resume">
          <div className="wrap section">
            <Label>Baseball resume</Label>
            <h2>On the field.</h2>
            <p className="resume-intro">{resumeIntro}</p>

            <h3 className="sub">The journey</h3>
            <div className="timeline">
              {timeline.map((t, i) => (
                <div key={i} className="tl-row">
                  <p className="tl-years">{t.years}</p>
                  <h4>{t.team}</h4>
                  <p className="tl-note">{t.note}</p>
                  <span className="tl-tag">{t.country}</span>
                </div>
              ))}
            </div>

            <div className="stats">
              {stats.map((s) => (
                <div key={s.label} className="stat"><p className="stat-value">{s.value}</p><p>{s.label}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="media" className="wrap section">
          <Label>In the media</Label>
          <h2 className="media-title">Press &amp; podcasts.</h2>
          <div className="press">
            {press.map((p, i) => (
              <a key={i} className="press-row" href={p.url} target="_blank" rel="noopener noreferrer">
                <p className="press-meta">{p.meta}</p>
                <div className="press-body"><h4>{p.title}</h4><p>{p.source}</p></div>
                <span className="pill">Read →</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-card">
          <p className="copyright">© {new Date().getFullYear()} {site.name}</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.instagramUrl}>{site.instagram}</a>
        </div>
      </footer>
      <div className="bottom-band" aria-hidden="true" />
    </>
  );
}
