import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ExternalLink, Lightbulb } from 'lucide-react';
import { projectList, type ProjectStatus } from '../data';
import { GithubIcon } from './Icons';

const FILTERS = ['All', 'Completed', 'In Development'] as const;

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');

  const filteredProjects = filter === 'All' ? projectList : projectList.filter((p) => p.status === filter);

  const getStatusBadgeClass = (status: ProjectStatus) => {
    switch (status) {
      case 'In Development':
        return 'status-in-dev';
      case 'Prototype':
        return 'status-prototype';
      case 'Research / Exploration':
        return 'status-research';
      default:
        return 'status-completed';
    }
  };

  return (
    <section id="projects" className="position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="row align-items-end justify-content-between g-3 mb-4">
          <div className="col-lg-7">
            <span className="section-label">// 02 &bull; Shipped Products &amp; AI Builds</span>
            <h2 className="section-heading">Featured Projects</h2>
            <p className="section-subheading">
              Production applications and active builds from Vyraxon — each one built to remove a real operational
              bottleneck.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="col-lg-5">
            <div className="d-flex flex-wrap justify-content-start justify-content-lg-end gap-2">
              {FILTERS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFilter(opt)}
                  aria-pressed={filter === opt}
                  className={`btn filter-pill ${
                    filter === opt ? 'btn-futuristic-primary' : 'btn-futuristic-secondary'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <motion.div layout className="bento-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="card-futuristic project-card"
              >
                <div>
                  {/* Header: Title + Status Badge */}
                  <div className="d-flex align-items-start justify-content-between flex-wrap gap-2 mb-3">
                    <h3 className="h5 fw-bold m-0" style={{ minWidth: 0 }}>
                      {project.title}
                    </h3>
                    <span className={`status-pill ${getStatusBadgeClass(project.status)}`}>
                      <span className="pulsing-dot" />
                      <span>{project.status}</span>
                    </span>
                  </div>

                  {/* Problem Box */}
                  <div
                    className="p-3 rounded-3 mb-3"
                    style={{
                      background: 'var(--bg-inset)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <Lightbulb size={15} style={{ color: 'var(--accent-cyan)' }} />
                      <span
                        className="font-monospace text-uppercase"
                        style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--accent-cyan-bright)' }}
                      >
                        Problem It Solves
                      </span>
                    </div>
                    <p className="small mb-0" style={{ color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                      {project.problem}
                    </p>
                  </div>

                  {/* Description / Solution */}
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.65' }} className="mb-3">
                    {project.description}
                  </p>

                  {/* Key Learning (optional) */}
                  {project.keyLearnings && (
                    <div className="mb-3">
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <CheckCircle2 size={15} style={{ color: 'var(--accent-emerald)' }} />
                        <span
                          className="font-monospace text-uppercase"
                          style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--status-emerald-text)' }}
                        >
                          Engineering Focus
                        </span>
                      </div>
                      <p className="small mb-0" style={{ color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                        {project.keyLearnings}
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer: Tags + Links */}
                <div className="mt-auto">
                  <div className="d-flex flex-wrap gap-1 mb-3">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-3 border-top"
                    style={{ borderColor: 'var(--border-subtle) !important' }}
                  >
                    <div className="d-flex flex-wrap align-items-center gap-2">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-futuristic btn-futuristic-primary"
                          style={{ padding: '8px 16px', fontSize: '0.82rem', minHeight: '44px' }}
                        >
                          <ExternalLink size={15} />
                          <span>{project.demoLabel ?? 'Live Demo'}</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-futuristic btn-futuristic-ghost"
                          style={{ padding: '8px 14px', fontSize: '0.82rem', minHeight: '44px' }}
                        >
                          <GithubIcon size={15} />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>

                    <span
                      className="d-inline-flex align-items-center gap-1 font-monospace px-2 py-1 rounded-2"
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        color: 'var(--status-emerald-text)',
                        background: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid rgba(16, 185, 129, 0.25)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <CheckCircle2 size={12} />
                      <span>{project.status === 'Completed' ? 'Shipped' : 'Active Build'}</span>
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
