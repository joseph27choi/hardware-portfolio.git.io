import { useState } from 'react';
import { CueCirclePreview } from './components/CueCirclePreview';
import { projects, site, type ProjectVisual } from './data/site';
import { useActiveSection } from './hooks/useActiveSection';
import styles from './App.module.css';

const sections = ['home', 'work', 'about'] as const;

function Brand() {
  return (
    <a className={styles.brand} href="#home" aria-label={`${site.name}, back to top`}>
      <span className={styles.brandMark} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span>{site.name}<span className={styles.brandDivider}> / </span>Portfolio</span>
    </a>
  );
}

function HeroVisual() {
  return (
    <div className={styles.heroVisual} aria-label="Conceptual FPGA circuit illustration" role="img">
      <div className={styles.visualTopline}><span>FPGA SYSTEMS</span><span>BUILT &amp; TESTED</span></div>
      <svg viewBox="0 0 590 490" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="circuitGradient" x1="70" y1="245" x2="520" y2="245" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5de6d3" />
            <stop offset="1" stopColor="#c9fb8b" />
          </linearGradient>
          <radialGradient id="chipFill"><stop stopColor="#20423f" /><stop offset="1" stopColor="#12272d" /></radialGradient>
        </defs>
        <g stroke="#28474d" strokeWidth="1.5">
          <path d="M50 128h122v118h87M50 196h147v50h62M50 318h140v-72h69M50 386h122V246h87" />
          <path d="M331 246h70V126h138M401 246h138M401 246v122h138" />
          <path d="M295 170V55M295 321v113" />
        </g>
        <g stroke="url(#circuitGradient)" strokeWidth="2.5" strokeLinecap="round">
          <path d="M50 196h147v50h62M331 246h70V126h138" />
          <path d="M50 318h140v-72h69M401 246h138" />
        </g>
        <g fill="#6cddd2">
          <circle cx="197" cy="246" r="4" /><circle cx="401" cy="246" r="4" /><circle cx="401" cy="126" r="4" />
          <circle cx="190" cy="246" r="2" /><circle cx="295" cy="55" r="3" /><circle cx="295" cy="434" r="3" />
        </g>
        <rect x="239" y="190" width="112" height="112" rx="12" fill="url(#chipFill)" stroke="#9deeb0" strokeWidth="2" />
        <rect x="253" y="204" width="84" height="84" rx="5" stroke="#6fcbb3" strokeDasharray="5 6" />
        <path d="M280 246h30m-15-15v30" stroke="#c9fb8b" strokeWidth="2" strokeLinecap="round" />
        <g fill="#8eb4b5" fontFamily="monospace" fontSize="11" letterSpacing="2">
          <text x="52" y="112">INPUT</text><text x="485" y="110">OUTPUT</text><text x="244" y="175">DIGITAL LOGIC</text>
        </g>
        <g fill="#86b4b3">
          <rect x="32" y="187" width="18" height="18" rx="3" /><rect x="32" y="309" width="18" height="18" rx="3" />
          <rect x="539" y="117" width="18" height="18" rx="3" /><rect x="539" y="237" width="18" height="18" rx="3" />
        </g>
      </svg>
      <div className={styles.visualBottomline}><span>IDEA</span><span>DESIGN</span><span>RESULT</span></div>
    </div>
  );
}

function ProjectArtwork({ variant }: { variant: ProjectVisual }) {
  if (variant === 'cuecircle') return <CueCirclePreview />;

  return (
    <div className={`${styles.projectArtwork} ${variant === 'signals' ? styles.signalArtwork : ''}`} aria-hidden="true">
      <div className={styles.artworkMeta}><span>PROJECT VISUAL</span><span>IMAGE SLOT</span></div>
      {variant === 'modules' ? (
        <svg viewBox="0 0 560 390" fill="none">
          <g stroke="#5a8f87" strokeWidth="2">
            <path d="M72 144h95m0 0v98h77m-77-98v-52h77M315 195h88m0 0v-82h84m-84 82v82h84" />
            <path d="M72 242h172M315 195h172" strokeDasharray="6 8" />
          </g>
          <g fill="#173a38" stroke="#83d9bd" strokeWidth="2">
            <rect x="44" y="120" width="64" height="48" rx="5" /><rect x="44" y="218" width="64" height="48" rx="5" />
            <rect x="244" y="144" width="72" height="102" rx="6" /><rect x="453" y="88" width="64" height="48" rx="5" /><rect x="453" y="253" width="64" height="48" rx="5" />
          </g>
          <path d="M267 195h25m-12-13v26" stroke="#d5fa91" strokeWidth="2" />
          <g fill="#d5fa91"><circle cx="167" cy="144" r="4" /><circle cx="403" cy="195" r="4" /></g>
        </svg>
      ) : (
        <svg viewBox="0 0 560 390" fill="none">
          <g stroke="#7195a7" strokeWidth="1"><path d="M55 100h450M55 150h450M55 200h450M55 250h450M55 300h450" strokeDasharray="4 8" /></g>
          <path d="M55 245h59v-88h72v88h69v-88h72v88h70v-88h68v88h40" stroke="#b2e2ed" strokeWidth="3" strokeLinejoin="round" />
          <path d="M55 245h59v-88h72v88h69v-88h72v88h70v-88h68v88h40" stroke="#b2e2ed" strokeWidth="12" strokeLinejoin="round" opacity=".08" />
          <g fill="#c9fb8b"><circle cx="114" cy="157" r="5" /><circle cx="255" cy="245" r="5" /><circle cx="397" cy="157" r="5" /></g>
          <g fill="#91afbb" fontFamily="monospace" fontSize="12" letterSpacing="2"><text x="55" y="82">SIGNAL IN</text><text x="422" y="82">SIGNAL OUT</text></g>
        </svg>
      )}
      <div className={styles.artworkPrompt}><span>+</span><span>Add your project image</span></div>
    </div>
  );
}

