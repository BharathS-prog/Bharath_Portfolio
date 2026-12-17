import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, ShieldCheck, Trophy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profileInfo, certifications, achievementsList, internships } from '../data';

export const CareerReadiness: React.FC = () => {
  const industryFocus = [
    {
      title: 'B2B AI Automation',
      desc: 'Deploy AI systems that automate supervision, compliance, document workflows, and operational reporting.',
    },
    {
      title: 'Custom SaaS Development',
      desc: 'Ship production web platforms and APIs engineered around a specific business process.',
    },
    {
      title: 'Enterprise & R&D Collaboration',
      desc: 'Pilot new AI capabilities inside existing teams and turn research into measurable, production-ready outcomes.',
    },
  ];

  return (
    <section id="career" className="position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="section-heading-wrapper">
          <span className="section-label">// 06 &bull; Industry Focus &amp; Enterprise Partnerships</span>
          <h2 className="section-heading">Vyraxon Industry Focus &amp; Verified Proof</h2>
          <p className="section-subheading">
            Where Vyraxon delivers value for businesses — backed by shipped products, industry experience, and
            verified credentials.
          </p>
        </div>

        <div className="row g-4 mb-4 align-items-start">
          <div className="col-lg-8" style={{ minWidth: 0 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="card-futuristic card-fit p-4"
            >
              <div>
                <span className="section-label mb-3">// Industry Focus &amp; Partnerships</span>
                <h3 className="h4 fw-bold mb-3">Vyraxon Ventures &amp; Strategic Partnerships</h3>
                <p style={{ fontSize: '1.02rem', lineHeight: '1.75' }}>
                  Vyraxon partners with businesses on B2B AI automation, custom SaaS development, enterprise
                  collaborations, and applied R&amp;D. With shipped products across computer vision, talent
                  matching, and IoT telemetry, we focus on systems that run in production and produce measurable
                  operational results.
                </p>

                <div className="row g-3 my-2 align-items-stretch">
                  {industryFocus.map((item) => (
                    <div key={item.title} className="col-md-4" style={{ minWidth: 0 }}>
                      <div
                        className="p-3 rounded-3 h-100"
                        style={{
                          background: 'var(--bg-inset)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <h4
                          className="h6 fw-bold mb-1"
                          style={{ color: 'var(--accent-cyan-bright)', fontSize: '0.9rem' }}
                        >
                          {item.title}
                        </h4>
                        <p className="small mb-0" style={{ fontSize: '0.83rem', lineHeight: '1.55' }}>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Links & Resume Bar */}
              <div
                className="pt-3 mt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-3"
                style={{ borderColor: 'var(--border-subtle) !important' }}
              >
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

                <span className="small font-monospace" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Open to Enterprise Pilots &amp; Strategic Partnerships
                </span>
              </div>
            </motion.div>
          </div>

          {/* Real Work Experience & Milestones */}
          <div className="col-lg-4" style={{ minWidth: 0 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="card-futuristic card-fit p-4 d-flex flex-column gap-3"
            >
              <div>
                <span className="section-label mb-3">// Prior Industry Experience</span>
                <div className="d-flex flex-column gap-3">
                  {internships.map((intern, index) => (
                    <div
                      key={`${intern.company}-${intern.role}`}
                      className={index > 0 ? 'pt-3 border-top' : undefined}
                      style={index > 0 ? { borderColor: 'var(--border-subtle)' } : undefined}
                    >
                      <h4 className="h5 fw-bold mb-1 text-heading">{intern.role}</h4>
                      <div className="small fw-semibold mb-1" style={{ color: 'var(--accent-cyan-bright)' }}>
                        {intern.company}
                      </div>
                      <div className="font-monospace small mb-2" style={{ color: 'var(--text-muted)' }}>
                        {intern.period}
                      </div>
                      <p className="small mb-0" style={{ lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                        {intern.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 pt-3 border-top" style={{ borderColor: 'var(--border-subtle)' }}>
                <span className="section-label mb-2">// Key Academic Milestones</span>
                <div className="d-flex flex-column gap-2 mt-2">
                  {achievementsList.map((ach) => (
                    <div key={ach.title} className="d-flex align-items-start gap-2">
                      <Trophy size={14} className="mt-1 flex-shrink-0" style={{ color: 'var(--accent-amber)' }} />
                      <div className="small">
                        <span className="fw-semibold" style={{ color: 'var(--text-primary)' }}>
                          {ach.title}:{' '}
                        </span>
                        <span style={{ color: 'var(--text-secondary)' }}>{ach.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Verified Technical Certifications Grid */}
        <div className="mt-4">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
            <div className="d-flex align-items-center gap-2">
              <ShieldCheck size={20} style={{ color: 'var(--accent-cyan)' }} />
              <h3 className="h5 fw-bold m-0">Verified Credentials &amp; Certifications</h3>
            </div>
            <span className="small font-monospace" style={{ color: 'var(--text-muted)' }}>
              Official PDF / Drive Certificates Available
            </span>
          </div>

          <div className="row g-3 align-items-start">
            {certifications.map((cert) => (
              <div key={cert.title} className="col-md-4" style={{ minWidth: 0 }}>
                <div className="card-futuristic card-fit p-4 d-flex flex-column gap-3">
                  <div>
                    <div
                      className="font-monospace text-uppercase small mb-1"
                      style={{ fontSize: '0.72rem', color: 'var(--accent-cyan-bright)' }}
                    >
                      {cert.provider}
                    </div>
                    <h4 className="h6 fw-bold mb-2 text-heading" style={{ fontSize: '0.98rem' }}>
                      {cert.title}
                    </h4>
                    {cert.details && (
                      <p className="small mb-0" style={{ lineHeight: '1.55', fontSize: '0.85rem' }}>
                        {cert.details}
                      </p>
                    )}
                  </div>

                  {cert.certificateUrls && cert.certificateUrls.length > 0 && (
                    <div
                      className="d-flex flex-wrap gap-2 pt-3 border-top"
                      style={{ borderColor: 'var(--border-subtle) !important' }}
                    >
                      {cert.certificateUrls.map((file) => (
                        <a
                          key={file.url}
                          href={file.url}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-futuristic btn-futuristic-ghost"
                          style={{ padding: '6px 10px', fontSize: '0.76rem', minHeight: '44px' }}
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
