import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ContourBackdrop } from './ContourBackdrop'
import { ProjectCover } from './ProjectCover'
import './style.css'

const github = 'https://github.com/sandulwimalaweera'
const sections = ['Home', 'Projects', 'About', 'Education', 'Skills', 'Contact'] as const
const projects = [
  {
    kind: 'tours',
    name: 'Treasury Island Tours',
    platform: 'Client website',
    description: 'I built this WordPress site for a Sri Lankan tour operator to showcase island destinations, tour packages, and airport transfers.',
    tags: ['WordPress'],
    website: 'https://treasuryislandtours.com/',
  },
  {
    kind: 'tracker',
    name: 'Personal Tracker',
    platform: 'Web app',
    description: 'A private task dashboard that keeps daily work, deadlines, and progress in one place.',
    tags: ['React', 'Laravel', 'TypeScript'],
    repository: 'tdd_ai_app_3',
  },
  {
    kind: 'suwaderm',
    name: 'SuwaDerm',
    platform: 'Mobile app',
    description: 'A skin-support prototype that pairs a photo and a short questionnaire with on-device image classification.',
    tags: ['Flutter', 'TensorFlow Lite', 'Firebase'],
    repository: 'SUWADERM',
  },
  {
    kind: 'expenses',
    name: 'Expense Tracker',
    platform: 'Mobile app',
    description: 'A mobile spending journal with category filters and charts that show where the money goes.',
    tags: ['Flutter', 'Dart', 'Firestore'],
    repository: 'expense_tracker',
  },
] as const

const paths = {
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  terminal: 'm4 6 5 5-5 5 M12 17h7',
  github: 'M9 19c-4.5 1.4-4.5-2-6-2.5 M15 22v-3.8c0-1 .1-1.5-.5-2.1 3.3-.4 6.8-1.6 6.8-7.2 0-1.6-.6-2.9-1.5-3.9.2-.5.6-1.9-.2-3.5 0 0-1.2-.4-4 1.5a14 14 0 0 0-7.2 0C5.6 1.1 4.4 1.5 4.4 1.5 3.6 3.1 4 4.5 4.2 5A5.6 5.6 0 0 0 2.7 9c0 5.5 3.5 6.7 6.8 7.1-.5.5-.6 1.2-.6 2.1V22',
  layers: 'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  folder: 'M3 18V6a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z',
  sun: 'M12 8a4 4 0 1 0 .01 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M20.5 13A8.8 8.8 0 0 1 11 3.5 8.8 8.8 0 1 0 20.5 13Z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  brackets: 'm7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2',
  tools: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5',
}