function App() {
  const activeSection = useActiveSection(sections);
  const [activeProjectId, setActiveProjectId] = useState(projects[0]?.id ?? '');
  const activeProject = projects.find((project) => project.id === activeProjectId) ?? projects[0];

  return (
    <>
      <a className={styles.skipLink} href="#main">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Brand />
          <nav className={styles.nav} aria-label="Main navigation">
            <a href="#home" aria-current={activeSection === 'home' ? 'page' : undefined}>Home</a>
            <a href="#work" aria-current={activeSection === 'work' ? 'page' : undefined}>Work</a>
            <a href="#about" aria-current={activeSection === 'about' ? 'page' : undefined}>About</a>
          </nav>
          <a className={styles.headerCta} href="#work">See the work</a>
        </div>
      </header>

      <main id="main">
        <section id="home" className={`${styles.hero} ${styles.shell}`} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span /> {site.discipline}</p>
            <h1 id="hero-title">Hardware has <em>a story.</em></h1>
            <p className={styles.heroLead}>{site.introduction}</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#work">Explore projects</a>
              <a className={styles.inlineLink} href="#about">About me</a>
            </div>
            <div className={styles.heroCaption}><span className={styles.captionDot} /> FPGA SYSTEMS / MOBILE &amp; WEB APPS</div>
          </div>
          <HeroVisual />
          <a className={styles.scrollPrompt} href="#work">SCROLL TO EXPLORE <span /></a>
        </section>

        <section id="work" className={`${styles.work} ${styles.shell}`} aria-labelledby="work-title">
          <div className={styles.sectionIntro}>
            <div><p className={styles.eyebrow}><span /> SELECTED WORK</p><h2 id="work-title">Hardware<br /><em>and software.</em></h2></div>
            <p>Explore CueCircle, a family app for check-ins and habit cues, alongside an FPGA accelerator and a RISC-V processor.</p>
          </div>

          <div className={styles.projectPicker} role="group" aria-label="Choose a project">
            {projects.map((project) => (
              <button
                className={`${styles.projectPickerButton} ${project.id === activeProject.id ? styles.projectPickerActive : ''}`}
                key={project.id}
                type="button"
                aria-pressed={project.id === activeProject.id}
                onClick={() => setActiveProjectId(project.id)}
              >
                <span>{project.category}</span>
                <strong>{project.title}</strong>
              </button>
            ))}
          </div>

          <article className={styles.projectFeature} aria-label={activeProject.title}>
            <div className={styles.projectMedia}>
              {activeProject.image ? (
                <figure className={styles.projectFigure}>
                  <img src={activeProject.image.src} alt={activeProject.image.alt} loading="lazy" />
                  <figcaption>
                    <span>
                      {activeProject.image.sourceHref ? (
                        <a href={activeProject.image.sourceHref} target="_blank" rel="noopener noreferrer">{activeProject.image.caption}</a>
                      ) : activeProject.image.caption}
                    </span>
                    <a className={styles.viewImageLink} href={activeProject.image.src} target="_blank" rel="noopener noreferrer" aria-label={`View ${activeProject.title} diagram at full size`}>View full size</a>
                  </figcaption>
                </figure>
              ) : (
                <ProjectArtwork variant={activeProject.visual} />
              )}
            </div>
            <div className={styles.projectInfo}>
              <p className={styles.projectLabel}>{activeProject.category.toUpperCase()}</p>
              <h3 aria-live="polite">{activeProject.title}</h3>
              <p className={styles.projectSummary}>{activeProject.summary}</p>
              {activeProject.technologies.length > 0 && (
                <ul className={styles.tags} aria-label="Technologies">
                  {activeProject.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              )}
              {activeProject.link && <a className={styles.inlineLink} href={activeProject.link.href}>{activeProject.link.label}</a>}
            </div>
          </article>

          <div className={styles.storyGrid} aria-label="Project details">
            <div><span className={styles.storyIcon}>◇</span><h4>The challenge</h4><p>{activeProject.details.challenge}</p></div>
            <div><span className={styles.storyIcon}>⌁</span><h4>The approach</h4><p>{activeProject.details.approach}</p></div>
            <div><span className={styles.storyIcon}>✳</span><h4>The outcome</h4><p>{activeProject.details.outcome}</p></div>
          </div>
        </section>

        <section className={`${styles.interlude} ${styles.shell}`} aria-label="Portfolio statement">
          <span className={styles.interludeSymbol} aria-hidden="true">✳</span>
          <p>From the first sketch to the final signal.</p>
          <span className={styles.interludeRule} />
        </section>

        <section id="about" className={`${styles.about} ${styles.shell}`} aria-labelledby="about-title">
          <div><p className={styles.eyebrow}><span /> A BIT ABOUT ME</p><h2 id="about-title">The person<br />behind the <em>work.</em></h2></div>
          <div className={styles.aboutText}>
            <p>{site.about}</p>
            {site.email && <a className={styles.primaryButton} href={`mailto:${site.email}`}>Get in touch</a>}
            <div className={styles.aboutNote}><span /> EMBEDDED SYSTEMS · DIGITAL HARDWARE · FPGA</div>
          </div>
        </section>
      </main>

      <footer className={`${styles.footer} ${styles.shell}`}>
        <Brand />
        <span>Embedded &amp; hardware engineering</span>
        <a href="#home">Back to top</a>
      </footer>
    </>
  );
}

export default App;
