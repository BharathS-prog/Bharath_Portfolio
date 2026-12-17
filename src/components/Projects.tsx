import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Lightbulb, CheckCircle2, Layers, Clock } from 'lucide-react';
import { projectList, type ProjectStatus } from '../data';
import { GithubIcon } from './Icons';

const FILTER_OPTIONS = ['All', 'Completed', 'In Development'] as const;

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const filteredProjects =
    filter === 'All' ? projectList : projectList.filter((p) => p.status === filter);

  const getStatusBadgeClass = (status: ProjectStatus) => {
    switch (status) {
      case 'Completed':
      case 'Completed Project':
        return 'status-completed';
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
      <div className="container site-container">
        <div className="row align-items-end justify-content-between g-3 g-lg-4 mb-4">
          <div className="col-12 col-lg-7">
            <span className="section-label">// 02 &bull; Shipped Products</span>
            <h2 className="section-heading">Featured Projects</h2>
            <p className="section-subheading">
              Production AI systems, computer vision pipelines, and SaaS products built by Vyraxon to solve real operational bottlenecks.
            </p>
          </div>

          <div className="col-12 col-lg-5 d-flex flex-wrap justify-content-start justify-content-lg-end gap-2">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFilter(opt)}
                aria-pressed={filter === opt}
                className={`btn-futuristic filter-pill ${filter === opt ? 'btn-futuristic-primary' : 'btn-futuristic-secondary'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Bento grid: 1 column mobile/tablet, 2 columns desktop */}
        <motion.div layout className="row g-4 projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="col-12 col-lg-6 d-flex"
              >
                <article className="card-futuristic project-card w-100">
                  <div className="project-card-top">
                    <div className="d-flex align-items-start justify-content-between flex-wrap gap-2 mb-1">
                      <span className="project-category">{project.category}</span>
                      <span className={`status-pill ${getStatusBadgeClass(project.status)} flex-shrink-0`}>
                        <span className="pulsing-dot" />
                        <span>{project.status}</span>
                      </span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>

                    {/* Problem Box */}
                    <div className="project-problem-box">
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <Lightbulb size={15} style={{ color: 'var(--accent-cyan-bright)' }} />
                        <span className="mini-label" style={{ color: 'var(--accent-cyan-bright)' }}>
                          Problem It Solves
                        </span>
                      </div>
                      <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>
                        {project.problem}
                      </p>
                    </div>

                    {/* Solution / Description */}
                    <div className="mb-3">
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <Layers size={15} style={{ color: 'var(--accent-blue)' }} />
                        <span className="mini-label" style={{ color: '#93c5fd' }}>
                          Solution
                        </span>
                      </div>
                      <p className="mb-0 project-desc">{project.description}</p>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <CheckCircle2 size={15} style={{ color: 'var(--accent-emerald)' }} />
                        <span className="mini-label" style={{ color: '#34d399' }}>
                          Engineering Outcome
                        </span>
                      </div>
                      <p className="small mb-0" style={{ color: 'var(--text-secondary)' }}>
                        {project.keyLearnings}
                      </p>
                    </div>
                  </div>

                  <div className="project-card-bottom">
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-futuristic btn-futuristic-primary project-action-btn"
                        >
                          <ExternalLink size={16} />
                          <span>{project.demoLabel || 'Live Demo'}</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-futuristic btn-futuristic-secondary project-action-btn"
                        >
                          <GithubIcon size={16} />
                          <span>Source Code</span>
                        </a>
                      )}

                      {project.status === 'In Development' && !project.demoUrl && (
                        <span className="status-pill status-in-dev">
                          <Clock size={13} />
                          <span>In Active Development</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
