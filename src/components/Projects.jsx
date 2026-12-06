import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  HiOutlineExternalLink,
  HiChevronDown,
  HiChevronUp,
  HiArrowRight,
  HiX,
} from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'
import projects from '../data/projects'
import Reveal from './Reveal'
import ImageLoader from './ImageLoader'

const INITIAL_COUNT = 4

function ProjectPreview({ project, containerClassName, imageClassName }) {
  if (project.image) {
    return (
      <ImageLoader
        src={project.image}
        alt={project.title}
        containerClassName={containerClassName}
        className={imageClassName}
      />
    )
  }

  return (
    <div className={`relative isolate grid place-items-center overflow-hidden bg-gradient-to-br from-sky-500/10 via-base-raised to-accent/10 ${containerClassName}`}>
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -left-8 -top-10 h-28 w-28 rounded-full bg-sky-400/10 blur-2xl" />
        <div className="absolute -bottom-12 -right-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
      </div>
      <div className="relative flex flex-col items-center gap-2 px-4 text-center">
        <span className="rounded-full border border-accent/25 bg-base/60 px-3 py-1 font-display text-[10px] font-semibold tracking-[0.18em] text-accent">
          {project.comingSoon ? 'COMING SOON' : 'PREVIEW SOON'}
        </span>
        <span className="text-xs text-ink-muted">
          {project.comingSoon ? 'Project in progress' : 'Project image coming soon'}
        </span>
      </div>
    </div>
  )
}

export default function Projects() {
  const [expanded, setExpanded] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const visible = expanded
    ? projects
    : projects.slice(0, INITIAL_COUNT)

  useEffect(() => {
    if (!selectedProject) return undefined

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selectedProject])

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="section">
        <Reveal>
          <div className="flex items-center gap-3 mb-10">
            <p className="font-display text-xs tracking-widest text-ink uppercase">
              Projects
            </p>
            <span className="h-px w-10 bg-accent/50" />
          </div>

          <div className="mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              Featured projects
            </h2>
            <p className="mt-2 text-ink-muted">
              A few things I've built, end to end.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visible.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: (i % INITIAL_COUNT) * 0.08,
                ease: 'easeOut',
              }}
              className="group rounded-2xl border border-base-border bg-base-panel overflow-hidden flex flex-col hover:border-accent/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="bg-base-raised border-b border-base-border">
                <div className="flex items-center gap-1.5 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
                </div>

                <ProjectPreview
                  project={p}
                  containerClassName="h-40"
                  imageClassName="h-full w-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-accent font-display">{p.category}</p>
                  {p.comingSoon && (
                    <span className="shrink-0 rounded-full border border-accent/25 bg-accent/10 px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-accent">
                      Coming Soon
                    </span>
                  )}
                </div>

                <h3 className="mt-1 font-display text-base font-semibold text-ink">
                  {p.title}
                </h3>

                <p className="project-description--clamped mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                  {p.summary || p.description}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedProject(p)}
                  className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/5 px-3 py-2 text-left text-xs font-medium text-accent transition-colors hover:border-accent/60 hover:bg-accent/10"
                  aria-label={`See more about ${p.title}`}
                >
                  See more about this project <HiArrowRight />
                </button>

              </div>
            </motion.article>
          ))}
        </div>

        {projects.length > INITIAL_COUNT && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-8 flex items-center gap-2 mx-auto font-display text-sm text-ink-muted hover:text-accent active:scale-95 transition-all"
          >
            {expanded ? (
              <>
                Show fewer <HiChevronUp />
              </>
            ) : (
              <>
                Show all {projects.length} projects <HiChevronDown />
              </>
            )}
          </button>
        )}

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              key={selectedProject.title}
              className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto p-4 sm:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <button
                type="button"
                className="absolute inset-0 bg-black/75 backdrop-blur-md"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              />
              <motion.section
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-detail-title"
                className="project-detail-scroll relative z-10 my-auto max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-accent/25 bg-base-panel shadow-[0_30px_100px_rgba(0,0,0,0.65)]"
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
              >
                <div className="relative">
                  <ProjectPreview
                    project={selectedProject}
                    containerClassName="h-44 sm:h-56"
                    imageClassName="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-base-panel via-transparent to-black/20" />
                  <motion.button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    whileHover={{ scale: 1.08, rotate: 90 }}
                    whileTap={{ scale: 0.8, rotate: 180 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                    className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-[#93C5FD]/70 bg-[#0B0D12]/80 text-[#93C5FD] shadow-[0_0_16px_rgba(147,197,253,0.2)] backdrop-blur-md transition-all hover:border-[#93C5FD] hover:bg-[#93C5FD] hover:text-[#0B0D12] hover:shadow-[0_0_24px_rgba(147,197,253,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD] focus-visible:ring-offset-2 focus-visible:ring-offset-base-panel"
                    aria-label="Close project details"
                    autoFocus
                  >
                    <HiX className="text-xl" />
                  </motion.button>
                </div>

                <div className="p-5 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-display text-xs uppercase tracking-[0.18em] text-accent">
                      {selectedProject.category}
                    </p>
                    {selectedProject.comingSoon && (
                      <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <h2 id="project-detail-title" className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                    {selectedProject.title}
                  </h2>
                  <p className="mt-4 whitespace-pre-line text-sm leading-relaxed sm:text-base" style={{ color: '#B8C4CF' }}>
                    {selectedProject.description}
                  </p>

                  {selectedProject.highlights?.length > 0 && (
                    <div className="mt-6">
                      <p className="mb-3 font-display text-xs uppercase tracking-wider text-ink-faint">
                        Key skills & highlights
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {selectedProject.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="rounded-full border border-accent/25 bg-accent/5 px-3 py-1.5 text-xs font-medium text-accent"
                          >
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedProject.tags?.length > 0 && (
                    <div className="mt-6">
                      <p className="mb-3 font-display text-xs uppercase tracking-wider text-ink-faint">
                        Built with
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-base-border bg-base-raised px-3 py-1.5 text-xs text-ink-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {(selectedProject.live || selectedProject.github) && (
                    <div className="mt-7 flex flex-wrap gap-3 border-t border-base-border pt-5">
                      {selectedProject.live && (
                        <a
                          href={selectedProject.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-base transition-colors hover:bg-accent-bright"
                        >
                          <HiOutlineExternalLink /> Live demo
                        </a>
                      )}
                      {selectedProject.github && (
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-base-border px-4 py-2.5 text-sm text-ink transition-colors hover:border-accent/50 hover:text-accent"
                        >
                          <FaGithub /> View source
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}