function Icon({ name }: { name: keyof typeof paths }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

function Brand() {
  return <a className="brand" href="#home" aria-label="Sandul Wimalaweera, home"><span className="brand-icon"><Icon name="terminal" /></span>sandul<span className="brand-accent">.dev</span></a>
}

function Portfolio() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const targets = sections.map(name => document.getElementById(name.toLowerCase())!)
    const update = () => {
      const current = targets.filter(section => section.getBoundingClientRect().top <= 120).at(-1)
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight
      setActive(atEnd ? 'contact' : current?.id ?? 'home')
    }
    const initialTarget = targets.find(section => '#' + section.id === window.location.hash)
    initialTarget?.scrollIntoView({ behavior: 'instant' })
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try { localStorage.setItem('portfolio-theme', next) } catch { /* Storage is optional. */ }
  }

  return <>
    <a href="#projects" className="skip-link">Skip to projects</a>
    <header className="masthead" onKeyDown={e => {
      if (e.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus() }
    }}>
      <div className="container topbar">
        <div onClick={() => setMenuOpen(false)}><Brand /></div>
        <nav aria-label="Main navigation" id="main-nav" className={menuOpen ? 'nav open' : 'nav'}>
          {sections.map(name => {
            const id = name.toLowerCase()
            return <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{name}</a>
          })}
        </nav>
        <div className="header-tools">
          <button className="icon-button" aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'} onClick={toggleTheme}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
          <button className="icon-button menu-button" ref={menuButton} aria-controls="main-nav" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
      </div>
    </header>
    <main>
      <section id="home" className="hero" aria-labelledby="name">
        <ContourBackdrop />
        <div className="hero-copy">
          <p className="greeting">Hello, I’m</p>
          <h1 id="name">Sandul <span>Wimalaweera</span></h1>
          <p className="role">Software engineering graduate</p>
          <p className="summary">I build websites and mobile apps in Galle, Sri Lanka,<br className="wide-break" /> from WordPress sites for clients to on-device tools in Flutter.</p>
          <div className="actions">
            <a className="button primary" href="#projects"><Icon name="layers" />View projects</a>
            <a className="button secondary" href={import.meta.env.BASE_URL + 'sandul-wimalaweera-cv.pdf'} download="Sandul_Wimalaweera_CV.pdf"><Icon name="download" />Download CV</a>
            <a className="button secondary" href={github}><Icon name="github" />GitHub profile</a>
          </div>
        </div>
      </section>

      <section id="projects" className="container work-section" aria-labelledby="work-heading">
        <div className="section-head">
          <h2 id="work-heading">Selected projects<span className="period">.</span></h2>
          <a href={github + '?tab=repositories'} className="repo-link"><Icon name="folder" />All repositories</a>
        </div>
        <div className="projects-grid">
          {projects.map(project => <article className="project-card" key={project.kind}>
            <a className="project-link"
              href={'website' in project ? project.website : github + '/' + project.repository}
              aria-label={'website' in project ? 'Visit ' + project.name + ' website' : 'View ' + project.name + ' on GitHub'}>
              <ProjectCover kind={project.kind} />
              <div className="card-body">
                <div className="card-meta">
                  {project.platform}
                  {'website' in project ? <span className="live-link-label">Visit website</span> : <Icon name="github" />}
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              </div>
            </a>
          </article>)}
        </div>
      </section>

      <section id="about" className="detail-section"><div className="container about-layout">
        <h2>About me<span className="period">.</span></h2>
        <div><p className="about-lead">I’m Sandul, a University of Westminster graduate with over two years of hands-on experience in web and mobile development through academic projects and an industry placement.</p>
        <p>From July 2024 to July 2025, I worked as an Intern Web Designer at Weblook International in Colombo. I built responsive client websites with WordPress and Elementor, used Figma for design, and worked on front ends with Vue.js and Bootstrap.</p></div>
      </div></section>
      <section id="education" className="container about-layout" aria-labelledby="education-heading">
        <h2 id="education-heading">Education<span className="period">.</span></h2>
        <div className="education-list">
          <article>
            <p className="study-date">2022 – 2026</p>
            <h3>BEng (Hons) Software Engineering with Industrial Placement</h3>
            <p>University of Westminster, delivered at the Informatics Institute of Technology (IIT), Colombo.</p>
            <p>Awarded Upper Second Class Honours on 6 August 2026.</p>
          </article>
          <article>
            <p className="study-date">2023 – Present</p>
            <h3>Advanced Professional Java Developer Program</h3>
            <p>Academy of Computer Programming and Training</p>
          </article>
          <article>
            <p className="study-date">A/L: 2021 · O/L: 2018</p>
            <h3>G.C.E. Advanced Level &amp; Ordinary Level</h3>
            <p>Richmond College, Galle</p>
          </article>
        </div>
      </section>
      <section id="skills" className="container skills-section" aria-labelledby="skills-heading">
        <h2 id="skills-heading">My toolkit<span className="period">.</span></h2>
        <div className="skill-grid">{([
          ['brackets', 'Web development', 'React · TypeScript · Laravel · PHP'],
          ['phone', 'Mobile development', 'Flutter · Dart · TensorFlow Lite'],
          ['tools', 'Data & tools', 'Firebase Auth · Firestore · Git · Vite'],
        ] as const).map(([icon, title, skills]) => <div className="skill" key={title}><Icon name={icon}/><h3>{title}</h3><p>{skills}</p></div>)}</div>
      </section>
      <section id="contact" className="contact-section"><div className="container contact-layout">
        <div><h2>Connect with me<span className="period">.</span></h2><p>I’m looking for opportunities in web and mobile development.</p></div>
        <address className="contact-details">
          <a href="mailto:sandulwimalaweera@gmail.com">sandulwimalaweera@gmail.com</a>
          <a href="tel:+94763553928">+94 76 355 3928</a>
          <a href="https://www.linkedin.com/in/sandul-wimalaweera-a64456296">LinkedIn: Sandul Wimalaweera</a>
          <a href={github}>GitHub: @sandulwimalaweera</a>
        </address>
      </div></section>
    </main>
    <footer className="container footer"><Brand /><span>© {new Date().getFullYear()} Sandul Wimalaweera</span></footer>
  </>
}

createRoot(document.getElementById('root')!).render(<Portfolio />)
