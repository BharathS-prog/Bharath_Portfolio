import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, ShieldCheck, Trophy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profileInfo, certifications, achievementsList, internships } from '../data';

export const CareerReadiness: React.FC = () => {
  const focusAreas = [
    {
      title: 'Enterprise AI Deployment',
      desc: 'Production computer vision supervision, AI proctoring, and operational monitoring systems deployed inside real teams.'
    },
    {
      title: 'Custom SaaS Engineering',
      desc: 'Full-stack products built with Next.js, TypeScript, FastAPI, and Python — from architecture to Vercel deployment.'
    },
    {
      title: 'R&D & Industry Collaboration',
      desc: 'Applied research partnerships for autonomous agents, generative AI workflows, and IoT anomaly-detection analytics.'
    }
  ];

  return (
    <section id="career" className="position-relative">
      <div className="container site-container">
        <div className="section-heading-wrapper">
          <span className="section-label">// 06 &bull; Industry Focus</span>
          <h2 className="section-heading">Vyraxon Industry Focus &amp; Verified Proof</h2>
          <p className="section-subheading">
            Where Vyraxon delivers value to industry — backed by shipped products, an internship track record, and verified credentials.
          </p>
        </div>

        <div className="row g-4 mb-4 mb-lg-5 align-items-stretch">
          <div className="col-12 col-lg-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="card-futuristic p-4 h-100"
            >
              <div>
                <span className="section-label mb-3">// Industry Engagements</span>
                <h3 className="h4 fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                  Partnering on Production AI &amp; SaaS Systems
                </h3>
                <p style={{ fontSize: '1rem', lineHeight: '1.75' }}>
                  As Founder &amp; CEO of Vyraxon, I lead engagements that take AI from prototype to production. We work with
                  organisations that need dependable automation, custom SaaS tooling, or applied AI research — and I stay
                  hands-on as the architect and builder on every engagement.
                </p>

                <div className="row g-3 my-2 align-items-stretch">
                  {focusAreas.map((area, idx) => (
                    <div key={idx} className="col-12 col-md-4 d-flex">
                      <div className="industry-tile w-100">
                        <h4 className="h6 fw-bold mb-1" style={{ color: 'var(--accent-cyan-bright)', fontSize: '0.9rem' }}>
                          {area.title}
                        </h4>
                        <p className="small mb-0" style={{ fontSize: '0.84rem', lineHeight: '1.55' }}>
                          {area.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 mt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="d-flex flex-wrap gap-2">
                  <a
                    href={profileInfo.resumeUrl}
                    download="Bharath_S_Resume.pdf"
                    className="btn-futuristic btn-futuristic-primary"
                  >
                    <Download size={16} />
                    <span>Download Verified Resume</span>
                  </a>

                  <a
                    href={profileInfo.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-futuristic btn-futuristic-secondary"
                  >
                    <LinkedinIcon size={16} />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={profileInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-futuristic btn-futuristic-secondary"
                  >
                    <GithubIcon size={16} />
                    <span>GitHub</span>
                  </a>
                </div>

                <span className="small font-monospace" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Open to Enterprise Pilots, B2B Engagements &amp; R&amp;D Partnerships
                </span>
              </div>
            </motion.div>
          </div>

          {/* Experience & Milestones */}
          <div className="col-12 col-lg-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="card-futuristic p-4 h-100"
            >
              <div>
                <span className="section-label mb-3">// Prior Internship</span>
                <h4 className="h5 fw-bold mb-1">{internships[0].role}</h4>
                <div className="small fw-semibold mb-1" style={{ color: 'var(--accent-cyan-bright)' }}>
                  {internships[0].company}
                </div>
                <div className="font-monospace small mb-3" style={{ color: 'var(--text-secondary)' }}>
                  {internships[0].period}
                </div>
                <p className="small mb-0" style={{ lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                  {internships[0].description}
                </p>
              </div>

              <div className="mt-3 pt-3 border-top" style={{ borderColor: 'var(--border-subtle)' }}>
                <span className="section-label mb-2">// Key Academic Milestones</span>
                <div className="d-flex flex-column gap-2 mt-2">
                  {achievementsList.map((ach, idx) => (
                    <div key={idx} className="d-flex align-items-start gap-2">
                      <Trophy size={14} className="mt-1 flex-shrink-0" style={{ color: 'var(--accent-amber)' }} />
                      <div className="small">
                        <span className="fw-semibold" style={{ color: 'var(--text-primary)' }}>{ach.title}: </span>
                        <span style={{ color: 'var(--text-secondary)' }}>{ach.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
            <div className="d-flex align-items-center gap-2">
              <ShieldCheck size={20} style={{ color: 'var(--accent-cyan-bright)' }} />
              <h3 className="h5 fw-bold m-0" style={{ color: 'var(--text-primary)' }}>
                Verified Credentials &amp; Certifications
              </h3>
            </div>
            <span className="small font-monospace" style={{ color: 'var(--text-secondary)' }}>
              Official PDF / Drive Certificates Available
            </span>
          </div>

          <div className="row g-3 align-items-stretch">
            {certifications.map((cert, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4 d-flex">
                <div className="card-futuristic p-4 d-flex flex-column justify-content-between gap-3 w-100">
                  <div>
                    <div className="mini-label mb-1" style={{ color: '#93c5fd' }}>
                      {cert.provider}
                    </div>
                    <h4 className="h6 fw-bold mb-2" style={{ color: 'var(--text-primary)', fontSize: '0.98rem' }}>
                      {cert.title}
                    </h4>
                    {cert.details && (
                      <p className="small mb-0" style={{ lineHeight: '1.55', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        {cert.details}
                      </p>
                    )}
                  </div>

                  {cert.certificateUrls && cert.certificateUrls.length > 0 && (
                    <div className="d-flex flex-wrap gap-2 pt-3 border-top" style={{ borderColor: 'var(--border-subtle)' }}>
                      {cert.certificateUrls.map((file, fileIdx) => (
                        <a
                          key={fileIdx}
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-futuristic btn-futuristic-ghost cert-link"
                        >
                          <FileText size={13} />
                          <span>{file.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerReadiness;
