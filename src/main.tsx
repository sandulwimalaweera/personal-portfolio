import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ProjectCover } from './ProjectCover'
import './style.css'
import './portfolio-content.css'

import { ThemeButton } from './ThemeButton'
import { Icon } from './Icon'
import { featuredProjects, github } from './projects'
const linkedin = 'https://www.linkedin.com/in/sandul-wimalaweera-a64456296'
const email = 'sandulwimalaweera@gmail.com'
const sections = ['About', 'Experience', 'Projects', 'Education', 'Skills', 'Contact'] as const

function Tags({ items }: { items: readonly string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function Portfolio() {
  const [active, setActive] = useState('about')
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const targets = sections.map(name => document.getElementById(name.toLowerCase())!)
    function highlightSection() {
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight
      const current = targets.filter(target => target.getBoundingClientRect().top <= 120).at(-1)
      if (atEnd) {
        // A short section near the footer may not be able to scroll all the way to the top.
        const linked = targets.find(target => '#' + target.id === window.location.hash)
        setActive(linked && linked.getBoundingClientRect().top >= 0 ? linked.id : 'contact')
      } else {
        setActive(current?.id ?? 'about')
      }
    }
    const initial = targets.find(element => '#' + element.id === window.location.hash)
    initial?.scrollIntoView({ behavior: 'instant' })
    highlightSection()
    window.addEventListener('scroll', highlightSection, { passive: true })
    window.addEventListener('resize', highlightSection)
    window.addEventListener('hashchange', highlightSection)
    return () => {
      window.removeEventListener('scroll', highlightSection)
      window.removeEventListener('resize', highlightSection)
      window.removeEventListener('hashchange', highlightSection)
    }
  }, [])

  return <div id="home" className="portfolio" onPointerMove={event => {
    if (event.pointerType !== 'mouse') return
    glow.current?.style.setProperty('--x', event.clientX + 'px')
    glow.current?.style.setProperty('--y', event.clientY + 'px')
  }}>
    <div className="spotlight" ref={glow} aria-hidden="true" />
    <a className="skip-link" href="#content">Skip to content</a>
    <div className="page-layout">
      <header className="profile">
        <div className="profile-intro">
          <h1><a href="#home">Sandul Wimalaweera</a></h1>
          <p className="role">Software engineering graduate</p>
          <p className="summary">I build websites with React and Laravel, create WordPress sites for clients, and develop mobile apps with Flutter.</p>
          <p className="location"><Icon name="pin" />Galle, Sri Lanka</p>
        </div>

        <nav className="section-nav" aria-label="Portfolio sections">
          {sections.map(name => {
            const id = name.toLowerCase()
            return <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{name}</a>
          })}
        </nav>

        <div className="profile-bottom">
          <div className="social-links">
            <a href={github} aria-label="GitHub profile" title="GitHub"><Icon name="github" /></a>
            <a href={linkedin} aria-label="LinkedIn profile" title="LinkedIn"><Icon name="linkedin" /></a>
            <a href={'mailto:' + email} aria-label="Email Sandul" title="Email"><Icon name="mail" /></a>
            <ThemeButton />
          </div>
          <a className="cv-link" href={import.meta.env.BASE_URL + 'sandul-wimalaweera-cv.pdf'} download="Sandul_Wimalaweera_CV.pdf"><Icon name="download" />Download CV</a>
        </div>
      </header>

      <main id="content" className="reading-column" tabIndex={-1}>
        <section id="about" aria-labelledby="about-heading">
          <h2 id="about-heading" className="section-title">About</h2>
          <div className="prose">
            <p>I’m a software engineering graduate from the <strong>University of Westminster</strong>. Over the past two years, I’ve built web and mobile apps through university projects, client work, and a year in industry.</p>
            <p>At <a href="#experience">Weblook International</a>, I worked on responsive websites for clients. For my final-year project, <a href="#suwaderm">SuwaDerm</a>, I took a different route: a Flutter app that runs an image classifier right on the device.</p>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="section-title">Experience</h2>
          <article className="entry">
            <p className="entry-date">Jul 2024 — Jul 2025</p>
            <div className="entry-copy">
              <h3>Intern Web Designer · Weblook International</h3>
              <p>Colombo, Sri Lanka</p>
              <p>Built responsive client websites with WordPress and Elementor. Used Figma for design, developed front ends with Vue.js and Bootstrap, and updated live sites in response to client feedback.</p>
              <Tags items={['WordPress', 'Elementor', 'Figma', 'Vue.js', 'Bootstrap']} />
            </div>
          </article>
        </section>

        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="section-title">Selected projects</h2>
          {featuredProjects.map(project => {
            const href = 'website' in project ? project.website : github + '/' + project.repository
            return <article id={project.kind} className="project-row" key={project.kind}>
              <div className="project-art"><ProjectCover kind={project.kind} /></div>
              <div className="entry-copy">
                <h3><a href={href} aria-label={'website' in project ? 'Visit ' + project.name + ' website' : 'View ' + project.name + ' on GitHub'}>{project.name}<span aria-hidden="true" className="outbound">↗</span></a></h3>
                <p className="project-kind">{project.platform}</p>
                <p>{project.description}</p>
                <Tags items={project.tags} />
                {'website' in project && <a className="text-link" href={href}>Visit website</a>}
                {'thesis' in project && <a className="text-link" href={import.meta.env.BASE_URL + project.thesis} target="_blank" rel="noopener noreferrer" aria-label="View SuwaDerm thesis (PDF, opens in a new tab)"><Icon name="document" />View thesis (PDF)</a>}
              </div>
            </article>
          })}
          <a className="text-link" href={import.meta.env.BASE_URL + 'projects/'}>All repositories <span aria-hidden="true">→</span></a>
        </section>

        <section id="education" aria-labelledby="education-heading">
          <h2 id="education-heading" className="section-title">Education</h2>
          <article className="entry">
            <p className="entry-date">2022 — 2026</p>
            <div className="entry-copy"><h3>BEng (Hons) Software Engineering with Industrial Placement</h3><p>University of Westminster, delivered at the Informatics Institute of Technology (IIT), Colombo. Awarded Upper Second Class Honours on 6 August 2026.</p></div>
          </article>
          <article className="entry">
            <p className="entry-date">2023 — Present</p>
            <div className="entry-copy"><h3>Advanced Professional Java Developer Program</h3><p>Academy of Computer Programming and Training</p></div>
          </article>
          <article className="entry">
            <p className="entry-date">A/L: 2021 · O/L: 2018</p>
            <div className="entry-copy"><h3>G.C.E. Advanced Level &amp; Ordinary Level</h3><p>Richmond College, Galle</p></div>
          </article>
        </section>

        <section id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="section-title">Skills</h2>
          {([
            ['Web development', ['React', 'TypeScript', 'Laravel', 'PHP', 'WordPress']],
            ['Mobile development', ['Flutter', 'Dart', 'TensorFlow Lite']],
            ['Data & tools', ['Firebase Auth', 'Firestore', 'Git', 'Vite']],
          ] as const).map(([title, items]) => <div className="skill-row" key={title}><h3>{title}</h3><Tags items={items} /></div>)}
        </section>

        <section id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="section-title">Contact</h2>
          <div className="prose"><p>I’m looking for opportunities in web and mobile development. The best way to reach me is by email.</p></div>
          <address className="contact-links">
            <a href={'mailto:' + email}>{email}</a>
            <a href="tel:+94763553928">+94 76 355 3928</a>
            <a href={linkedin}>LinkedIn: Sandul Wimalaweera</a>
            <a href={github}>GitHub: @sandulwimalaweera</a>
          </address>
        </section>
        <footer className="page-footer">© {new Date().getFullYear()} Sandul Wimalaweera</footer>
      </main>
    </div>
  </div>
}

createRoot(document.getElementById('root')!).render(<Portfolio />)
