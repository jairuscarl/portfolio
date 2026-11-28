import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaArrowUpRightFromSquare, FaExpand, FaStar } from 'react-icons/fa6'
import { projectFilters, projects } from '../data'
import { useTilt } from '../hooks'
import { mediaId } from '../motion'
import CountUp from '../components/CountUp'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Segmented from '../components/Segmented'
import ViewToggle, { useView } from '../components/ViewToggle'

const countFor = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.category === id).length)
const pad = (n) => String(n).padStart(2, '0')

// Opens the project's screenshots in the lightbox: its `gallery` if it has one, otherwise the cover image.
const screenshotsOf = (project) =>
  (project.gallery || [project.image]).map((image, i) => ({ image, caption: i ? `${project.title} (${i + 1})` : project.title }))

function ProjectCard({ project, number, wide, onOpenImage }) {
  const tilt = useTilt(wide ? 2 : 5)
  return (
    <motion.article className={`card glass ${wide ? 'is-featured' : ''}`} {...tilt}>
      <button
        className="card-media card-media-btn"
        onClick={() => onOpenImage(screenshotsOf(project), 0)}
        aria-label={`View ${project.title} screenshots`}
      >
        <motion.img layoutId={mediaId(project.image)} src={project.image} alt="" loading="lazy" decoding="async" />
        {project.featured && (
          <span className="card-badge liquid"><FaStar aria-hidden="true" /> Featured</span>
        )}
        <span className="card-media-hint liquid"><FaExpand aria-hidden="true" /> View</span>
      </button>
      <div className="card-body">
        <span className="card-eyebrow mono">
          {pad(number)}
          {project.role && <> · Team project · {project.role}</>}
        </span>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-text">{project.description}</p>
        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {project.url ? (
          <a className="btn btn-primary btn-block" href={project.url} target="_blank" rel="noreferrer">
            {project.linkLabel || 'View project'} <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
        ) : (
          <span className="btn liquid btn-block is-disabled" aria-disabled="true">Link coming soon</span>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects({ onOpenImage }) {
  const [filter, setFilter] = useState('all')
  const [view, setView] = useView('projects')
  const shown = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section className="page shell">
      <SectionHead
        index="02"
        title="Featured"
        accent="Projects"
        description="Things I've built, from Unity and Roblox games to full-stack web apps. All of them compile (eventually)."
      />

      <div className="projects-bar">
        <Reveal className="project-count" aria-label={`${projects.length} projects`}>
          <span className="project-count-num accent-text" aria-hidden="true"><CountUp value={projects.length} format={pad} /></span>
          <span className="project-count-label" aria-hidden="true">projects shipped<br />and counting</span>
        </Reveal>
        <div className="toolbar">
          <Segmented id="project" label="Filter projects" items={projectFilters} value={filter} onChange={setFilter} countFor={countFor} />
          <ViewToggle id="project" value={view} onChange={setView} />
        </div>
      </div>

      <ul className={`cards-grid view-${view}`} style={{ position: 'relative' }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project, i) => {
            // The featured project only gets its wide spotlight card in the normal layout.
            const wide = project.featured && view === 'normal'
            return (
            <Reveal
              as="li"
              key={project.title}
              className={wide ? 'is-wide' : undefined}
              delay={(i % 2) * 100}
              layout
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.25 } }}
            >
              <ProjectCard project={project} number={projects.indexOf(project) + 1} wide={wide} onOpenImage={onOpenImage} />
            </Reveal>
            )
          })}
        </AnimatePresence>
      </ul>
    </section>
  )
}
