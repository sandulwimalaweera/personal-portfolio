import { createRoot } from 'react-dom/client'
import './style.css'

function Portfolio() {
  return (
    <main>
      <header>
        <strong>Sandul Wimalaweera</strong>
        <a href="https://github.com/sandulwimalaweera">GitHub &#8599;</a>
      </header>
      <section aria-labelledby="intro">
        <p className="label">Developer portfolio</p>
        <h1 id="intro">Building for<br /><em>everyday life.</em></h1>
        <p className="intro">I build web apps with React and Laravel.</p>
      </section>
      <section className="project" aria-labelledby="project">
        <div><p className="label">Featured project</p><h2 id="project">Personal Tracker</h2></div>
        <div><p>A private task dashboard for organizing work, tracking deadlines, and keeping progress in view.</p>
        <a href="https://github.com/sandulwimalaweera/tdd_ai_app_3">Explore the code &#8599;</a></div>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<Portfolio />)
