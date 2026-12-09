import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { additionalProjects, otherRepositories, type ArchiveEntry } from './additional-projects'
import { ProjectCover } from './ProjectCover'
import { featuredProjects, github } from './projects'
import { ThemeButton } from './ThemeButton'
import './style.css'
import './archive.css'

const categories = ['All projects', 'Web', 'Mobile', 'Software'] as const
type Filter = typeof categories[number]
const catalog = [...featuredProjects, ...additionalProjects]
const homeProjects = import.meta.env.BASE_URL + '#projects'

function Stack({ tags }: { tags: readonly string[] }) {
  return <ul className="archive-tags" aria-label="Technologies">
    {tags.map(tag => <li key={tag}>{tag}</li>)}
  </ul>
}

function FeaturedCard({ project }: { project: typeof featuredProjects[number] }) {
  return <article className="archive-card">
    <ProjectCover kind={project.kind} />
    <div className="archive-card-body">
      <p className="archive-meta">{project.platform}</p>
      <h3>{project.name}</h3>
      <p>{project.details}</p>
      <Stack tags={project.tags} />
      <div className="archive-actions">
        {'website' in project
          ? <a href={project.website} aria-label={'Visit ' + project.name + ' website'}>Visit website</a>
          : <a href={github + '/' + project.repository} aria-label={'View ' + project.name + ' source code'}>Source code</a>}
        {'thesis' in project && <a href={import.meta.env.BASE_URL + project.thesis} target="_blank" rel="noopener noreferrer">View thesis (PDF)</a>}
      </div>
    </div>
  </article>
}

function ProjectRow({ project }: { project: ArchiveEntry }) {
  return <article className="archive-row" id={project.id}>
    <div>
      <p className="archive-meta">{project.category}</p>
      <h3>{project.name}</h3>
    </div>
    <div>
      <p>{project.description}</p>
      <Stack tags={project.tags} />
      {project.repository && <div className="archive-actions"><a href={github + '/' + project.repository} aria-label={'View ' + project.name + ' source code'}>Source code</a></div>}
    </div>
  </article>
}

function ProjectArchive() {
  const [filter, setFilter] = useState<Filter>('All projects')
  const matches = (project: { category: ArchiveEntry['category'] }) =>
    filter === 'All projects' || project.category === filter
  const featured = featuredProjects.filter(matches)
  const additional = additionalProjects.filter(matches)

  return <div className="archive">
    <a href="#project-list" className="skip-link">Skip to project list</a>
    <div className="archive-shell">
      <header className="archive-bar">
        <a href={homeProjects}><span aria-hidden="true">←</span> Back to portfolio</a>
        <div className="social-links"><ThemeButton /></div>
      </header>
      <main>
        <header className="archive-intro">
          <h1>Project archive</h1>
          <p>Client websites, mobile apps, and software I’ve built. Explore what each project does, how I built it, and the code or research behind it.</p>
        </header>
        <div className="archive-filters" role="group" aria-label="Filter projects by type">
          {categories.map(category => <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}>
            {category} <span>{category === 'All projects' ? catalog.length : catalog.filter(project => project.category === category).length}</span>
          </button>)}
        </div>
        <div id="project-list" tabIndex={-1}>
          <p className="screen-reader-only" role="status">{featured.length + additional.length} projects shown</p>
          {featured.length > 0 && <section aria-labelledby="featured-title">
            <h2 id="featured-title">Featured work</h2>
            <div className="archive-grid">
              {featured.map(project => <FeaturedCard key={project.kind} project={project} />)}
            </div>
          </section>}
          {additional.length > 0 && <section aria-labelledby="additional-title">
            <h2 id="additional-title">{featured.length ? 'More projects' : 'Projects'}</h2>
            {additional.map(project => <ProjectRow key={project.id} project={project} />)}
          </section>}
        </div>
        {filter === 'All projects' && <details className="archive-other">
          <summary>Other repositories</summary>
          <ul>{otherRepositories.map(repo => <li key={repo.repository}>
            <a href={github + '/' + repo.repository}>{repo.repository}</a>
            <p>{repo.description}</p>
          </li>)}</ul>
        </details>}
      </main>
      <footer className="archive-footer">
        <a href={homeProjects}>Back to portfolio</a>
        <a href={github + '?tab=repositories'}>Browse GitHub repositories</a>
      </footer>
    </div>
  </div>
}

createRoot(document.getElementById('root')!).render(<ProjectArchive />)
